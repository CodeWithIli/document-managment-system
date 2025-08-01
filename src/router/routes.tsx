import MainLayout from "../layouts/MainLayout";
import FileExplorer from "../pages/FileExplorer";

import type { JSX } from "react";
import PrivateRoute from "./PrivateRoute";
import Login from "../pages/Login";

interface RouteProps {
  name: string;
  path: string;
  element: JSX.Element;
}

export const routes: RouteProps[] = [
  {
    name: "home",
    path: "/",
    element: (
      <PrivateRoute>
        <MainLayout>
          <FileExplorer />
        </MainLayout>
      </PrivateRoute>
    ),
  },
  {
    name: "login",
    path: "/login",
    element: <Login />,
  },
];

export default routes;
