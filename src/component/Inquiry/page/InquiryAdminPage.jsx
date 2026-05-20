import { useState } from "react";
import "../../Inquiry/css/inquiry.css";
import { InquirySearch } from "../InquirySearch";
import { InquiryTable } from "../InquiryTable";

const InquiryAdminPage = () => {
  const [keyword, setKeyword] = useState("");
  return (
    <div className="inquiry-admin-page">
      <InquirySearch setKeyword={setKeyword} />

      <InquiryTable />
    </div>
  );
};

export default InquiryAdminPage;
