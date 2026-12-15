import { useGetMe } from "@/features/user/api/useGetMe";
import { authRouters } from "@/routes";
import { SplashScreen } from "@/screens/SplashScreen";
import { Navigate, Outlet } from "react-router";

function ProtectedRoute() {
  const { isPending, data: user, error, refetch, isFetching } = useGetMe();

  if (isPending) {
    return <SplashScreen />;
  }

  if (error) {
    return (
      <main lang="en" className="grid min-h-dvh place-content-center gap-4 text-center">
        <p role="alert">Couldn’t check your session.</p>
        <button
          type="button"
          disabled={isFetching}
          onClick={() => void refetch()}
          className="type-subtitle-2 rounded-full bg-primary px-6 py-3 text-white"
        >
          {isFetching ? "Checking…" : "Try again"}
        </button>
      </main>
    );
  }

  if (!user) {
    return <Navigate to={`/${authRouters.login}`} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
