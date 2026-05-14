import "../../Inquiry/css/inquiry.css";
import { InquirySearch } from "../InquirySearch";
import { InquiryTable } from "../InquiryTable";

const InquiryAdminPage = () => {
  return (
    <div className="inquiry-admin-page">
      <InquirySearch />

      <InquiryTable />
    </div>
  );
};

export default InquiryAdminPage;
