import { useState } from "react";
import "../../Inquiry/css/inquiry.css";
import { InquirySearch } from "../InquirySearch";
import { InquiryTable } from "../InquiryTable";

const InquiryAdminPage = () => {
  const [envParentId] = useState("060000");
  const [searchOption, setSearchOption] = useState({
    envId: "",
    qnaState: "",
    qnaTitle: "",
    qnaName: "",
  });
  return (
    <div className="inquiry-admin-page">
      <InquirySearch
        envParentId={envParentId}
        searchOption={searchOption}
        setSearchOption={setSearchOption}
      />

      <InquiryTable searchOption={searchOption} />
    </div>
  );
};

export default InquiryAdminPage;
