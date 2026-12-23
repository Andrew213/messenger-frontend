import { OTPField } from "@base-ui/react/otp-field";
import { useEffect, useRef, useState } from "react";
import { AppError } from "@/shared/api/axios";
import { usePostCall } from "../api/otp/postCall/postCall.mutation";
import type { OTPState } from "../api/otp/postCall/postCall.contract";
import { usePostCode } from "@/features/auth/api/otp/posCode/postCode.mutation";
import { OTP_LENGTH } from "@/features/auth/api/otp/posCode/postCode.contract";

function verificationError(error: Error | null) {
  if (!error) return null;
  switch (error instanceof AppError && error.code) {
    case "AUTH_OTP_INVALID":
    case "AUTH_OTP_INCORRECT":
      return "Incorrect code. Please try again.";
    case "AUTH_OTP_EXPIRED":
    case "AUTH_OTP_EXECUTED":
    case "AUTH_OTP_NO_PHONE":
      return "This code is no longer valid. Request another call.";
    case "AUTH_OTP_MAX_ATTEMPTS":
    case "AUTH_OTP_BLOCK_UNTIL":
      return "Too many attempts. Wait before requesting another call.";
    default:
      return "Couldn’t verify the code. Please try again.";
  }
}

export default function OTPForm({ call }: { call: OTPState }) {
  const firstDigit = useRef<HTMLInputElement>(null);
  const [code, setCode] = useState("");
  const [now, setNow] = useState(Date.now);
  const verify = usePostCode();
  const resend = usePostCall();
  const busy = verify.isPending || resend.isPending;
  const expiresAt = Date.parse(call.expiresAt);
  const resendAt = Date.parse(call.resendAvailableAt);
  const expired = now >= expiresAt;
  const seconds = Math.max(0, Math.ceil((resendAt - now) / 1000));
  const countdown = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

  useEffect(() => {
    const end = Math.max(expiresAt, resendAt);
    if (Date.now() >= end) return;
    const timer = window.setInterval(() => {
      const time = Date.now();
      setNow(time);
      if (time >= end) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAt, resendAt]);

  function submitCode(value: string) {
    if (busy || expired) return;
    verify.mutate(
      { phoneNumber: call.phoneNumber, code: value },
      {
        onError() {
          setCode("");
          firstDigit.current?.focus();
        },
      },
    );
  }

  function requestCall() {
    // if (busy || seconds > 0) return;
    // resend.mutate(call.phoneNumber, {
    //   onSuccess({ data }) {
    //     // navigate(`/${authRouters.otp}`, {
    //     //   replace: true,
    //     //   state: {
    //     //     ...call,
    //     //     expiresAt: data.expiresAt,
    //     //     resendAvailableAt: data.resendAvailableAt,
    //     //   },
    //     // });
    //   },
    // });
  }

  const error = resend.error
    ? resend.error instanceof AppError && resend.error.status === 429
      ? "Please wait before requesting another call."
      : "Couldn’t place the call. Please try again."
    : expired
      ? "Code expired. Request another call."
      : verificationError(verify.error);

  return (
    <div className="mt-6">
      <label htmlFor="verification-code" className="sr-only">
        4-digit verification code
      </label>
      <OTPField.Root
        id="verification-code"
        length={OTP_LENGTH}
        validationType="numeric"
        autoComplete="one-time-code"
        value={code}
        readOnly={busy || expired}
        onValueChange={(value) => {
          if (verify.error) verify.reset();
          setCode(value);
        }}
        onValueComplete={submitCode}
        className="flex gap-1"
      >
        {Array.from({ length: OTP_LENGTH }, (_, index) => (
          <OTPField.Input
            key={index}
            autoFocus={index === 0 && !expired}
            ref={index === 0 ? firstDigit : undefined}
            aria-describedby="otp-status"
            aria-invalid={Boolean(verify.error)}
            className="type-h4 h-12 w-10 rounded-field border-b border-transparent bg-surface text-center caret-primary outline-none transition-colors duration-200 focus:border-primary focus:bg-primary/10 data-filled:border-primary data-filled:bg-primary/10 aria-invalid:border-danger aria-invalid:bg-danger/10 motion-reduce:transition-none"
          />
        ))}
      </OTPField.Root>
      <p
        id="otp-status"
        role="status"
        className={`text-subtitle-2 mt-3 min-h-12 ${error ? "text-danger" : "text-content-secondary"}`}
      >
        {verify.isPending
          ? "Verifying…"
          : resend.isPending
            ? "Requesting a call…"
            : error}
      </p>
      <div className="text-subtitle-2 mt-[clamp(1rem,calc(25svh_-_7.3125rem),5.375rem)] flex flex-wrap items-center gap-x-1 text-content-secondary">
        Didn’t get a call?
        <button
          type="button"
          disabled={busy || seconds > 0}
          onClick={requestCall}
          className="type-subtitle-2 min-h-11 text-content tabular-nums enabled:hover:text-primary disabled:text-content-secondary"
        >
          {seconds ? `Call again in ${countdown}` : "Call again"}
        </button>
      </div>
    </div>
  );
}
