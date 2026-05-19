import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { faqThunks } from "../../toolkit/slices/faqSlice";

export const InquiryTable = () => {
  const dispatcher = useDispatch();
  useEffect(() => {
    dispatcher(faqThunks.questionsList());
  }, []);

  const { qnaList } = useSelector((store) => store.faq);
  console.log(qnaList);

  return (
    <>
      <table className="inquiry-table">
        <thead>
          <tr>
            <th>순번</th>
            <th>문의 유형</th>
            <th>답변 상태</th>
            <th>답변 등록 일시</th>
            <th>답변 등록 대기일</th>
            <th>회사</th>
            <th>문의자</th>
            <th>문의 등록 일시</th>
            <th>답변 등록자</th>
            <th>문의 제목</th>
          </tr>
        </thead>

        <tbody>
          {qnaList.map((inquiry, number) => (
            <tr
              key={inquiry.qnaId}
              className={inquiry.qnaState === "N" ? "wait-row" : ""}
            >
              <td>{number + 1}</td>

              <td>{inquiry.qnaEnvName}</td>

              <td>{inquiry.qnaState === "N" ? "답변 대기" : "답변 완료"}</td>

              <td>{inquiry.qnaUpdateDate}</td>

              <td>{inquiry.answer}일</td>

              <td>{inquiry.qnaCompany}</td>

              <td>{inquiry.usrId}</td>

              <td>{inquiry.qnaCreateDate}</td>

              <td>{inquiry.qnaManagerName}</td>

              <td className="inquiry-title">
                <Link to={`/admin/inquiry/${inquiry.qnaId}`}>
                  {inquiry.qnaName}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};
