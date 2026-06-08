import { useState, useEffect, useCallback } from "react";
import { userTargetSurveyFetch } from "../../../../https/dashboard/userDashboardFetch";

const UserDashboardSurvey = ({ style }) => {
  // 참여 중인 설문 state
  const [surveyList, setSurveyList] = useState([]);
  const [surveyLoading, setSurveyLoading] = useState(true);

  // 참여 중인 설문 조회
  const loadTargetSurveys = useCallback(async () => {
    setSurveyLoading(true);

    try {
      const res = await userTargetSurveyFetch();

      // console.log("참여 중인 설문 response:", res);

      const list = Array.isArray(res?.result) ? res.result : [];

      console.log("화면에 세팅할 설문 list:", list);
      console.log("list 개수:", list.length);

      setSurveyList(list);
    } catch {
      // console.error("참여 중인 설문 조회 실패", e);
      setSurveyList([]);
    } finally {
      setSurveyLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTargetSurveys();
  }, [loadTargetSurveys]);

  const getSurveyStatusText = (trgtYn) => {
    if (trgtYn === "Y") return "응답완료";
    if (trgtYn === "I") return "응답 중";
    if (trgtYn === "C") return "응답취소";
    return "미참여";
  };

  const getSurveyStatusClass = (trgtYn) => {
    if (trgtYn === "Y") return style.statusDone;
    if (trgtYn === "I") return style.statusProgress;
    if (trgtYn === "C") return style.statusCancel;
    return style.statusReady;
  };

  const getSurveyActionText = (trgtYn) => {
    if (trgtYn === "Y") return "응답취소";
    if (trgtYn === "I") return "이어하기";
    if (trgtYn === "N") return "응답하기";
    return "";
  };

  const getSurveyActionClass = (trgtYn) => {
    if (trgtYn === "Y") return style.cancelBtn;
    if (trgtYn === "I") return style.continueBtn;
    if (trgtYn === "N") return style.answerBtn;
    return "";
  };

  return (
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
                <p className={style.surveyTitle}>{survey.svTitle}</p>
              </div>

              <p className={style.surveyPeriod}>
                {survey.svStartDate} ~ {survey.svEndDate}
              </p>

              <span
                className={`${style.surveyStatus} ${getSurveyStatusClass(
                  survey.trgtYn,
                )}`}
              >
                {getSurveyStatusText(survey.trgtYn)}
              </span>

              <button
                type="button"
                className={`${style.surveyBtn} ${getSurveyActionClass(
                  survey.trgtYn,
                )}`}
              >
                {getSurveyActionText(survey.trgtYn)}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboardSurvey;
