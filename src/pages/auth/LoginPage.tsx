import { lazy, Suspense } from "react";

const PhoneForm = lazy(() => import("@/features/auth/ui/PhoneForm"));

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <p role="status" className="sr-only">
          Loading…
        </p>
      }
    >
      <PhoneForm />
    </Suspense>
  );
}
