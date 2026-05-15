import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./Layout.jsx";
import { Main } from "../component/template/Main.jsx";
import { useSelector } from "react-redux";
import { generateRoute } from "../utils/routerUtils.jsx";
import ParticipantMain from "../component/survey/super-user/super-user-survey-participant/ParticipantMain.jsx";
import SurveyCreate from "../component/survey/super-user/super-user-survey-create/SurveyCreate.jsx";
import SurveyPage from "../component/survey/super-user/super-user-survey-email/SurveyPage.jsx";
import SuperUserSurveyListMain from "../component/survey/super-user/super-user-survey-list/SuperUserSurveyListMain.jsx";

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
          path: "participant",
          element: <ParticipantMain />,
        },
        {
          path: "create",
          element: <SurveyCreate />,
        },
        {
          path: "creat",
          element: <SurveyPage />,
        },
        {
          path: "crea",
          element: <SuperUserSurveyListMain />,
        },
        ...routes,
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
