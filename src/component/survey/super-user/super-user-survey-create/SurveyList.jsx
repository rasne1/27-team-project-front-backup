const SurveyList = ({
  surveyData,
  onSectionNameChange,
  onAddQuestion,
  onAddOption,
  onDeleteOption,
  questionNumber,
  onQuestionTypeChange,
  onQuestionChange,
  onDeleteQuestion,
  onOptionChange,
  onScaleLabelChange,
  scaleCountOptions,
  onDeleteSection,
}) => {
  return (
    <section className="section-list">
      {surveyData.sections.map((section, sectionIndex) => (
        <div className="section-card" key={section.id}>
          <div className="section-header">
            <div className="drag-handle">⋮</div>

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
              className="outline-red-btn section-delete-btn"
              onClick={() => onDeleteSection(section.id)}
            >
              분야 삭제
            </button>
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
                      <>
                        <div className="question-sub-line">
                          <label>척도 항목수</label>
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
                            <option value="">선택</option>
                            {scaleCountOptions.map((count) => (
                              <option key={count} value={count}>
                                {count}개
                              </option>
                            ))}
                          </select>
                        </div>

                        {Number(question.scaleCount) > 0 && (
                          <div className="scale-label-area">
                            {question.scaleLabels.map((label, index) => (
                              <div className="scale-label-field" key={index}>
                                <span>{index + 1}</span>
                                <input
                                  type="text"
                                  value={label}
                                  placeholder={`${index + 1}번 척도 항목명`}
                                  onChange={(event) =>
                                    onScaleLabelChange(
                                      section.id,
                                      question.id,
                                      index,
                                      event.target.value,
                                    )
                                  }
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                    {question.type === "선택형" && (
                      <div className="choice-option-area">
                        {question.options.map((option, optionIndex) => (
                          <div className="choice-option" key={optionIndex}>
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

                            <button
                              type="button"
                              className="choice-option-delete-btn"
                              onClick={() =>
                                onDeleteOption(
                                  section.id,
                                  question.id,
                                  optionIndex,
                                )
                              }
                              aria-label={`${optionIndex + 1}번 선택지 삭제`}
                            >
                              ×
                            </button>
                          </div>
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
