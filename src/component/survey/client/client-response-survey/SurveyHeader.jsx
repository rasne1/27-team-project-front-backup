import SurveyInfoBox from "./SurveyInfoBox";
import SurveySectionBox from "./SurveySectionBox";

const SurveyHeader = ({ surveyData, currentQuestion }) => {
  return (
    <section className="survey-header">
      <h1 className="survey-title">{surveyData.title}</h1>

      <SurveyInfoBox surveyData={surveyData} />
      <SurveySectionBox currentQuestion={currentQuestion} />
    </section>
  );
};

export default SurveyHeader;
