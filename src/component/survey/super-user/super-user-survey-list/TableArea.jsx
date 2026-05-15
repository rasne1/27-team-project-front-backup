import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";

const TableArea = () => {
  const navigate = useNavigate();

  const surveys = useSelector((store) => store.survey.surveys);
  const pagination = useSelector((store) => {
    store.survey.pagination;
  });
  const storeDispatcher = useDispatch();

  useEffect(() => {
    storeDispatcher(surveyThunks.refresh(), [storeDispatcher]);
  });

  const getValue = (value) => {
    value || "-";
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
            surveys.map((survey, index) => {
              <>
                <tr key={survey.svId} onClick={navigate.bind(this, ``)}>
                  <td rowSpan={2}>{index + 1}</td>
                  <td rowSpan={2}>{survey.svTitle}</td>
                  <td rowSpan={2}>설문 문항수</td>
                  <td rowSpan={2}>{survey.svExpectedCompletionTime}</td>
                  <td rowSpan={2}>{survey.svStatus}</td>
                  <td colSpan={2}>참여율(%)</td>
                  <td colSpan={2}>survey.svEndDate - survey.svStartDate</td>
                  <td rowSpan={2}>상태 변경</td>
                  <td rowSpan={2}>설문 복사</td>
                  <td rowSpan={2}>보고서 미리보기</td>
                  <td rowSpan={2}>답변 보기</td>
                  <td colSpan={2}>등록</td>
                  <td colSpan={2}>수정</td>
                </tr>
                <tr>
                  <td colSpan={2}>참여자 수/survey.svTrgtCount</td>
                  <td>{survey.svStartDate}</td>
                  <td>{survey.svEndDate}</td>
                  <td>{survey.svCrdtDate}</td>
                  <td>{survey.creatorId}</td>
                  <td>{survey.svMdfyDate}</td>
                  <td>{survey.editorId}</td>
                </tr>
              </>;
            })
          )}
        </tbody>
      </table>
    </div>
  );
};
export default TableArea;
