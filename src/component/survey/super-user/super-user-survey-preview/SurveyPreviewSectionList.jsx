import styles from "./css/surveyPreview.module.css";
import PreviewSection from "./SurveyPreviewSection";

const PreviewSectionList = ({ sections, surveyStat, surveyTextAnswer }) => {
  return (
    <div className={styles.previewSectionList}>
      {sections.map((section, index) => (
        <PreviewSection
          key={section.id}
          section={section}
          sectionIndex={index}
          surveyStat={surveyStat}
          surveyTextAnswer={surveyTextAnswer}
        />
      ))}
    </div>
  );
};

export default PreviewSectionList;
