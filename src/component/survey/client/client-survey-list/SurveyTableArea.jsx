const SurveyTableArea = ({
  surveys,
  onSurveyActionClick,
  onSurveyTitleClick,
}) => {
  const getStatusClassName = (status) => {
    switch (status) {
      case "미참여":
        return "not-started";

      case "응답 중":
        return "progress";

      case "응답완료":
        return "complete";

      case "응답취소":
        return "canceled";

      default:
        return "";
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
              <td>
                {survey.status === "응답완료" ? (
                  <button
                    type="button"
                    className="survey-title-link"
                    onClick={() => onSurveyTitleClick(survey)}
                  >
                    {survey.title}
                  </button>
                ) : (
                  <span>{survey.title}</span>
                )}
              </td>
              <td>{survey.period}</td>

              <td>
                <span
                  className={`status-badge ${getStatusClassName(
                    survey.status,
                  )}`}
                >
                  {survey.status}
                </span>
              </td>
              <td>
                {survey.status === "응답취소" ? (
                  <span
                    className="action-static-canceled"
                    onClick={() => onSurveyActionClick(survey, "응답취소")}
                  >
                    응답취소
                  </span>
                ) : (
                  <div className="action-button-group">
                    {survey.action && (
                      <button
                        type="button"
                        className={`action-button ${
                          survey.action === "이어하기" ? "continue-button" : ""
                        }`}
                        onClick={() =>
                          onSurveyActionClick(survey, survey.action)
                        }
                      >
                        {survey.action}
                      </button>
                    )}

                    {survey.canCancel && (
                      <button
                        type="button"
                        className="action-button cancel-outline"
                        onClick={() => onSurveyActionClick(survey, "응답취소")}
                      >
                        응답취소
                      </button>
                    )}
                  </div>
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
