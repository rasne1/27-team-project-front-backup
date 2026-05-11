import { useState } from "react";
import "./css/index.css";

const Main = () => {
  const [satisfaction, setSatisfaction] = useState("만족");
  const [answer, setAnswer] = useState("");

  return (
    <div className="survey-answer-wrapper">
      <h2 className="page-title">설문 응답</h2>

      <section className="answer-content">
        <h3 className="section-title">설문 응답</h3>

        <div className="survey-header">
          <div className="survey-title">2026 서비스 만족도 조사</div>

          <div className="progress-info">
            <span>1 / 5</span>
            <span>20%</span>
          </div>
        </div>

        <div className="progress-bar">
          <div className="progress-fill"></div>
        </div>

        <div className="question-card">
          <div className="question-title">
            <span>Q1.</span>
            <p>우리 서비스 전반에 대한 만족도는 어느 정도인가요?</p>
          </div>

          <div className="radio-list">
            {["매우 만족", "만족", "보통", "불만족", "매우 불만족"].map(
              (item) => (
                <label key={item} className="radio-item">
                  <input
                    type="radio"
                    name="satisfaction"
                    value={item}
                    checked={satisfaction === item}
                    onChange={(event) => setSatisfaction(event.target.value)}
                  />
                  <span>{item}</span>
                </label>
              ),
            )}
          </div>
        </div>

        <div className="question-card text-card">
          <div className="question-title">
            <span>Q2.</span>
            <p>
              서비스에서 가장 만족스러웠던 점은 무엇인가요? (간단히
              작성해주세요)
            </p>
          </div>

          <input
            type="text"
            className="answer-input"
            placeholder="응답을 입력해주세요 (최대 300자)"
            maxLength={300}
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
          />
        </div>

        <div className="info-box">
          <div className="info-icon">i</div>
          <p>각 응답을 선택/입력 할때마다 자동 임시 저장됩니다.</p>
        </div>

        <div className="button-area">
          <button type="button" className="prev-button">
            이전
          </button>

          <button type="button" className="next-button">
            다음
          </button>

          <button type="button" className="submit-button">
            마지막 제출
          </button>
        </div>
      </section>
    </div>
  );
};

export default Main;
