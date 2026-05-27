import styles from "./SurveyResult.module.css";

const InputAnswerList = ({ answers }) => {
  return (
    <div className={styles.inputAnswerList}>
      <ul>
        {answers.map((answer, idx) => (
          <li key={idx}>{answer}</li>
        ))}
      </ul>
      {answers.length > 5 && <span className={styles.scrollHint}></span>}
    </div>
  );
};

export default InputAnswerList;
