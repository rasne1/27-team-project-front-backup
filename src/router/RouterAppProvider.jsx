import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./Layout.jsx";
import { Main } from "../component/template/Main.jsx";
import FaqAdminPage from "../component/faq/page/FaqAdminPage.jsx";
import FaqUserPage from "../component/faq/page/FaqUserPage.jsx";

export const RouterAppProvider = () => {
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
          path: "admin/faq",
          element: <FaqAdminPage />,
        },
        {
          path: "user/faq",
          element: <FaqUserPage />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
