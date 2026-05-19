import CompleteButtonArea from "./CompleteButtonArea";
import CompleteInfoBox from "./CompleteInfoBox";

const CompleteContent = () => {
  return (
    <section className="complete-content">
      <div className="check-icon-wrap">
        <div className="check-icon">✓</div>
      </div>

      <h3 className="complete-title">설문 응답이 완료되었습니다.</h3>
      <p className="complete-message">참여해 주셔서 감사합니다.</p>

      <CompleteInfoBox />

      <CompleteButtonArea />
    </section>
  );
};

export default CompleteContent;
