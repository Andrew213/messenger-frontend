import { Navigate, Route, Routes } from "react-router";
import AuthLayout from "./layouts/AuthLayout";
import ProtectedRoute from "./layouts/ProtectedRoute";
import LoginPage from "./pages/auth/LoginPage";
import WelcomeScreen from "./pages/auth/WelcomeScreen";
import { authRouters, mainRoutes } from "./routes";
import { SplashScreen } from "@/screens/SplashScreen";
import { useEffect, useState } from "react";
import ChatsPage from "@/pages/chats/ChatsPage";
import { useGetMe } from "@/features/user/api/useGetMe";
import OTPPage from "@/pages/auth/OTPPage";

function App() {
  const { isPending, data: user } = useGetMe();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash || isPending) {
    return <SplashScreen />;
  }

  const isAuthenticated = Boolean(user);
  return (
    <Routes>
      <Route
        index
        element={
          isAuthenticated ? (
            <Navigate to={`/${mainRoutes.chats}`} replace />
          ) : (
            <WelcomeScreen />
          )
        }
      />
      <Route element={<AuthLayout />}>
        <Route
          path={authRouters.login}
          element={
            isAuthenticated ? (
              <Navigate to={`/${mainRoutes.chats}`} replace />
            ) : (
              <LoginPage />
            )
          }
        />
        <Route
          path={authRouters.otp}
          element={
            isAuthenticated ? (
              <Navigate to={`/${mainRoutes.chats}`} replace />
            ) : (
              <OTPPage />
            )
          }
        />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path={mainRoutes.chats} element={<ChatsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
