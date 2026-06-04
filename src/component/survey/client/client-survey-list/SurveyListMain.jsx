import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ContentArea from "./ContentArea";
import "./css/surveyListModule.css";
import { fetchWrapper } from "../../../login/utils/fetchWrapper";
import SurveyCancelMain from "../client-response-cancel/SurveyCancelMain.jsx";
import Pagination from "./Pagination.jsx";
import {
  getLocalDraft,
  removeLocalDraft,
} from "../../../../utils/surveyDraftStorage.js";

const parseJwt = (token) => {
  const base64Url = token.split(".")[1];

  if (!base64Url) {
    return null;
  }

  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");

  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));

  return JSON.parse(new TextDecoder().decode(bytes));
};

const getLoginUserId = () => {
  const token = sessionStorage.getItem("accessToken");

  if (!token) {
    return null;
  }

  try {
    const payload = parseJwt(token);
    return payload?.usrId || null;
  } catch {
    return null;
  }
};

const LocalDraftRestoreModal = ({ survey, onRestore, onRestart, onClose }) => {
  if (!survey) {
    return null;
  }

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <h3>작성 중이던 답변이 있습니다.</h3>

        <p>
          <strong>{survey.title}</strong>
        </p>

        <p>
          이 PC에서 작성 중이던 설문 답변이 임시저장되어 있습니다. 이어서
          작성하시겠습니까?
        </p>

        <p>
          임시저장된 답변은 현재 사용 중인 PC와 브라우저에만 저장됩니다. 다른
          PC나 다른 브라우저에서는 불러올 수 없습니다.
        </p>

        <div className="modal-button-area">
          <button
            type="button"
            className="btn submit-button"
            onClick={onRestore}
          >
            이어서 작성
          </button>

          <button type="button" className="btn save-button" onClick={onRestart}>
            처음부터 작성
          </button>

          <button type="button" className="btn prev-btn" onClick={onClose}>
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};

const SurveyListMain = () => {
  const navigate = useNavigate();

  const [surveys, setSurveys] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [cancelTargetSurvey, setCancelTargetSurvey] = useState(null);
  const [localDraftTargetSurvey, setLocalDraftTargetSurvey] = useState(null);

  const localDraftPopupShownRef = useRef(false);
  const loginUserId = useMemo(() => getLoginUserId(), []);

  const [searchCondition, setSearchCondition] = useState({
    trgtYn: "",
    startDate: "",
    endDate: "",
    keyword: "",
  });

  const [pagination, setPagination] = useState({
    currentPage: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
    startRow: 0,
    startPage: 0,
    endPage: 0,
    hasPrevPage: false,
    hasNextPage: false,
  });

  const convertSurveyData = (survey) => {
    const statusMap = {
      Y: {
        status: "응답완료",
        action: null,
        canCancel: true,
      },
      I: {
        status: "응답 중",
        action: "이어하기",
        canCancel: false,
      },
      C: {
        status: "응답취소",
        action: "응답취소",
        canCancel: false,
      },
      N: {
        status: "미참여",
        action: "응답하기",
        canCancel: false,
      },
    };

    const surveyId = survey.svId;
    const localDraft = loginUserId
      ? getLocalDraft(loginUserId, surveyId)
      : null;

    /**
     * 이미 최종 제출되었거나 응답취소된 설문이면
     * 브라우저에 남아 있는 임시저장 데이터는 삭제
     */
    if (survey.trgtYn === "Y" || survey.trgtYn === "C") {
      removeLocalDraft(loginUserId, surveyId);
    }

    /**
     * localStorage에 저장된 답변이 있으면
     * DB 상태가 미참여여도 화면에서는 응답 중 / 이어하기로 표시
     */
    if (survey.trgtYn !== "Y" && survey.trgtYn !== "C" && localDraft) {
      return {
        trgtId: survey.trgtId,
        svId: survey.svId,
        title: survey.svTitle,
        period: `${survey.svStartDate} ~ ${survey.svEndDate}`,
        status: "응답 중",
        action: "이어하기",
        canCancel: false,
        draftSource: "local",
      };
    }

    /**
     * 이제 임시저장은 서버 DB에 저장하지 않으므로
     * 서버에서 I가 오더라도 localStorage 데이터가 없으면 이어갈 답변이 없음
     */
    const statusInfo =
      survey.trgtYn === "I"
        ? statusMap.N
        : (statusMap[survey.trgtYn] ?? statusMap.N);

    return {
      trgtId: survey.trgtId,
      svId: survey.svId,
      title: survey.svTitle,
      period: `${survey.svStartDate} ~ ${survey.svEndDate}`,
      status: statusInfo.status,
      action: statusInfo.action,
      canCancel: statusInfo.canCancel,
      draftSource: "none",
    };
  };

  const showLocalDraftPopupIfNeeded = (surveyList) => {
    if (localDraftPopupShownRef.current) {
      return;
    }

    const localDraftSurvey = surveyList.find(
      (survey) => survey.draftSource === "local",
    );

    if (!localDraftSurvey) {
      return;
    }

    localDraftPopupShownRef.current = true;
    setLocalDraftTargetSurvey(localDraftSurvey);
  };

  const extractResponseList = (json) => {
    if (Array.isArray(json?.result)) {
      return json.result;
    }

    if (Array.isArray(json?.result?.result)) {
      return json.result.result;
    }

    return [];
  };

  const fetchSurveyList = async (currentPage = 1) => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const currentIp = window.location.hostname;

      const params = new URLSearchParams();

      params.append("currentPage", currentPage);
      params.append("pageSize", pagination.pageSize);

      if (searchCondition.trgtYn) {
        params.append("trgtYn", searchCondition.trgtYn);
      }

      if (searchCondition.startDate) {
        params.append("startDate", searchCondition.startDate);
      }

      if (searchCondition.endDate) {
        params.append("endDate", searchCondition.endDate);
      }

      if (searchCondition.keyword) {
        params.append("keyword", searchCondition.keyword);
      }

      const json = await fetchWrapper.get(
        `http://${currentIp}:8080/api/surveys/target?${params.toString()}`,
      );

      const responseList = extractResponseList(json);
      const surveyList = responseList.map(convertSurveyData);

      setSurveys(surveyList);
      setPagination(json?.pagination ?? pagination);
      showLocalDraftPopupIfNeeded(surveyList);
    } catch {
      setErrorMessage("설문 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const fetchInitialSurveyList = async () => {
      try {
        const currentIp = window.location.hostname;

        const params = new URLSearchParams();
        params.append("currentPage", "1");
        params.append("pageSize", "10");

        const json = await fetchWrapper.get(
          `http://${currentIp}:8080/api/surveys/target?${params.toString()}`,
        );

        if (ignore) {
          return;
        }

        const responseList = extractResponseList(json);
        const surveyList = responseList.map(convertSurveyData);

        setSurveys(surveyList);
        setPagination(json?.pagination ?? pagination);
        setErrorMessage("");
        showLocalDraftPopupIfNeeded(surveyList);
      } catch {
        if (ignore) {
          return;
        }

        setErrorMessage("설문 목록을 불러오지 못했습니다.");
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    fetchInitialSurveyList();

    return () => {
      ignore = true;
    };
  }, []);

  const onSearchClick = () => {
    fetchSurveyList(1);
  };

  const onKeywordKeyDown = (e) => {
    if (e.key === "Enter") {
      fetchSurveyList(1);
    }
  };

  const onPageClick = (page) => {
    fetchSurveyList(page);
  };

  const onSurveyActionClick = async (survey, action = survey.action) => {
    switch (action) {
      case "응답하기":
        navigate(`/surveys/${survey.svId}/response`);
        break;

      case "이어하기":
        if (survey.draftSource === "local") {
          navigate(`/surveys/${survey.svId}/response?source=local`);
        } else {
          navigate(`/surveys/${survey.svId}/response`);
        }
        break;

      case "응답취소":
        if (survey.canCancel) {
          setCancelTargetSurvey(survey);
        } else {
          alert("이미 응답취소 처리된 설문은 상태 변경이 어렵습니다.");
        }
        break;

      default:
        break;
    }
  };

  const onCloseCancelModal = () => {
    setCancelTargetSurvey(null);
  };

  const onConfirmCancelSurvey = async () => {
    if (!cancelTargetSurvey) {
      return;
    }

    try {
      const currentIp = window.location.hostname;

      const response = await fetchWrapper.post(
        `http://${currentIp}:8080/api/surveys/${cancelTargetSurvey.svId}/target/cancel`,
        {},
      );

      if (response.result) {
        alert("응답이 취소되었습니다.");

        setCancelTargetSurvey(null);

        fetchSurveyList(pagination.currentPage);
      } else {
        alert("응답 취소에 실패했습니다.");
      }
    } catch {
      alert("응답 취소 중 오류가 발생했습니다.");
    }
  };

  const onRestoreLocalDraft = () => {
    if (!localDraftTargetSurvey) {
      return;
    }

    navigate(`/surveys/${localDraftTargetSurvey.svId}/response?source=local`);
  };

  const onRestartSurvey = () => {
    if (!localDraftTargetSurvey) {
      return;
    }

    removeLocalDraft(loginUserId, localDraftTargetSurvey.svId);

    const restartSurveyId = localDraftTargetSurvey.svId;

    setSurveys((prevSurveys) =>
      prevSurveys.map((survey) => {
        if (survey.svId !== restartSurveyId) {
          return survey;
        }

        return {
          ...survey,
          status: "미참여",
          action: "응답하기",
          canCancel: false,
          draftSource: "none",
        };
      }),
    );

    setLocalDraftTargetSurvey(null);

    navigate(`/surveys/${restartSurveyId}/response?fresh=true`);
  };

  const onCloseLocalDraftModal = () => {
    setLocalDraftTargetSurvey(null);
  };

  return (
    <div className="survey-wrapper">
      <h2 className="page-title">진행중 설문 조회</h2>

      {isLoading && <div>설문 목록을 불러오는 중입니다.</div>}

      {errorMessage && <div>{errorMessage}</div>}

      {!isLoading && !errorMessage && (
        <>
          <ContentArea
            surveys={surveys}
            searchCondition={searchCondition}
            setSearchCondition={setSearchCondition}
            onSearchClick={onSearchClick}
            onKeywordKeyDown={onKeywordKeyDown}
            onSurveyActionClick={onSurveyActionClick}
          />

          <Pagination pagination={pagination} onPageClick={onPageClick} />
        </>
      )}

      {cancelTargetSurvey && (
        <SurveyCancelMain
          currentSurvey={cancelTargetSurvey}
          onClose={onCloseCancelModal}
          onConfirm={onConfirmCancelSurvey}
        />
      )}

      {localDraftTargetSurvey && (
        <LocalDraftRestoreModal
          survey={localDraftTargetSurvey}
          onRestore={onRestoreLocalDraft}
          onRestart={onRestartSurvey}
          onClose={onCloseLocalDraftModal}
        />
      )}
    </div>
  );
};

export default SurveyListMain;
