import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ContentArea from "./ContentArea";
import "./css/surveyListModule.css";
import SurveyCancelMain from "../client-response-cancel/SurveyCancelMain.jsx";
import Pagination from "./Pagination.jsx";
import {
  getLocalDraft,
  removeLocalDraft,
} from "../../../../https/survey/surveyDraftStorage.js";

import {
  fetchTargetSurveyList,
  cancelSurveyResponse,
} from "../../../../https/survey/surveyClientFetch.js";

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
    if (loginUserId && (survey.trgtYn === "Y" || survey.trgtYn === "C")) {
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
     * 서버에서 I가 오더라도 localStorage 데이터가 없으면
     * 이어갈 답변이 없으므로 미참여로 표시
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
    return Array.isArray(json?.result) ? json.result : [];
  };

  const createPagination = ({ totalCount, currentPage, pageSize }) => {
    const totalPages = Math.ceil(totalCount / pageSize);
    const blockSize = 10;

    const startPage =
      totalPages === 0
        ? 0
        : Math.floor((currentPage - 1) / blockSize) * blockSize + 1;

    const endPage =
      totalPages === 0 ? 0 : Math.min(startPage + blockSize - 1, totalPages);

    return {
      currentPage,
      pageSize,
      totalCount,
      totalPages,
      startRow: (currentPage - 1) * pageSize,
      startPage,
      endPage,
      hasPrevPage: currentPage > 1,
      hasNextPage: currentPage < totalPages,
    };
  };

  const extractPagination = (json, currentPage = 1, pageSize = 10) => {
    const totalCount = Number(json?.count ?? 0);

    return createPagination({
      totalCount,
      currentPage,
      pageSize,
    });
  };

  const filterByDisplayStatus = (surveyList, trgtYn) => {
    if (!trgtYn) {
      return surveyList;
    }

    /**
     * 응답 중은 DB 상태가 아니라 localStorage 임시저장 상태 기준
     */
    if (trgtYn === "I") {
      return surveyList.filter((survey) => survey.draftSource === "local");
    }

    const statusMap = {
      N: "미참여",
      Y: "응답완료",
      C: "응답취소",
    };

    return surveyList.filter((survey) => survey.status === statusMap[trgtYn]);
  };

  const paginateList = (surveyList, currentPage, pageSize) => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    return surveyList.slice(startIndex, endIndex);
  };

  const loadSurveyList = async (currentPage = 1) => {
    try {
      setIsLoading(true);
      setErrorMessage("");

      const pageSize = pagination.pageSize;
      const selectedStatus = searchCondition.trgtYn;

      /**
       * 미참여(N), 응답 중(I)은 localStorage 반영 후 화면 상태 기준으로 필터링해야 함
       * 그래서 백엔드에는 trgtYn 조건을 보내지 않고 전체를 가져온 뒤 프론트에서 필터링
       */
      const shouldClientFilterStatus =
        selectedStatus === "N" || selectedStatus === "I";

      const requestSearchCondition = shouldClientFilterStatus
        ? {
            ...searchCondition,
            trgtYn: "",
          }
        : searchCondition;

      const requestCurrentPage = shouldClientFilterStatus ? 1 : currentPage;
      const requestPageSize = shouldClientFilterStatus ? 1000 : pageSize;

      const json = await fetchTargetSurveyList({
        currentPage: requestCurrentPage,
        pageSize: requestPageSize,
        searchCondition: requestSearchCondition,
      });

      const responseList = extractResponseList(json);
      const convertedSurveyList = responseList.map(convertSurveyData);

      if (shouldClientFilterStatus) {
        const filteredSurveyList = filterByDisplayStatus(
          convertedSurveyList,
          selectedStatus,
        );

        const pagedSurveyList = paginateList(
          filteredSurveyList,
          currentPage,
          pageSize,
        );

        setSurveys(pagedSurveyList);

        setPagination(
          createPagination({
            totalCount: filteredSurveyList.length,
            currentPage,
            pageSize,
          }),
        );

        showLocalDraftPopupIfNeeded(pagedSurveyList);
        return;
      }

      const filteredSurveyList = filterByDisplayStatus(
        convertedSurveyList,
        selectedStatus,
      );

      setSurveys(filteredSurveyList);

      const responsePagination = extractPagination(json, currentPage, pageSize);

      setPagination((prev) => ({
        ...prev,
        ...responsePagination,
      }));

      showLocalDraftPopupIfNeeded(filteredSurveyList);
    } catch (e) {
      setErrorMessage(e.message || "설문 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadInitialSurveyList = async () => {
      try {
        setErrorMessage("");

        const pageSize = 10;

        const json = await fetchTargetSurveyList({
          currentPage: 1,
          pageSize,
          searchCondition: {
            trgtYn: "",
            startDate: "",
            endDate: "",
            keyword: "",
          },
        });

        if (ignore) {
          return;
        }

        const responseList = extractResponseList(json);
        const convertedSurveyList = responseList.map(convertSurveyData);

        setSurveys(convertedSurveyList);

        setPagination(extractPagination(json, 1, pageSize));

        setErrorMessage("");
        showLocalDraftPopupIfNeeded(convertedSurveyList);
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

    loadInitialSurveyList();

    return () => {
      ignore = true;
    };
  }, []);

  const onSearchClick = () => {
    loadSurveyList(1);
  };

  const onKeywordKeyDown = (e) => {
    if (e.key === "Enter") {
      loadSurveyList(1);
    }
  };

  const onPageClick = (page) => {
    loadSurveyList(page);
  };

  const onSurveyTitleClick = (survey) => {
    if (survey.status !== "응답완료") {
      return;
    }

    navigate(`/surveys/${survey.svId}/result`);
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
      const response = await cancelSurveyResponse(cancelTargetSurvey.svId);

      if (response.result) {
        alert("응답이 취소되었습니다.");

        setCancelTargetSurvey(null);

        loadSurveyList(pagination.currentPage);
      } else {
        alert("응답 취소에 실패했습니다.");
      }
    } catch (e) {
      alert(e.message || "응답 취소 중 오류가 발생했습니다.");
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
            onSurveyTitleClick={onSurveyTitleClick}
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
