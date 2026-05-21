const SurveyTableArea = ({ surveys, onSurveyActionClick }) => {
  const getStatusClassName = (status) => {
    switch (status) {
      case "응답하기":
        return "survey-action-button start";
      case "응답 중":
        return "survey-action-button progress";
      // 조회하기 로 변경
      case "응답완료":
        return "survey-action-button complete";
      // 응답취소는 버튼이 아닌 텍스트로 변경(클릭시 alert 표시하는건 같음)
      case "응답취소":
        return "survey-action-button canceled";
      default:
        return "survey-action-button";
    }
  };

  return (
    <div className="survey-table-area">
      <table>
        <thead>
          <tr>
            <th>설문 제목</th>
            <th>기간</th>
            <th>참여 상태</th>
            <th>동작</th>
          </tr>
        </thead>

        <tbody>
          {surveys.map((survey) => (
            <tr key={survey.trgtId || survey.svId}>
              <td>{survey.title}</td>
              <td>{survey.period}</td>

              <td>
                <span
                  className={`status-badge ${getStatusClassName(survey.status)}`}
                >
                  {survey.status}
                </span>
              </td>

              <td>
                {survey.action === "응답취소" ? (
                  <span
                    className="action-text canceled"
                    onClick={() => onSurveyActionClick(survey)}
                  >
                    응답취소
                  </span>
                ) : (
                  <button
                    type="button"
                    className="action-button"
                    onClick={() => onSurveyActionClick(survey)}
                  >
                    {survey.action}
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default SurveyTableArea;
