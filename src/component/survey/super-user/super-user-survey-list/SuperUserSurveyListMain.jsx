import "./css/superUserSurveyModule.css";
import Pagination from "./Pagination.jsx";
import TableArea from "./TableArea.jsx";
import TopArea from "./TopArea.jsx";

const SuperUserSurveyListMain = () => {
  return (
    <div className="wrapper">
      <TopArea />
      <TableArea />
      <Pagination />
    </div>
  );
};

export default SuperUserSurveyListMain;
