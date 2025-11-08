import Home from "@/pages/Home";
import HomeLayout from "@/pages/Home/layout";
import Dashboard from "./Dashboard";
import DashboardLayout from "./Dashboard/Layout";
import Auth from "./pages/auth";
import ChoosePlatformForm from "./pages/auth/_components/ChoosePlatformForm";
import ForgotPasswordForm from "./pages/auth/_components/ForgotPasswordForm";
import OtpForm from "./pages/auth/_components/OtpForm";
import ResetPasswordForm from "./pages/auth/_components/ResetPasswordForm";
import SigninForm from "./pages/auth/_components/SigninForm";
import SignupForm from "./pages/auth/_components/SignupForm";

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
  {
    path: "/auth",
    element: <Auth />,
    children: [
      { index: true, element: <SignupForm /> },
      {
        path: "signin",
        element: <SigninForm />,
      },
      {
        path: "forgot-password",
        element: <ForgotPasswordForm />,
      },
      {
        path: "verify-otp",
        element: <OtpForm />,
      },
      {
        path: "reset-password",
        element: <ResetPasswordForm />,
      },
      {
        path: "choose-platform",
        element: <ChoosePlatformForm />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "strategies",
        element: <div>Strategies Page</div>,
      },
      {
        path: "strategy-analyzer",
        element: <div>Strategy Analyzer Page</div>,
      },
      {
        path: "strategy-builder",
        element: <div>Strategy Builder Page</div>,
      },
      {
        path: "performance",
        element: <div>Performance Page</div>,
      },
      {
        path: "community",
        element: <div>Community Page</div>,
      },
    ],
  },
];
