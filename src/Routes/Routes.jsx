import { createBrowserRouter, Navigate } from "react-router-dom";
import { userSidebarItems } from "./userSidebarItems";
import Main from "@/Layout/Main";
import Home from "@/Pages/Home/Home/Home";
import Login from "@/Pages/Login/Login";
import SignUp from "@/Pages/SignUp/SignUp";
import ResetPass from "@/Pages/ResetPass/ResetPass";
import ForgotPasswordForm from "@/Pages/ForgotPass/ForgotPasswordForm";
import Profile from "@/Pages/Profile/Profile";
import ProfileMain from "@/Pages/Profile/ProfileMain";
import Contact from "@/Pages/Contact/Contact";
import Detail from "@/Pages/Detail/Detail";
import DetailsPropMain from "@/Pages/DetailsProperty/DetailsPropMain/DetailsPropMain";
import Favourite from "@/Pages/Favourite/FavouriteMain/FavouriteMain";
import Faq from "@/Pages/Faq/Faq";
import LegalPage from "@/Pages/LegalPage/LegalPage";
import Error from "@/Pages/Error/Error";
import LoadingLottie from "../../public/assets/loadingLottie/loadingLottie";
import { generateRoutes } from "@/utils/generateRoutes";
import { withAuth } from "@/utils/withAuth";
import DashboardLayout from "@/Layout/DashboardLayout";
import Unauthorized from "@/Components/Unauthorized/Unauthorized";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Main,
    children: [
      { path: "/", Component: Home },
      { path: "/login", Component: Login },
      { path: "/signUp", Component: SignUp },
      { path: "/resetPass", Component: ResetPass },
      { path: "/forgotPassForm", Component: ForgotPasswordForm },
      { path: "/profile", Component: Profile },
      { path: "/profile-edit", Component: ProfileMain },
      { path: "/contact", Component: Contact },
      { path: "/detail/:housingId?", Component: Detail },
      { path: "/detailsPropMain/:id", Component: DetailsPropMain },
      { path: "/favouritePage", Component: Favourite },
      { path: "/faq", Component: Faq },
      { path: "/legal", Component: LegalPage },
      { path: "*", Component: Error },
      { path: "/loadingLottie", Component: LoadingLottie },
    ],
  },
  {
    // Component: withAuth(DashboardLayout, role.user),
    path: "/user/dashboard",
    children: [
      { index: true, element: <Navigate to="/user/dashboard/quick-actions" /> },
      ...generateRoutes(userSidebarItems),
    ],
  },
  {
    Component: Unauthorized,
    path: "/unauthorized",
  },
]);
