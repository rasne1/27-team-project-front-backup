import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ContentArea from "./ContentArea";
import "./css/surveyListModule.css";
import { fetchWrapper } from "../../../login/utils/fetchWrapper";
import SurveyCancelMain from "../client-response-cancel/SurveyCancelMain.jsx";

const SurveyListMain = () => {
  const navigate = useNavigate();

  const [surveys, setSurveys] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [cancelTargetSurvey, setCancelTargetSurvey] = useState(null);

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

    const statusInfo = statusMap[survey.trgtYn] ?? statusMap.N;

    return {
      trgtId: survey.trgtId,
      svId: survey.svId,
      title: survey.svTitle,
      period: `${survey.svStartDate} ~ ${survey.svEndDate}`,
      status: statusInfo.status,
      action: statusInfo.action,
      canCancel: statusInfo.canCancel,
    };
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
      const responseList = Array.isArray(json?.result)
        ? json.result
        : (json?.result?.result ?? []);

      const surveyList = responseList.map(convertSurveyData);

      setSurveys(surveyList);
      setPagination(json?.pagination ?? pagination);
    } catch {
      setErrorMessage("설문 목록을 불러오지 못했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const currentIp = window.location.hostname;

    const params = new URLSearchParams();
    params.append("currentPage", "1");
    params.append("pageSize", "10");

    fetchWrapper
      .get(`http://${currentIp}:8080/api/surveys/target?${params.toString()}`)
      .then((json) => {
        if (ignore) {
          return;
        }

        const responseList = json?.result?.result ?? [];
        const surveyList = responseList.map(convertSurveyData);

        setSurveys(surveyList);
        setPagination(json?.pagination);
        setErrorMessage("");
      })
      .catch(() => {
        if (ignore) {
          return;
        }

        setErrorMessage("설문 목록을 불러오지 못했습니다.");
      })
      .finally(() => {
        if (ignore) {
          return;
        }

        setIsLoading(false);
      });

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
        alert("임시 저장된 설문응답을 불러옵니다.");
        navigate(`/surveys/${survey.svId}/response?mode=continue`);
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

        // 현재 검색조건과 현재 페이지 유지한 상태로 다시 조회
        fetchSurveyList(pagination.currentPage);
      } else {
        alert("응답 취소에 실패했습니다.");
      }
    } catch {
      alert("응답 취소 중 오류가 발생했습니다.");
    }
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

          <div className="pagination">
            {pagination.hasPrevPage && (
              <button
                type="button"
                onClick={() => onPageClick(pagination.currentPage - 1)}
              >
                이전
              </button>
            )}

            {pagination.startPage > 0 &&
              Array.from(
                {
                  length: pagination.endPage - pagination.startPage + 1,
                },
                (_, index) => pagination.startPage + index,
              ).map((page) => (
                <button
                  key={page}
                  type="button"
                  className={pagination.currentPage === page ? "active" : ""}
                  onClick={() => onPageClick(page)}
                >
                  {page}
                </button>
              ))}

            {pagination.hasNextPage && (
              <button
                type="button"
                onClick={() => onPageClick(pagination.currentPage + 1)}
              >
                다음
              </button>
            )}
          </div>
        </>
      )}

      {cancelTargetSurvey && (
        <SurveyCancelMain
          currentSurvey={cancelTargetSurvey}
          onClose={onCloseCancelModal}
          onConfirm={onConfirmCancelSurvey}
        />
      )}
    </div>
  );
};

export default SurveyListMain;
