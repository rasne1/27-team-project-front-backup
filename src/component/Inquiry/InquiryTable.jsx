import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styles from "../Inquiry/css/inquiry.module.css";
import { faqThunks } from "../../toolkit/slices/faqSlice";

export const InquiryTable = ({ currentPage, setCurrentPage, searchOption }) => {
  const { qnaList, pagination } = useSelector((store) => store.faq);

  const dispatcher = useDispatch();

  const pages =
    pagination.totalPages > 0
      ? Array.from(
          {
            length: pagination.endPage - pagination.startPage + 1,
          },
          (_, index) => pagination.startPage + index,
        )
      : [];

  return (
    <>
      <table className={styles.inquiryTable}>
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
              className={
                inquiry.qnaState === "N" && inquiry.calculatedDate > 3
                  ? styles.waitRow
                  : ""
              }
            >
              <td>{number + 1}</td>

              <td>{inquiry.qnaEnvName}</td>

              <td>{inquiry.qnaState === "N" ? "답변 대기" : "답변 완료"}</td>

              <td>{inquiry.qnaUpdateDate}</td>

              <td>{inquiry.calculatedDate}일</td>

              <td>{inquiry.qnaCompany}</td>

              <td>{inquiry.qnaName}</td>

              <td>{inquiry.qnaCreateDate}</td>

              <td>{inquiry.qnaManagerName}</td>

              <td>
                <Link to={`/answer/api/question/${inquiry.qnaId}`}>
                  {inquiry.qnaTitle}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => {
              setCurrentPage(page);

              dispatcher(faqThunks.questionsList(searchOption, page, 10));
            }}
          >
            {page}
          </button>
        ))}
      </div>
    </>
  );
};
