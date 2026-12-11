import { Link } from "react-router";
import { authRouters } from "../../../routes";

export default function WelcomeActions() {
  return (
    <div className="mx-auto mt-auto w-full max-w-60 pt-8">
      <p className="text-subtitle-1 text-content-secondary">
        By tapping “Continue”
        <br />
        You agree to our Terms &amp; Policies
      </p>
      <Link
        to={`/${authRouters.login}`}
        className="type-subtitle-2 mt-4 flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 text-white hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        Continue
      </Link>
    </div>
  );
}
