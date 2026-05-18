const SurveyList = ({
  surveyData,
  onSectionNameChange,
  onAddQuestion,
  onAddOption,
  questionNumber,
  onQuestionTypeChange,
  onQuestionChange,
  onDeleteQuestion,
  onOptionChange,
}) => {
  return (
    <section className="section-list">
      {surveyData.sections.map((section, sectionIndex) => (
        <div className="section-card" key={section.id}>
          <div className="section-header">
            <div className="drag-handle">⋮⋮</div>

            <div className="section-badge">분야 {sectionIndex + 1}</div>

            <label className="section-name-label">분야명</label>

            <input
              className="section-name-input"
              type="text"
              value={section.sectionName}
              onChange={(event) =>
                onSectionNameChange(section.id, event.target.value)
              }
            />

            <button
              type="button"
              className="outline-blue-btn section-add-btn"
              onClick={() => onAddQuestion(section.id)}
            >
              ＋ 질문 추가
            </button>

            <button type="button" className="more-btn">
              ⋮
            </button>
          </div>

          <div className="question-list">
            {section.questions.map((question) => {
              questionNumber += 1;

              return (
                <div className="question-row" key={question.id}>
                  <div className="question-number-box">Q{questionNumber}</div>

                  <div className="question-editor">
                    <div className="question-main-line">
                      <select
                        value={question.type}
                        onChange={(event) =>
                          onQuestionTypeChange(
                            section.id,
                            question.id,
                            event.target.value,
                          )
                        }
                      >
                        <option value="척도형">척도형</option>
                        <option value="입력형">입력형</option>
                        <option value="선택형">선택형</option>
                      </select>

                      <input
                        className="question-title-input"
                        type="text"
                        value={question.content}
                        placeholder="질문 내용을 입력하세요"
                        onChange={(event) =>
                          onQuestionChange(
                            section.id,
                            question.id,
                            "content",
                            event.target.value,
                          )
                        }
                      />

                      <button type="button" className="edit-btn">
                        수정
                      </button>

                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() =>
                          onDeleteQuestion(section.id, question.id)
                        }
                      >
                        삭제
                      </button>
                    </div>

                    {question.type === "척도형" && (
                      <div className="question-sub-line">
                        <label>척도 항목 수</label>
                        <select
                          value={question.scaleCount}
                          onChange={(event) =>
                            onQuestionChange(
                              section.id,
                              question.id,
                              "scaleCount",
                              event.target.value,
                            )
                          }
                        >
                          <option value="3">3</option>
                          <option value="5">5</option>
                          <option value="7">7</option>
                        </select>

                        <label>척도형</label>
                        <input
                          type="text"
                          value={question.scaleLabel}
                          onChange={(event) =>
                            onQuestionChange(
                              section.id,
                              question.id,
                              "scaleLabel",
                              event.target.value,
                            )
                          }
                        />
                      </div>
                    )}

                    {question.type === "입력형" && (
                      <div className="question-sub-line">
                        <label>답변 유형</label>
                        <select
                          value={question.answerType}
                          onChange={(event) =>
                            onQuestionChange(
                              section.id,
                              question.id,
                              "answerType",
                              event.target.value,
                            )
                          }
                        >
                          <option value="단문형">단문형</option>
                          <option value="장문형">장문형</option>
                        </select>
                      </div>
                    )}

                    {question.type === "선택형" && (
                      <div className="choice-option-area">
                        {question.options.map((option, optionIndex) => (
                          <label className="choice-option" key={optionIndex}>
                            <input type="checkbox" disabled />
                            <input
                              type="text"
                              value={option}
                              placeholder={`선택지 ${optionIndex + 1}`}
                              onChange={(event) =>
                                onOptionChange(
                                  section.id,
                                  question.id,
                                  optionIndex,
                                  event.target.value,
                                )
                              }
                            />
                          </label>
                        ))}

                        <button
                          type="button"
                          className="add-option-btn"
                          onClick={() => onAddOption(section.id, question.id)}
                        >
                          선택지 추가 ＋
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
};

export default SurveyList;
