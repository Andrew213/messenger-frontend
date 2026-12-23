import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import parsePhoneNumber, {
  parseIncompletePhoneNumber,
} from "libphonenumber-js";
import { useEntranceAnimation } from "@/hooks/useEntranceAnimation";

type VerificationCall = {
  from: string;
  to: string;
  expiresAt: number;
};

function CallIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current">
      <path d="M6.3 2.5c.9-.3 1.8.1 2.2 1L10 7.1c.3.8.1 1.6-.5 2.1l-1.6 1.4a15 15 0 0 0 5.5 5.5l1.4-1.6c.5-.6 1.3-.8 2.1-.5l3.6 1.5c.9.4 1.3 1.3 1 2.2l-.6 2.1c-.3 1-1.3 1.7-2.4 1.7-8.6-.6-15.4-7.4-16-16 0-1.1.7-2.1 1.7-2.4z" />
    </svg>
  );
}

function CopyNumber({ number }: { number: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(""), 2200);
    return () => clearTimeout(timeout);
  }, [message]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(number);
      setMessage("Copied");
    } catch {
      setMessage("Select the number to copy it");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy phone number"
      className="relative grid size-11 shrink-0 place-items-center rounded-full text-primary transition-colors hover:bg-primary/10 active:bg-primary/20"
    >
      <svg
        aria-hidden="true"
        width="21"
        height="21"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {message === "Copied" ? (
          <path d="m5 12 4 4L19 6" />
        ) : (
          <>
            <rect x="8" y="8" width="13" height="13" rx="3" />
            <path d="M15.5 5V4.5A2.5 2.5 0 0 0 13 2H5a3 3 0 0 0-3 3v8a2.5 2.5 0 0 0 2.5 2.5H5" />
          </>
        )}
      </svg>
      <span
        role="status"
        className="type-subtitle-1 absolute right-0 bottom-full w-max rounded-card bg-content px-3 py-1.5 text-white empty:hidden"
      >
        {message}
      </span>
    </button>
  );
}

type CallInstructionsProps = {
  call: VerificationCall;
  seconds: number;
};

export default function CallInstructions({
  call,
  seconds,
}: CallInstructionsProps) {
  const section = useEntranceAnimation<HTMLElement>();
  const navigate = useNavigate();
  const digits = parseIncompletePhoneNumber(call.to);
  const phone = parsePhoneNumber(digits, "RU");
  const number = phone?.number ?? digits;
  const formatted = phone?.formatInternational() ?? digits;

  useEffect(() => {
    section.current?.focus();
  }, [section]);

  return (
    <section
      ref={section}
      tabIndex={-1}
      aria-labelledby="call-title"
      className="text-center outline-none [@media(max-height:680px)]:-mt-6"
    >
      <div
        aria-hidden="true"
        className="relative mx-auto grid h-32 w-48 place-items-center [@media(max-height:680px)]:h-20"
      >
        <svg
          className="absolute inset-0 size-full text-primary"
          viewBox="0 0 192 128"
          fill="currentColor"
        >
          <circle cx="96" cy="64" r="63" opacity=".055" />
          <circle cx="96" cy="64" r="50" opacity=".1" />
          <path d="M28 25q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7M162 76q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6" />
          <circle cx="152" cy="17" r="3" opacity=".5" />
          <circle cx="40" cy="106" r="2.5" opacity=".4" />
        </svg>
        <div className="bg-gradient-blue relative grid size-19 place-items-center rounded-full text-white shadow-[0_8px_18px_#2298ff38] [&>svg]:size-9 [@media(max-height:680px)]:scale-70">
          <CallIcon />
          <svg
            className="absolute"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M14 3a8 8 0 0 1 7 7M14 7a4 4 0 0 1 3 3" />
          </svg>
        </div>
      </div>

      <h1
        id="call-title"
        className="type-h3 mt-5 [@media(max-height:680px)]:mt-2"
      >
        {seconds ? "Call to verify" : "Verification expired"}
      </h1>
      {seconds ? (
        <>
          <p className="type-body-2 mt-1 text-content-secondary">
            Call the number below from
            <br />
            <bdi className="font-medium text-content">{call.from}</bdi>
          </p>
          <div className="mt-6 flex min-h-18 items-center justify-center gap-1 rounded-2xl bg-primary/7 px-2 [@media(max-height:680px)]:mt-4">
            <a
              href={`tel:${number}`}
              dir="ltr"
              className="text-[clamp(1.25rem,6.6vw,1.625rem)] leading-tight font-bold tracking-tight tabular-nums select-all hover:text-primary"
            >
              {formatted}
            </a>
            <CopyNumber number={number} />
          </div>
          <p className="text-subtitle-2 mt-3 text-balance text-content-secondary">
            The call is free and will end immediately.
          </p>
          <a
            href={`tel:${number}`}
            className="type-subtitle-3 mt-7 flex min-h-13 items-center justify-center gap-2 rounded-full bg-primary text-white shadow-[0_6px_16px_#2298ff30] hover:bg-primary/90 motion-safe:transition motion-safe:active:scale-[.98] [@media(max-height:680px)]:mt-4"
          >
            <CallIcon />
            Call now
          </a>
          <p
            role="timer"
            className="text-subtitle-2 mt-4 text-content-secondary"
          >
            Time left{" "}
            <span className="font-medium tabular-nums text-content">
              {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
            </span>
          </p>
        </>
      ) : (
        <>
          <p role="status" className="text-body-2 mt-1 text-content-secondary">
            Go back and request a new number to call.
          </p>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="type-subtitle-3 mt-6 min-h-12 w-full rounded-full bg-primary text-white"
          >
            Back to sign in
          </button>
        </>
      )}
    </section>
  );
}
