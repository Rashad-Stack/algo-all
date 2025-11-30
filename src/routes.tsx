import Home from "@/pages/Home";
import HomeLayout from "@/pages/Home/layout";
import { Navigate } from "react-router";
import Auth from "./pages/auth";
import ChoosePlatformForm from "./pages/auth/_components/ChoosePlatformForm";
import ForgotPasswordForm from "./pages/auth/_components/ForgotPasswordForm";
import OtpForm from "./pages/auth/_components/OtpForm";
import ResetPasswordForm from "./pages/auth/_components/ResetPasswordForm";
import SigninForm from "./pages/auth/_components/SigninForm";
import SignupForm from "./pages/auth/_components/SignupForm";
import Dashboard from "./pages/Dashboard";
import DashboardLayout from "./pages/Dashboard/Layout";
import Strategies from "./pages/Strategies";
import CustomTab from "./pages/Strategies/_components/CustomTab";
import DeployedTab from "./pages/Strategies/_components/DeployedTab";
import PrebuildTab from "./pages/Strategies/_components/PrebuildTab";
import PublicTab from "./pages/Strategies/_components/PublicTab";
import StrategyAnalyzer from "./pages/StrategyAnalyzer";
import StrategyBuilder from "./pages/StrategyBuilder";
import Performance from "./pages/Dashboard/_components/Performance";
import Community from "./pages/Dashboard/_components/Community";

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
        path: "/dashboard",
        element: <Navigate to="/dashboard/home" replace={true} />,
      },
      {
        path: "home",
        element: <Dashboard />,
      },
      {
        path: "strategies",
        element: <Strategies />,
        children: [
          { index: true, element: <PrebuildTab /> },
          { path: "custom", element: <CustomTab /> },
          { path: "deployed", element: <DeployedTab /> },
          { path: "public", element: <PublicTab /> },
        ],
      },
      {
        path: "strategy-analyzer",
        element: <StrategyAnalyzer />,
      },
      {
        path: "strategy-builder",
        element: <StrategyBuilder />,
      },
      {
        path: "performance",
        element: <Performance />
      },
      {
        path: "community",
        element: <Community></Community>
      },
    ],
  },
];
