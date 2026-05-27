import { useState } from "react";
import styles from "../../Inquiry/css/inquiry.module.css";
import { InquirySearch } from "../InquirySearch";
import { InquiryTable } from "../InquiryTable";

const InquiryAdminPage = () => {
  const [envParentId] = useState("060000");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchOption, setSearchOption] = useState({
    envId: "",
    qnaState: "",
    qnaTitle: "",
    qnaName: "",
  });
  return (
    <div className={styles.inquiryAdminPage}>
      <InquirySearch
        envParentId={envParentId}
        searchOption={searchOption}
        setSearchOption={setSearchOption}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <InquiryTable
        searchOption={searchOption}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default InquiryAdminPage;
