import { Outlet } from "react-router";
import AuthHeader from "../features/auth/ui/AuthHeader";

export default function AuthLayout() {
  return (
    <div data-theme="light" className="min-h-dvh bg-canvas text-content">
      <div className="mx-auto w-full max-w-md">
        <AuthHeader />
        <main
          lang="en"
          className="px-6 pt-[min(8.5svh,4.3125rem)] pb-10 min-[375px]:px-10"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
