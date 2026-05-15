import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./Layout.jsx";
import { Main } from "../component/template/Main.jsx";
import { useSelector } from "react-redux";
import { generateRoute } from "../utils/routerUtils.jsx";
import UserList from "../component/user-page/components/super-user/UserList.jsx";
import UserInfo from "../component/user-page/components/super-user/UserInfo.jsx";
import InquiryAdminPage from "../component/Inquiry/page/InquiryAdminPage.jsx";
import FaqAdminPage from "../component/faq/page/FaqAdminPage.jsx";
import FaqUserPage from "../component/faq/page/FaqUserPage.jsx";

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
          path: "/faqadmin",
          element: <FaqAdminPage />,
        },
        {
          path: "/faquser",
          element: <FaqUserPage />,
        },
        {
          path: "/admin",
          element: <InquiryAdminPage />,
        },
        {
          path: "user",
          children: [
            { index: true, element: <UserList /> },
            { path: ":userId", element: <UserInfo /> },
          ],
        },
        ...routes,
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
