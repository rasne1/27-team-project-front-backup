import InfoBox from "./InfoBox";
import SearchArea from "./SearchArea";
import SurveyTableArea from "./SurveyTableArea";

const ContentArea = ({
  surveys,
  searchCondition,
  setSearchCondition,
  onSearchClick,
  onKeywordKeyDown,
  onSurveyActionClick,
}) => {
  return (
    <section className="content">
      <SearchArea
        searchCondition={searchCondition}
        setSearchCondition={setSearchCondition}
        onSearchClick={onSearchClick}
        onKeywordKeyDown={onKeywordKeyDown}
      />

      <SurveyTableArea
        surveys={surveys}
        onSurveyActionClick={onSurveyActionClick}
      />

      <InfoBox />
    </section>
  );
};

export default ContentArea;
