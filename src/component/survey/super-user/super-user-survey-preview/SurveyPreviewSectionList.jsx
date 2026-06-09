import styles from "./css/surveyPreview.module.css";
import PreviewSection from "./SurveyPreviewSection";

const PreviewSectionList = ({
  sections,
  surveyStat,
  surveyTextAnswer,
  surveyCompareStat1,
  surveyCompareStat2,
  surveyCompareTextAnswer1,
  surveyCompareTextAnswer2,
  comparesvId1,
  comparesvId2,
  surveys,
  surveyDetail,
}) => {
  return (
    <div className={styles.previewSectionList}>
      {sections.map((section, index) => (
        <PreviewSection
          key={section.id}
          section={section}
          sectionIndex={index}
          surveyStat={surveyStat}
          surveyTextAnswer={surveyTextAnswer}
          surveyCompareStat1={surveyCompareStat1}
          surveyCompareStat2={surveyCompareStat2}
          surveyCompareTextAnswer1={surveyCompareTextAnswer1}
          surveyCompareTextAnswer2={surveyCompareTextAnswer2}
          comparesvId1={comparesvId1}
          comparesvId2={comparesvId2}
          surveys={surveys}
          surveyDetail={surveyDetail}
        />
      ))}
    </div>
  );
};

export default PreviewSectionList;
