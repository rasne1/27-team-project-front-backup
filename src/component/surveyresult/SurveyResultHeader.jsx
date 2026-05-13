const SurveyResultHeader = ({ surveyName, field, totalRespondents }) => {
  return (
    <div className="result-header">
      <div className="result-header-left">
        <h2 className="result-title">설문 답변 보기</h2>
        <p className="result-survey-name">설문명 : {surveyName}</p>
        <p className="result-field">분야: {field}</p>
      </div>
      <div className="result-header-right">
        <span className="result-total">전체 응답자: {totalRespondents}명</span>
      </div>
    </div>
  );
};

export default SurveyResultHeader;
