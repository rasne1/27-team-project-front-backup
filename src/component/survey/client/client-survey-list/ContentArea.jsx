import InfoBox from "./InfoBox";
import SearchArea from "./SearchArea";
import SurveyTableArea from "./SurveyTableArea";

const ContentArea = ({ surveys, onSurveyActionClick }) => {
  return (
    <section className="content">
      <SearchArea />
      <SurveyTableArea
        surveys={surveys}
        onSurveyActionClick={onSurveyActionClick}
      />
      <InfoBox />
    </section>
  );
};

export default ContentArea;
