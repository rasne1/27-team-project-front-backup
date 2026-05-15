import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./Layout.jsx";
import { Main } from "../component/template/Main.jsx";
import { useSelector } from "react-redux";
import { generateRoute } from "../utils/routerUtils.jsx";
import { SignUpView } from "../component/login/SignUpView.jsx";
import UserList from "../component/user-page/components/super-user/UserList.jsx";
import UserInfo from "../component/user-page/components/super-user/UserInfo.jsx";
import SurveyListMain from "../component/survey/client/client-survey-list/SurveyListMain";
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
          path: "user",
          children: [
            { index: true, element: <UserList /> },
            { path: ":userPkId", element: <UserInfo /> },
          ],
        },
        { path: "survey-list", element: <SuperUserSurveyListMain /> },
        ...routes,
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
