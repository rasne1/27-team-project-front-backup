import SurveyAnswerHeader from "./SurveyAnswerHeader";
import "./SurveyAnswer.css";
import BarChart from "./BarChart";

const SurveyAnswerList = () => {
  return (
    <>
      <SurveyAnswerHeader />
      <div className="wrapper">
        <div className="answer-list">
          <h3>Q1(척도형)</h3>얼마나 만족하십니까?
        </div>
        <div>ㅁ ㅁ ㅁ ㅁ ㅁ</div>
      </div>
      <div className="wrapper">
        <div className="answer-list">
          <h3>Q2(선택형)</h3>듣고싶은 과목?(복수 선택 가능)
        </div>
        <BarChart />
      </div>
      <div className="wrapper">
        <div className="answer-list">
          <h3>Q3(입력형)</h3>자유롭게 듣고싶은 과목을 작성해주세요
        </div>
        <div className="input">
          <li>답변1</li>
          <li>답변2</li>
          <li>답변3</li>
          <li>답변4</li>
          <li>답변5</li>
          <li>답변6</li>
          <li>답변7</li>
        </div>
      </div>
    </>
  );
};
export default SurveyAnswerList;
