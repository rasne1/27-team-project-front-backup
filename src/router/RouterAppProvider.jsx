import { useSelector } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import EnvironmentMain from "../component/environment/EnvironmentMain.jsx";
import FaqAdminPage from "../component/faq/page/FaqAdminPage.jsx";
import FaqUserPage from "../component/faq/page/FaqUserPage.jsx";
import InquiryAdminPage from "../component/Inquiry/page/InquiryAdminPage.jsx";
import { AdminDashboard } from "../component/login/authenticationtest/AdminDashBoard";
import { SuperAdminDashboard } from "../component/login/authenticationtest/SuperAdminDashBoard";
import { UserDashboard } from "../component/login/authenticationtest/UserDashBoard";
import { SignUpView } from "../component/login/regist/SignUpView.jsx";
import SurveyCreate from "../component/survey/super-user/super-user-survey-create/SurveyCreate.jsx";
import SurveyPage from "../component/survey/super-user/super-user-survey-email/SurveyPage.jsx";
import ParticipantMain from "../component/survey/super-user/super-user-survey-participant/ParticipantMain.jsx";
import { Main } from "../component/template/Main.jsx";
import UserInfo from "../component/user-page/components/super-user/UserInfo.jsx";
import UserList from "../component/user-page/components/super-user/UserList.jsx";
import { generateRoute } from "../utils/routerUtils.jsx";
import { Layout } from "./Layout.jsx";
import DemandSurveyListMain from "../component/survey/super-user/super-user-survey-list/survey-list-main/DemandSurveyListMain";
import PreSurveyListMain from "../component/survey/super-user/super-user-survey-list/survey-list-main/PreSurveyListMain";
import PostSurveyListMain from "../component/survey/super-user/super-user-survey-list/survey-list-main/PostSurveyListMain";
import SatisfactionSurveyListMain from "../component/survey/super-user/super-user-survey-list/survey-list-main/SatisfactionSurveyListMain";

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
          path: "/enviroment",
          element: <EnvironmentMain />,
        },
        {
          path: "/create",
          element: <SurveyCreate />,
        },
        {
          path: "/participant",
          element: <ParticipantMain />,
        },
        {
          path: "/surveyPage",
          element: <SurveyPage />,
        },
        {
          path: "/survey-list/demand",
          element: <DemandSurveyListMain />,
        },
        {
          path: "/survey-list/pre",
          element: <PreSurveyListMain />,
        },
        {
          path: "/survey-list/post",
          element: <PostSurveyListMain />,
        },
        {
          path: "/survey-list/satisfaction",
          element: <SatisfactionSurveyListMain />,
        },
        {
          path: "user",
          children: [
            { index: true, element: <UserList /> },
            { path: ":userPkId", element: <UserInfo /> },
          ],
        },
        {
          path: "superadmintest",
          element: <SuperAdminDashboard />,
        },
        {
          path: "admintest",
          element: <AdminDashboard />,
        },
        {
          path: "usertest",
          element: <UserDashboard />,
        },
        ...routes,
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
