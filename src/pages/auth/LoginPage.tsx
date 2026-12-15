import { lazy, Suspense } from "react";

const PhoneForm = lazy(() => import("@/features/auth/ui/PhoneForm"));

export default function LoginPage() {
  return (
    <>
      <h1 className="type-h3 max-w-[18.4375rem]">
        Enter your phone number for this device
      </h1>
      <Suspense
        fallback={
          <p role="status" className="sr-only">
            Loading…
          </p>
        }
      >
        <PhoneForm />
      </Suspense>
    </>
  );
}
