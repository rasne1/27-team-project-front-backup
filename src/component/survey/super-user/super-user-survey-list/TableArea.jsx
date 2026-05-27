import { Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { surveyActions } from "../../../../toolkit/slices/surveySlice.js";

const TableArea = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const surveys = useSelector((store) => store.survey.surveys) ?? [];
  const pagination = useSelector((store) => store.survey.pagination);

  const showStatus = (status) => {
    if (status === "1") return "작성중";
    if (status === "2") return "진행중";
    if (status === "3") return "완료";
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
console.log("첫번째 svId", surveys?.[0]?.svId);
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
            <th colSpan={2}>설문기간</th>
            <th rowSpan={2}>상태 변경</th>
            <th rowSpan={2}>설문 복사</th>
            <th rowSpan={2}>보고서 미리보기</th>
            <th rowSpan={2}>답변 보기</th>
            <th colSpan={2}>등록</th>
            <th colSpan={2}>수정</th>
          </tr>
          <tr>
            <th>전체 대상자 수</th>
            <th>참여자 수</th>
            <th>설문 시작일</th>
            <th>설문 종료일</th>
            <th>등록일</th>
            <th>등록자</th>
            <th>수정일</th>
            <th>수정자</th>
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
                    className="td-link"
                    onClick={() => onSurveyTitleClickHandler(survey.svId)}
                  >
                    {survey.svTitle}
                  </td>
                  <td rowSpan={2}>-</td>
                  <td rowSpan={2}>{survey.svExpectedCompletionTime ?? "-"}</td>
                  <td rowSpan={2}>{showStatus(survey.svStatus)}</td>
                  <td colSpan={2}>{survey.svTrgtCount}</td>
                  <td colSpan={2}>
                    {survey.svStartDate} ~ {survey.svEndDate}
                  </td>
                  <td rowSpan={2}>-</td>
                  <td rowSpan={2}>-</td>
                  <td
                    rowSpan={2}
                    className="td-link"
                    onClick={() => onPreviewClickHandler(survey.svId)}
                  >
                    미리보기
                  </td>
                  <td
                    rowSpan={2}
                    className="td-link"
                    onClick={() => onAnswerClickHandler(survey.svId)}
                  >
                    답변보기
                  </td>
                  <td rowSpan={2}>{survey.svCrdtDate ?? "-"}</td>
                  <td rowSpan={2}>{survey.svCreatorId ?? "-"}</td>
                  <td rowSpan={2}>{survey.svMdfyDate ?? "-"}</td>
                  <td rowSpan={2}>{survey.svEditorId ?? "-"}</td>
                </tr>
                <tr>
                  <td>{survey.svTrgtCount}</td>
                  <td
                    className="td-link"
                    onClick={() => onParticipantClickHandler(survey.svId)}
                  >
                    -
                  </td>
                  <td>{survey.svStartDate}</td>
                  <td>{survey.svEndDate}</td>
                </tr>
              </Fragment>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TableArea;
