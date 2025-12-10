import { lazy } from "react";
import MyProfile from "@/Pages/Dashboard/User/MyProfile";


const Overview = lazy(() => import("@/Pages/Dashboard/Overview/Overview"));

export const adminSidebarItems  = [
  {
    title: "Dashboard",
    items: [
      {
        title: "Quick Actions",
        // url: "/admin/dashboard/quick-actions",
        url: "/",
        // component: Overview,
        icon: "FiBell",
      },
      {
        title: "My Profile",
        // url: "/admin/dashboard/my-profile",
        // component: MyProfile,
        icon: "FiUser",
      },
    ],
  },
];
