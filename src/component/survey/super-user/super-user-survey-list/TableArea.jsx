import { Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { surveyThunks } from "../../../../toolkit/slices/surveySlice";

const TableArea = () => {
  const navigate = useNavigate();
  const surveys = useSelector((store) => store.survey.surveys);
  const pagination = useSelector((store) => store.survey.pagination);
  const storeDispatcher = useDispatch();

  const showStatus = (status) => {
    if (status === "1") {
      return "작성중";
    }
    if (status === "2") {
      return "진행중";
    }
    if (status === "3") {
      return "완료";
    }
  };

  useEffect(() => {
    storeDispatcher(surveyThunks.refresh());
  }, [storeDispatcher]);

  return (
    <div className="table-area">
      <table>
        <thead>
          <tr>
            <th rowSpan={2}>설문 번호</th>
            <th rowSpan={2}>설문명</th>
            {/* TODO: 문항수: FK 연결 후 끌어오기*/}
            <th rowSpan={2}>설문 문항수</th>
            <th rowSpan={2}>예상 완료 시간</th>
            <th rowSpan={2}>진행 여부</th>
            <th colSpan={2}>참여율(%)</th>
            <th colSpan={2}>설문기간</th>
            {/* TODO: 상태 변경: onClick={DB 변경} */}
            <th rowSpan={2}>상태 변경</th>
            {/* TODO: 설문 복사: FK 연결 후 설문 복사 기능 추가 */}
            <th rowSpan={2}>설문 복사</th>
            {/* TODO: 설문 복사: FK 연결 후 설문 복사 기능 추가 */}
            <th rowSpan={2}>보고서 미리보기</th>
            {/* TODO: 설문 복사: FK 연결 후 설문 복사 기능 추가 */}
            <th rowSpan={2}>답변 보기</th>
            {/* TODO: 설문 복사: FK 연결 후 설문 복사 기능 추가 */}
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
                <tr onClick={navigate.bind(this, ``)}>
                  <td rowSpan={2}>{pagination.startRow + index + 1}</td>
                  <td rowSpan={2}>{survey.svTitle}</td>
                  <td rowSpan={2}>-</td>
                  <td rowSpan={2}>{survey.svExpectedCompletionTime}</td>
                  <td rowSpan={2}>{showStatus(survey.svStatus)}</td>
                  <td colSpan={2}>참여자 수/survey.svTrgtCount</td>
                  <td colSpan={2}>
                    {survey.svEndDate} ~ {survey.svStartDate}
                  </td>
                  <td rowSpan={2}>-</td>
                  <td rowSpan={2}>-</td>
                  <td rowSpan={2}>-</td>
                  <td rowSpan={2}>-</td>
                  <td rowSpan={2}>{survey.svCrdtDate}</td>
                  <td rowSpan={2}>{survey.creatorId}</td>
                  <td rowSpan={2}>{survey.svMdfyDate}</td>
                  <td rowSpan={2}>{survey.editorId}</td>
                </tr>
                <tr>
                  <td>{survey.svTrgtCount}</td>
                  <td>-</td>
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
