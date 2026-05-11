import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from './Layout.jsx';
import { Main } from '../component/template/Main.jsx';
import { SignUpView } from '../component/template/login/SignUpView.jsx';

export const RouterAppProvider = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '',
          element: <Main />,
        },
        {
          path: '/sign-up',
          element: <SignUpView />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
