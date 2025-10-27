import Home from "@/pages/Home";
import HomeLayout from "@/pages/Home/layout";

export default [
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
];
