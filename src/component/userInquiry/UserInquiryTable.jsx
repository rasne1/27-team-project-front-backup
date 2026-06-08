import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { questionThunk } from "../../toolkit/slices/questionSlice";
import { deleteQuestion } from "../../https/question/questionFetch";

export const UserInquiryTable = () => {
  const qnaList = useSelector((state) => state.question.questionUserInq) || [];
  const questionDispatcher = useDispatch();

  const handleDelete = async (qnaId) => {
    if (
      !window.confirm(
        "정말 이 문의를 삭제하시겠습니까? \n답변이 없는 문의만 삭제할 수 있으며, 삭제된 문의는 복구할 수 없습니다.",
      )
    )
      return;

    try {
      const response = await deleteQuestion(qnaId);
      alert(response.message || "정상적으로 삭제되었습니다.");
      window.location.reload();
    } catch (error) {
      alert(error.message || "삭제할 수 없는 문의입니다.");
    }
  };

  useEffect(() => {
    questionDispatcher(questionThunk.userInqList());
  }, [questionDispatcher]);

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>순번</th>
            <th>문의 유형</th>
            <th>문의 제목</th>
            <th>답변 상태</th>
            <th>문의 등록 일시</th>
            <th>답변 등록 일시</th>
            <th>문의 삭제</th>
          </tr>
        </thead>
        <tbody>
          {qnaList.length === 0 ? (
            <tr>
              <td colSpan={7}>문의 내역이 없습니다.</td>
            </tr>
          ) : (
            qnaList.map((inquiry, number) => (
              <tr key={inquiry.qnaId}>
                <td>{number + 1}</td>
                <td>{inquiry.qnaEnvName}</td>

                {inquiry.qnaState === "Y" ? (
                  <td>
                    <Link to={`/answer/api/question/${inquiry.qnaId}`}>
                      {inquiry.qnaTitle}
                    </Link>
                  </td>
                ) : (
                  <td>{inquiry.qnaTitle}</td>
                )}

                <td>
                  <span>
                    {inquiry.qnaState === "N" ? "답변 대기" : "답변 완료"}
                  </span>
                </td>

                <td>{inquiry.qnaCreateDate}</td>
                <td>{inquiry.qnaUpdateDate || "-"}</td>
                <td>
                  {inquiry.answerCount === 0 ? (
                    <button onClick={() => handleDelete(inquiry.qnaId)}>
                      X
                    </button>
                  ) : (
                    <></>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div style={{ marginTop: "20px", textAlign: "right" }}>
        <Link to="/questions" className="btn-write">
          문의하기
        </Link>
      </div>
    </>
  );
};
