import { createBrowserRouter, Outlet } from "react-router";
import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import PrivateRouter from "../component/PrivateRouter";
import TodoPage from "../pages/CreatePage";
import UpdateTodoPage from "../pages/UpdateTodoPage";
import { loadTodos } from "../loaders/todo.loader";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "auth",
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "register", element: <RegisterPage /> },
        ],
      },
      {
        path: "create",
        element: (
          <PrivateRouter>
            <Outlet />
          </PrivateRouter>
        ),
        children: [
          {
            path: ":page",
            loader: loadTodos,
            element: <TodoPage />,
          },
          {
            path: "update/:id",
            element: <UpdateTodoPage />,
          },
        ],
      },
    ],
  },
]);
