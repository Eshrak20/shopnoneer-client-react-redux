import { lazy } from "react";
// import MyProfile from "@/Pages/Dashboard/User/MyProfile";
// const Overview = lazy(() => import("@/Pages/Dashboard/Overview/Overview"));

export const userSidebarItems = [
  {
    title: "Dashboard",
    items: [
      {
        title: "Quick Actions",
        // url: "/user/dashboard/quick-actions",
        // component: Overview,
        icon: "FiBell",
      },
      {
        title: "My Profile",
        // url: "/user/dashboard/my-profile",
        // component: MyProfile,
        icon: "FiUser",
      },
    ],
  },
];

