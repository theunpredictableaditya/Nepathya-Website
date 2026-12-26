import { createBrowserRouter } from "react-router-dom";

import App from "./App"
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Academics from "./pages/Academics/Academics";
import Career from "./pages/Career/Career";
import StudentLife from "./pages/Student's Life/StudentLife";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/academics",
        element: <Academics />,
      },
      {
        path: "/students-life",
        element: <StudentLife />,
      },
      {
        path: "/career",
        element: <Career />,
      },
    ],
  },
]);
