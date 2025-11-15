import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import Navbar from "./component/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import FormPage from "./pages/Form.jsx";
import UserList from "./pages/UserList.jsx";
import UserDetail from "./pages/UserDetail.jsx";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,  // layout
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/About",
        element: <About />,
      },
      {
        path: "/Form",
        element: <FormPage />,  // ✔ Your form page
      },
      {
        path: "/UserList",
        element: <UserList />,
      },
      {
        path: "/UserList/:id",   // ✔ must match the Link in UserList
        element: <UserDetail />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
