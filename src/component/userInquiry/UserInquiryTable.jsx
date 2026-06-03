import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { questionThunk } from "../../toolkit/slices/questionSlice";

export const UserInquiryTable = () => {
  const qnaList = useSelector((state) => state.question.questionUserInq) || [];
  const questionDispatcher = useDispatch();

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
              <td colSpan={6}>문의 내역이 없습니다.</td>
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
                  <Link to={`/question/api/delete/${inquiry.qnaId}`}>X</Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
};
