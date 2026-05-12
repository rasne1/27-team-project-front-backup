const dummyData = ["a", "b", "c", "d"];
const SurveyAnswerHeader = () => {
  return (
    <div>
      <h2>답변보기</h2>
      <p>설문명: 2026년 하반기 교육 수요 조사</p>
      <div className="answer-header">
        <div>전체응답자: {dummyData.length}명</div>
      </div>
      <p>분야:{}</p>
    </div>
  );
};
export default SurveyAnswerHeader;
