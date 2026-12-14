import { lazy, Suspense } from "react";

const PhoneForm = lazy(() => import("@/features/auth/ui/PhoneForm"));

export default function LoginPage() {
  return (
    <main
      lang="en"
      className="px-6 pt-[min(8.5svh,4.3125rem)] pb-10 min-[375px]:px-10"
    >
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
    </main>
  );
}
