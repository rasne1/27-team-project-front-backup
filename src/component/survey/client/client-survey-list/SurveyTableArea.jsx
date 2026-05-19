import { useNavigate } from "react-router-dom";

const SurveyTableArea = ({ surveys }) => {
  const navigate = useNavigate();
  const getStatusClassName = (status) => {
    switch (status) {
      case "응답하기":
        return "survey-action-button start";
      case "응답 중":
        return "survey-action-button progress";
      case "응답완료":
        return "survey-action-button complete";
      case "응답취소":
        return "survey-action-button canceled";
      default:
        return "survey-action-button";
    }
  };

  const onSurveyActionClick = (survey) => {
    switch (survey.action) {
      case "응답하기":
        navigate(`/surveys/${survey.id}/response`);
        break;

      case "응답 중":
        navigate(`/surveys/${survey.id}/response?mode=continue`);
        break;

      case "응답완료":
        navigate(`/surveys/${survey.id}/answer`);
        break;

      case "응답취소":
        alert("응답 취소된 설문은 재응답이 불가능합니다.");
        break;

      default:
        break;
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
            <tr key={survey.id}>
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
                <button
                  type="button"
                  className={`action-button ${getStatusClassName(survey.status)}`}
                  onClick={() => onSurveyActionClick(survey)}
                >
                  {survey.action}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default SurveyTableArea;
