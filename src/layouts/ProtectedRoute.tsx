import { useGetMe } from "@/features/auth/api/user/useGetMe";
import { authRouters } from "@/routes";
import { SplashScreen } from "@/screens/SplashScreen";
import { AppError } from "@/shared/api/axios";
import { Navigate, Outlet } from "react-router";

function ProtectedRoute() {
  const { isPending, error } = useGetMe();

  if (isPending) {
    return <SplashScreen />;
  }

  if (error instanceof AppError && error.status === 401) {
    return <Navigate to={authRouters.login} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
