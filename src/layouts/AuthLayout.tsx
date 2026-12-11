import { Outlet } from "react-router";
import AuthHeader from "../features/auth/ui/AuthHeader";

export default function AuthLayout() {
  return (
    <div data-theme="light" className="min-h-dvh bg-canvas text-content">
      <div className="mx-auto w-full max-w-md">
        <AuthHeader />
        <Outlet />
      </div>
    </div>
  );
}
