import { Fragment, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  surveyActions,
  surveyThunks,
} from "../../../../toolkit/slices/surveySlice.js";
import styles from "./css/superUserSurvey.module.css";
import MemberSelectModal from "../super-user-survey-memberSelect/MemberSelectModal.jsx";

const statusLabelMap = { 1: "작성중", 2: "진행중", 3: "완료" };
const nextStatusMap = { 1: "2", 2: "3" };
const nextLabelMap = { 1: "진행중으로 변경", 2: "완료로 변경" };

const TableArea = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const currentCategory = location.pathname.split("/").pop();
  const surveys = useSelector((store) => store.survey.surveys) ?? [];
  const pagination = useSelector((store) => store.survey.pagination);

  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [targetSvId, setTargetSvId] = useState(null);

  const showStatus = (status) => statusLabelMap[status] ?? "-";

  const onStatusChangeButtonClickHandler = (svId, currentStatus) => {
    const nextStatus = nextStatusMap[currentStatus];
    if (!nextStatus) return;
    if (nextStatus === "2") {
      setTargetSvId(svId);
      setIsMemberModalOpen(true);
    } else {
      const nextLabel = statusLabelMap[nextStatus];
      const ok = window.confirm(`"${nextLabel}"로 변경하시겠습니까?`);
      if (!ok) return;
      dispatch(surveyThunks.updateSurveyStatus(svId, nextStatus));
    }
  };
  const onMemberSelectClickHandler = (targetUsers) => {
    const targetPayload = {
      svId: targetSvId,
      targetUsers: targetUsers,
    };
    dispatch(surveyThunks.registerSurveyTargets(targetPayload));
    const pureUserIds = targetUsers.map((user) => user.usrId);
    dispatch(
      surveyThunks.sendSurveyEmail({
        svId: targetSvId,
        userIds: pureUserIds,
      }),
    );
    dispatch(surveyThunks.updateSurveyStatus(targetSvId, "2"));
    dispatch(
      surveyActions.updateSurveyStatusById({
        svId: targetSvId,
        svStatus: "2",
      }),
    );
    setIsMemberModalOpen(false);
  };

  const onSurveyTitleClickHandler = (svId) => {
    dispatch(surveyActions.selectSurvey(svId));
    navigate(`/surveyPage/${svId}`);
  };

  const onAnswerClickHandler = (svId) => {
    dispatch(surveyActions.selectSurvey(svId));
    navigate(`/surveyResult/${svId}`);
  };

  const onParticipantClickHandler = (svId) => {
    dispatch(surveyActions.selectSurvey(svId));
    navigate(`/participant/${svId}`);
  };

  const onPreviewClickHandler = (svId) => {
    dispatch(surveyActions.selectSurvey(svId));
    navigate(`/survey-preview/${svId}`);
  };
  const onCopyClickHandler = (svId) => {
    dispatch(surveyActions.setCopySurveyId(svId));
    dispatch(surveyActions.selectSurvey(null));

    navigate(`/survey-list/${currentCategory}/surveyCreate`);
  };

  return (
    <div className="table-area">
      <table>
        <thead>
          <tr>
            <th rowSpan={2}>설문 번호</th>
            <th rowSpan={2}>설문명</th>
            <th rowSpan={2}>설문 문항수</th>
            <th rowSpan={2}>예상 완료 시간</th>
            <th rowSpan={2}>진행 여부</th>
            <th colSpan={2}>참여율(%)</th>
            <th colSpan={2} rowSpan={2}>
              설문기간
            </th>
            <th rowSpan={2}>상태 변경</th>
            <th rowSpan={2}>설문 복사</th>
            <th rowSpan={2}>보고서 미리보기</th>
            <th rowSpan={2}>답변 보기</th>
            <th rowSpan={2}>등록일</th>
            <th rowSpan={2}>등록자</th>
            <th rowSpan={2}>수정일</th>
            <th rowSpan={2}>수정자</th>
          </tr>
          <tr>
            <th>전체 대상자 수</th>
            <th>참여자 수</th>
          </tr>
        </thead>

        <tbody>
          {surveys.length === 0 ? (
            <tr>
              <td colSpan={17} className="empty-row">
                등록된 설문이 없습니다.
              </td>
            </tr>
          ) : (
            surveys.map((survey, index) => (
              <Fragment key={survey.svId}>
                <tr>
                  <td rowSpan={2}>{pagination.startRow + index + 1}</td>
                  <td
                    rowSpan={2}
                    className={styles.tdLink}
                    onClick={() => onSurveyTitleClickHandler(survey.svId)}
                  >
                    {survey.svTitle}
                  </td>
                  <td rowSpan={2}>{survey.cntQstId ?? 0}</td>
                  <td rowSpan={2}>{survey.svExpectedCompletionTime ?? "-"}</td>
                  <td rowSpan={2}>{showStatus(survey.svStatus)}</td>
                  <td colSpan={2}>
                    {survey.svTrgtCount
                      ? (survey.cntSbmtId / survey.svTrgtCount) * 100
                      : 0}
                    (%)
                  </td>
                  <td colSpan={2} rowSpan={2}>
                    {survey.svStartDate} ~ {survey.svEndDate}
                  </td>
                  <td rowSpan={2}>
                    {nextStatusMap[survey.svStatus] ? (
                      <button
                        className={styles.btnStatus}
                        onClick={() =>
                          onStatusChangeButtonClickHandler(
                            survey.svId,
                            survey.svStatus,
                          )
                        }
                      >
                        {nextLabelMap[survey.svStatus]}
                      </button>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td
                    rowSpan={2}
                    className="td-link"
                    onClick={() => onCopyClickHandler(survey.svId)}
                  >
                    복사
                  </td>
                  <td
                    rowSpan={2}
                    className={survey.svStatus === "3" ? styles.tdLink : ""}
                    onClick={
                      survey.svStatus === "3"
                        ? () => onPreviewClickHandler(survey.svId)
                        : undefined
                    }
                  >
                    {survey.svStatus === "3" ? "미리보기" : "-"}
                  </td>
                  <td
                    rowSpan={2}
                    className={survey.svStatus === "3" ? styles.tdLink : ""}
                    onClick={
                      survey.svStatus === "3"
                        ? () => onAnswerClickHandler(survey.svId)
                        : undefined
                    }
                  >
                    {survey.svStatus === "3" ? "답변보기" : "-"}
                  </td>

                  <td rowSpan={2}>{survey.svCrdtDate ?? "-"}</td>
                  <td rowSpan={2}>{survey.svCreatorId ?? "-"}</td>
                  <td rowSpan={2}>{survey.svMdfyDate ?? "-"}</td>
                  <td rowSpan={2}>{survey.svEditorId ?? "-"}</td>
                </tr>
                <tr>
                  <td>{survey.svTrgtCount}</td>
                  <td
                    className={styles.tdLink}
                    onClick={() => onParticipantClickHandler(survey.svId)}
                  >
                    {survey.cntSbmtId ?? 0}
                  </td>
                </tr>
              </Fragment>
            ))
          )}
        </tbody>
      </table>
      {isMemberModalOpen && (
        <MemberSelectModal
          onConfirm={onMemberSelectClickHandler}
          onCancel={() => setIsMemberModalOpen(false)}
        />
      )}
    </div>
  );
};

export default TableArea;
