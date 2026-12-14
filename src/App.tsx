import { Navigate, Route, Routes } from "react-router";
import AuthLayout from "./layouts/AuthLayout";
import LoginPage from "./pages/auth/LoginPage";
import WelcomeScreen from "./pages/auth/WelcomeScreen";
import { authRouters, mainRoutes } from "./routes";
import { useGetMe } from "@/features/auth/api/user/useGetMe";
import { SplashScreen } from "@/screens/SplashScreen";
import { useEffect, useState } from "react";
import ChatsPage from "@/pages/chats/ChatsPage";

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
            <Navigate to={mainRoutes.chats} replace />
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
              <Navigate to={mainRoutes.chats} replace />
            ) : (
              <LoginPage />
            )
          }
        />
      </Route>
      {isAuthenticated && (
        <Route path={mainRoutes.chats} element={<ChatsPage />} />
      )}
    </Routes>
  );
}

export default App;
