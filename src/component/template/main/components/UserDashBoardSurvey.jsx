import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { userTargetSurveyFetch } from "../../../../https/dashboard/userDashboardFetch";
import {
  getLocalDraft,
  removeLocalDraft,
} from "../../../../https/survey/surveyDraftStorage";
import { cancelSurveyResponse } from "../../../../https/survey/surveyClientFetch";

// 현재 프로젝트에서 실제로 동작하는 경로로 맞춰주세요.
import SurveyCancelMain from "/src/component/survey/client/client-response-cancel/SurveyCancelMain.jsx";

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

const UserDashboardSurvey = ({ style }) => {
  const navigate = useNavigate();

  const [surveyList, setSurveyList] = useState([]);
  const [surveyLoading, setSurveyLoading] = useState(true);
  const [cancelTargetSurvey, setCancelTargetSurvey] = useState(null);

  const loginUserId = useMemo(() => getLoginUserId(), []);

  const convertSurveyData = useCallback(
    (survey) => {
      const statusMap = {
        Y: {
          status: "응답완료",
          action: "응답취소",
          canCancel: true,
          displayTrgtYn: "Y",
        },
        I: {
          status: "응답 중",
          action: "이어하기",
          canCancel: false,
          displayTrgtYn: "I",
        },
        C: {
          status: "응답취소",
          action: "응답취소",
          canCancel: false,
          displayTrgtYn: "C",
        },
        N: {
          status: "미참여",
          action: "응답하기",
          canCancel: false,
          displayTrgtYn: "N",
        },
      };

      const surveyId = survey.svId;
      const localDraft = loginUserId
        ? getLocalDraft(loginUserId, surveyId)
        : null;

      // 이미 제출 완료 또는 응답취소 상태면 브라우저 임시저장 삭제
      if (loginUserId && (survey.trgtYn === "Y" || survey.trgtYn === "C")) {
        removeLocalDraft(loginUserId, surveyId);
      }

      // localStorage에 임시저장이 있으면 DB 상태가 N이어도 응답 중으로 표시
      if (survey.trgtYn !== "Y" && survey.trgtYn !== "C" && localDraft) {
        return {
          ...survey,
          title: survey.svTitle,
          status: "응답 중",
          action: "이어하기",
          canCancel: false,
          draftSource: "local",
          displayTrgtYn: "I",
        };
      }

      // 서버에서 I가 와도 localStorage가 없으면 이어갈 답변이 없으므로 미참여 처리
      const statusInfo =
        survey.trgtYn === "I"
          ? statusMap.N
          : (statusMap[survey.trgtYn] ?? statusMap.N);

      return {
        ...survey,
        title: survey.svTitle,
        status: statusInfo.status,
        action: statusInfo.action,
        canCancel: statusInfo.canCancel,
        draftSource: "none",
        displayTrgtYn: statusInfo.displayTrgtYn,
      };
    },
    [loginUserId],
  );

  const loadTargetSurveys = useCallback(async () => {
    setSurveyLoading(true);

    try {
      const res = await userTargetSurveyFetch();

      const list = Array.isArray(res?.result) ? res.result : [];
      const convertedList = list.map(convertSurveyData);

      setSurveyList(convertedList);
    } catch {
      setSurveyList([]);
    } finally {
      setSurveyLoading(false);
    }
  }, [convertSurveyData]);

  useEffect(() => {
    loadTargetSurveys();
  }, [loadTargetSurveys]);

  const getSurveyStatusClass = (displayTrgtYn) => {
    if (displayTrgtYn === "Y") return style.statusDone;
    if (displayTrgtYn === "I") return style.statusProgress;
    if (displayTrgtYn === "C") return style.statusCancel;
    return style.statusReady;
  };

  const getSurveyActionClass = (action) => {
    if (action === "응답취소") return style.cancelBtn;
    if (action === "이어하기") return style.continueBtn;
    if (action === "응답하기") return style.answerBtn;
    return "";
  };

  const getDeadlineText = (endDate) => {
    if (!endDate) return "";

    const [year, month, day] = endDate.split("-").map(Number);
    const end = new Date(year, month - 1, day);

    const today = new Date();
    const current = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    const diffTime = end.getTime() - current.getTime();
    const diffDay = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDay > 0) {
      return `마감 ${diffDay}일 전`;
    }

    if (diffDay === 0) {
      return "오늘 마감";
    }

    return `마감 ${Math.abs(diffDay)}일 지남`;
  };

  const onSurveyActionClick = (survey) => {
    switch (survey.action) {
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

      const isSuccess =
        response === true ||
        response?.result === true ||
        response?.status === 200 ||
        response?.status === "OK";

      if (isSuccess) {
        alert("응답이 취소되었습니다.");
        setCancelTargetSurvey(null);
        loadTargetSurveys();
      } else {
        alert("응답 취소에 실패했습니다.");
      }
    } catch (e) {
      alert(e.message || "응답 취소 중 오류가 발생했습니다.");
    }
  };

  return (
    <>
      <div className={style.infoSection}>
        <p className={style.infoSectionTitle}>참여 중인 설문</p>
        <hr className={style.infoSectionDivider} />

        {surveyLoading ? (
          <div className={style.placeholder}>불러오는 중...</div>
        ) : surveyList.length === 0 ? (
          <div className={style.placeholder}>참여 중인 설문이 없습니다.</div>
        ) : (
          <div className={style.surveyList}>
            {surveyList.slice(0, 3).map((survey) => (
              <div
                key={survey.trgtId || survey.svId}
                className={style.surveyItem}
              >
                <div className={style.surveyTitleBox}>
                  <p className={style.surveyTitle}>{survey.title}</p>
                </div>

                <p className={style.surveyPeriod}>
                  {getDeadlineText(survey.svEndDate)}
                </p>

                <span
                  className={`${style.surveyStatus} ${getSurveyStatusClass(
                    survey.displayTrgtYn,
                  )}`}
                >
                  {survey.status}
                </span>

                {survey.action && (
                  <button
                    type="button"
                    className={`${style.surveyBtn} ${getSurveyActionClass(
                      survey.action,
                    )}`}
                    onClick={() => onSurveyActionClick(survey)}
                  >
                    {survey.action}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {cancelTargetSurvey && (
        <SurveyCancelMain
          currentSurvey={cancelTargetSurvey}
          onClose={onCloseCancelModal}
          onConfirm={onConfirmCancelSurvey}
        />
      )}
    </>
  );
};

export default UserDashboardSurvey;
