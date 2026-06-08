import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { questionThunk } from "../../toolkit/slices/questionSlice";
import { deleteQuestion } from "../../https/question/questionFetch";
import style from "./css/UserInquiryTable.module.css";

export const UserInquiryTable = () => {
  const qnaList = useSelector((state) => state.question.questionUserInq) || [];
  const questionDispatcher = useDispatch();
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    questionDispatcher(questionThunk.userInqList());
  }, [questionDispatcher]);

  const handleDelete = useCallback(
    async (qnaId) => {
      if (isDeleting) return;
      if (
        !window.confirm(
          "정말 이 문의를 삭제하시겠습니까? \n답변이 없는 문의만 삭제할 수 있으며, 삭제된 문의는 복구할 수 없습니다.",
        )
      )
        return;

      setIsDeleting(true);
      try {
        const response = await deleteQuestion(qnaId);
        alert(response.message || "정상적으로 삭제되었습니다.");
        questionDispatcher(questionThunk.userInqList());
      } catch (error) {
        alert(error.message || "삭제할 수 없는 문의입니다.");
      } finally {
        setIsDeleting(false);
      }
    },
    [isDeleting, questionDispatcher],
  );

  return (
    <div className={style.tableContainer}>
      <div className={style.tableHeaderArea}>
        <div className={style.totalCount}>
          총 {qnaList.length}건의 문의가 조회되었습니다.
        </div>
      </div>

      <table className={style.inquiryTable}>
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
              <td colSpan={7} className={style.emptyRow}>
                등록된 문의 내역이 없습니다.
              </td>
            </tr>
          ) : (
            qnaList.map((inquiry, number) => (
              <tr key={inquiry.qnaId}>
                <td>{number + 1}</td>
                <td className={style.envNameCell}>{inquiry.qnaEnvName}</td>

                <td>
                  {inquiry.qnaState === "Y" ? (
                    <Link
                      to={`/answer/api/question/${inquiry.qnaId}`}
                      className={style.qnaLink}
                    >
                      {inquiry.qnaTitle}
                    </Link>
                  ) : (
                    <span className={style.qnaTextTitle}>
                      {inquiry.qnaTitle}
                    </span>
                  )}
                </td>

                <td>
                  <span
                    className={`${style.statusBadge} ${inquiry.qnaState === "N" ? style.statusWait : style.statusComplete}`}
                  >
                    {inquiry.qnaState === "N" ? "답변 대기" : "답변 완료"}
                  </span>
                </td>

                <td>{inquiry.qnaCreateDate}</td>
                <td>{inquiry.qnaUpdateDate || "-"}</td>

                <td>
                  {inquiry.answerCount === 0 ? (
                    <button
                      onClick={() => handleDelete(inquiry.qnaId)}
                      className={style.deleteBtn}
                      disabled={isDeleting}
                    >
                      {isDeleting ? "-" : "X"}
                    </button>
                  ) : (
                    <span className={style.disabledDash}>-</span>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className={style.btnRow}>
        <Link to="/questions" className={style.btnWrite}>
          문의하기
        </Link>
      </div>
    </div>
  );
};
