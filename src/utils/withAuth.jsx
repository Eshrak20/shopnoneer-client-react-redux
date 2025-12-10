import { useGetMyProfileQuery } from "@/redux/api/profileApi";
import { Navigate } from "react-router";

export const withAuth = (Component, requiredRole) => {
  return function AuthWrapper() {
    const { data: profileData, isLoading } = useGetMyProfileQuery();

    if (!isLoading && !profileData?.data?.data.email) {
      return <Navigate to="/login" />;
    }

    if (requiredRole && !isLoading && requiredRole !== profileData?.data?.data.role) {
      return <Navigate to="/unauthorized" />;
    }

    return <Component />;
  };
};
