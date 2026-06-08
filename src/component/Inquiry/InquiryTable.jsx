import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import styles from "../Inquiry/css/inquiry.module.css";
import { faqActions, faqThunks } from "../../toolkit/slices/faqSlice";
import { maskName } from "../../utils/maskUtils";
import { FaqConfirmModal } from "../faq/FaqConfirmModal";

export const InquiryTable = ({ currentPage, setCurrentPage, searchOption }) => {
  const { qnaList, pagination, error } = useSelector((store) => store.faq);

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
      {error && (
        <FaqConfirmModal
          title="오류"
          content={error}
          type="error"
          onOkHandler={() => dispatcher(faqActions.error(null))}
          onCancelHandler={() => dispatcher(faqActions.error(null))}
        />
      )}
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
        {qnaList.length === 0 ? (
          <tbody>
            <tr>
              <td colSpan={10}>검색 결과가 없습니다.</td>
            </tr>
          </tbody>
        ) : (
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

                <td>{inquiry.qnaUpdateDateStr}</td>

                <td>{inquiry.calculatedDate}일</td>

                <td>{inquiry.qnaCompany}</td>

                <td>{maskName(inquiry.qnaName)}</td>

                <td>{inquiry.qnaCreateDateStr}</td>

                <td>{inquiry.qnaManagerName}</td>

                <td className={styles.inquiryTitle}>
                  <Link
                    to={`/answer/api/question/${inquiry.qnaId}`}
                    className={`${styles.inquiryLink} ${
                      inquiry.qnaState === "N" && inquiry.calculatedDate > 3
                        ? styles.waitRow
                        : ""
                    }`}
                  >
                    {inquiry.qnaTitle}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        )}
      </table>
      <div className="pagination">
        <button
          disabled={pagination.currentPage <= 10}
          onClick={() =>
            dispatcher(
              faqThunks.questionsList(
                searchOption,
                pagination.startPage - 10,
                10,
              ),
            )
          }
        >
          {"<"}
        </button>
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
        <button
          disabled={pagination.currentPage + 10 > pagination.totalPages}
          onClick={() =>
            dispatcher(
              faqThunks.questionsList(
                searchOption,
                pagination.endPage + 10,
                10,
              ),
            )
          }
        >
          {">"}
        </button>
      </div>
    </>
  );
};
