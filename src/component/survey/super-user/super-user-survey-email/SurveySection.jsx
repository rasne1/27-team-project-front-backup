import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  surveyActions,
  surveyThunks,
} from "../../../../toolkit/slices/surveySlice.js";
import styles from "./SurveyStatusModal.module.css";

const envTypeMap = {
  "050100": "척도형",
  "050200": "입력형",
  "050300": "선택형",
};

const SurveySection = ({ surveyDetail, currentStatus }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { surveyQuestions } = useSelector((state) => state.survey);
  const { svId: urlSvId } = useParams();

  useEffect(() => {
    const activeSvId = surveyDetail?.svId || urlSvId;
    if (activeSvId) {
      dispatch(surveyThunks.getSurveyQuestions(activeSvId));
      if (!surveyDetail || String(surveyDetail.svId) !== String(activeSvId)) {
        dispatch(surveyThunks.getSurveyDetail(activeSvId));
      }
    }
  }, [dispatch, surveyDetail?.svId, urlSvId]);

  const isEditable = currentStatus === "작성중";

  const surveyCategoryMap = {
    "070100": "demand",
    "070200": "prepost",
    "070300": "satisfaction",
  };

  const onEditButtonClickHandler = () => {
    const activeSvId = surveyDetail?.svId || urlSvId;
    dispatch(surveyActions.selectSurvey(activeSvId));
    const category = surveyCategoryMap[surveyDetail?.envId];
    navigate(`/survey-list/${category}/surveyCreate/${activeSvId}`);
  };
  const onDeleteButtonClickHandler = () => {
    const activeSvId = surveyDetail?.svId || urlSvId;
    const ok = window.confirm(
      `${surveyDetail?.svTitle} 설문을 삭제하시겠습니까?`,
    );
    if (!ok) return;
    alert("삭제되었습니다.");
    dispatch(surveyThunks.deleteSurvey(activeSvId));
    navigate(-1);
  };

  const groupedByPart = (surveyQuestions ?? []).reduce((acc, row) => {
    const part = row.ptTitle;
    const qst = row.qstContent;
    const envId = row.envId;
    if (!acc[part]) acc[part] = {};
    if (!acc[part][qst]) acc[part][qst] = { envId, options: [] };
    if (row.optContent) acc[part][qst].options.push(row.optContent);
    return acc;
  }, {});

  return (
    <div className={styles.surveySection}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionTitle}>설문 문항</span>
        <div className={styles.sectionBtns}>
          {isEditable && (
            <>
              <button
                className={`${styles.customBtn} ${styles.btnOutline} ${styles.btnDelete}`}
                onClick={onDeleteButtonClickHandler}
              >
                삭제
              </button>
              <button
                className={`${styles.customBtn} ${styles.btnOutline}`}
                onClick={onEditButtonClickHandler}
              >
                수정
              </button>
            </>
          )}
        </div>
      </div>

      {Object.keys(groupedByPart).length > 0 ? (
        <div className={styles.fieldResultList}>
          {Object.entries(groupedByPart).map(
            ([ptTitle, questions], fieldIdx) => (
              <div key={fieldIdx} className={styles.fieldResultItem}>
                <p className={styles.fieldResultName}>분야: {ptTitle}</p>
                {Object.entries(questions).map(
                  ([qstContent, { envId, options }], qIdx) => (
                    <div key={qIdx} className={styles.questionResultItem}>
                      <p className={styles.questionResultText}>
                        질문 {qIdx + 1}. [{envTypeMap[envId] ?? envId}]{" "}
                        {qstContent}
                      </p>

                      {envId === "050100" && options.length > 0 && (
                        <div className={styles.scaleResultRow}>
                          {options.map((opt, i) => (
                            <span key={i} className={styles.scaleResultLabel}>
                              {i + 1}. {opt}
                            </span>
                          ))}
                        </div>
                      )}

                      {envId === "050200" && (
                        <div className={styles.inputResultBox}>
                          사용자 자유 입력
                        </div>
                      )}

                      {envId === "050300" && options.length > 0 && (
                        <div className={styles.optionsResultCol}>
                          {options.map((opt, i) => (
                            <span key={i} className={styles.optionResultItem}>
                              - {opt}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ),
                )}
              </div>
            ),
          )}
        </div>
      ) : (
        <div className={styles.sectionEmpty}>등록된 설문 문항이 없습니다.</div>
      )}
    </div>
  );
};

export default SurveySection;
