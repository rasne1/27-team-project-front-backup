import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./Layout.jsx";
import { Main } from "../component/template/main/Main.jsx";
import { useSelector } from "react-redux";
import { SignUpView } from "../component/regist/SignUpView.jsx";
import UserList from "../component/user-page/components/super-user/UserList.jsx";
import UserInfo from "../component/user-page/components/super-user/UserInfo.jsx";
import FaqAdminPage from "../component/faq/page/FaqAdminPage.jsx";
import FaqUserPage from "../component/faq/page/FaqUserPage.jsx";
import InquiryAdminPage from "../component/Inquiry/page/InquiryAdminPage.jsx";
import SurveyCreate from "../component/survey/super-user/super-user-survey-create/SurveyCreate.jsx";
import SurveyPage from "../component/survey/super-user/super-user-survey-email/SurveyPage.jsx";
import ParticipantMain from "../component/survey/super-user/super-user-survey-participant/ParticipantMain.jsx";
import { generateRoute } from "../utils/routerUtils.jsx";
import DemandSurveyListMain from "../component/survey/super-user/super-user-survey-list/survey-list-main/DemandSurveyListMain";
import PrePostSurveyListMain from "../component/survey/super-user/super-user-survey-list/survey-list-main/PrePostSurveyListMain.jsx";
import SatisfactionSurveyListMain from "../component/survey/super-user/super-user-survey-list/survey-list-main/SatisfactionSurveyListMain";
import UserMyPage from "../component/user-page/components/user/UserMyPage.jsx";
import SurveyResult from "../component/survey/super-user/super-user-survey-result/SurveyResult.jsx";
import EnvironmentMain from "../component/environment/EnvironmentMain.jsx";
import { AdminSignUpMain } from "../component/regist/AdminSignUpMain.jsx";
import { AdminList } from "../component/user-page/admin/AdminList.jsx";
import SurveyPreviewMain from "../component/survey/super-user/super-user-survey-preview/SurveyPreviewMain.jsx";
import AnswerMain from "../component/answer/components/AnswerMain.jsx";
import QuestionCreateMain from "../component/questions/components/QuestionCreateMain.jsx";
import ChangePasswordView from "../component/login/ChangePasswordView.jsx";
import SurveyMain from "../component/survey/client/client-response-survey/SurveyMain.jsx";
import SurveyListMain from "../component/survey/client/client-survey-list/SurveyListMain.jsx";
import SurveyResponseResultMain from "../component/survey/client/client-response-search/SurveySearchMain.jsx";
import SurveyCancelMain from "../component/survey/client/client-response-cancel/SurveyCancelMain.jsx";
import { DownloadHistory } from "../component/downloadHistory/page/DownloadHistory.jsx";
import LoginHistoryList from "../component/login/LoginHistoryList.jsx";
import { CourseMain } from "../component/course/CourseMain.jsx";
import { CourseDetail } from "../component/course/components/CourseDetail.jsx";
import { CourseCreate } from "../component/course/components/CourseCreate.jsx";
import NotFoundView from "../component/notfound/NotFoundView.jsx";
import { UserInquiryTable } from "../component/userInquiry/UserInquiryTable.jsx";
import AdminApproval from "../component/regist/AdminApproval.jsx";

export const RouterAppProvider = () => {
  const menuEnv = useSelector((state) => state.ui.menu);
  const routes = generateRoute(menuEnv);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "",
          element: <Main />,
        },
        {
          path: "/sign-up",
          element: <SignUpView />,
        },
        {
          path: "/faqadmin",
          element: <FaqAdminPage />,
        },
        {
          path: "/faquser",
          element: <FaqUserPage />,
        },
        {
          path: "/inq",
          element: <InquiryAdminPage />,
        },
        {
          path: "/environment",
          element: <EnvironmentMain />,
        },
        {
          path: "/survey-list/:surveyCategory/surveyCreate",
          element: <SurveyCreate />,
        },
        {
          path: "/survey-list/:surveyCategory/surveyCreate/:svId",
          element: <SurveyCreate />,
        },
        {
          path: "/participant/:svId",
          element: <ParticipantMain />,
        },
        {
          path: "/surveyPage/:svId",
          element: <SurveyPage />,
        },
        {
          path: "/surveyResult/:svId",
          element: <SurveyResult />,
        },
        {
          path: "/survey-preview/:svId",
          element: <SurveyPreviewMain />,
        },
        {
          path: "/survey-list/demand",
          element: <DemandSurveyListMain />,
        },
        {
          path: "/survey-list/prepost",
          element: <PrePostSurveyListMain />,
        },
        {
          path: "/survey-list/satisfaction",
          element: <SatisfactionSurveyListMain />,
        },
        {
          path: "user-list",
          element: <UserList />,
        },
        {
          path: "user/:userPkId",
          element: <UserInfo />,
        },
        {
          path: "admin/:adminPkId",
          element: <UserInfo />,
        },
        {
          path: "my-page",
          element: <UserMyPage />,
        },
        {
          path: "admin-regist",
          element: <AdminSignUpMain />,
        },
        {
          path: "admin-list",
          element: <AdminList />,
        },
        {
          path: "questions",
          element: <QuestionCreateMain />,
        },
        {
          path: "surveys/:svId/response",
          element: <SurveyMain />,
        },
        {
          path: "/survey-list",
          element: <SurveyListMain />,
        },
        {
          path: "/survey-cancel",
          element: <SurveyCancelMain />,
        },
        {
          path: "/surveys/:svId/result",
          element: <SurveyResponseResultMain />,
        },
        {
          path: "answer",
          children: [{ path: "api/question/:qnaId", element: <AnswerMain /> }],
        },
        {
          path: "/admin/changePassword",
          element: <ChangePasswordView />,
        },
        {
          path: "/user/changePassword",
          element: <ChangePasswordView />,
        },
        {
          path: "/question/inq",
          element: <UserInquiryTable />,
        },
        {
          path: "excel",
          element: <DownloadHistory />,
        },
        {
          path: "login-history",
          element: <LoginHistoryList />,
        },
        {
          path: "course",
          element: <CourseMain />,
        },
        {
          path: "course/:courseId",
          element: <CourseDetail />,
        },
        {
          path: "course/create",
          element: <CourseCreate />,
        },
        {
          path: "admin-regist-list",
          element: <AdminApproval />,
        },
        ...routes,
        {
          path: "*",
          element: <NotFoundView />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
