import { Route, Routes } from "react-router";
import AuthLayout from "./layouts/AuthLayout";
import LoginPage from "./pages/auth/LoginPage";
import WelcomeScreen from "./pages/auth/WelcomeScreen";
import { authRouters } from "./routes";

function App() {
  return (
    <Routes>
      <Route index element={<WelcomeScreen />} />
      <Route element={<AuthLayout />}>
        <Route path={authRouters.login} element={<LoginPage />} />
      </Route>
    </Routes>
  );
}

export default App;
