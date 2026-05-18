import { Link } from "react-router-dom";

const SurveySection = () => {
  // const {detaildata:[dddd:a]} = useSelector((store) => store.oneList);
  return (
    <div className="survey-section">
      <div className="section-header">
        <span className="section-title">설문 문항</span>
        <div className="section-btns">
          <Link to={"/create"}>
            <button className="btn btn-outline">수정</button>
          </Link>
        </div>
      </div>
      <div>설문 등록 한 내용이 나올 곳</div>
    </div>
  );
};

export default SurveySection;
