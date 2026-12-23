import { Navigate, useLocation } from "react-router";
import { otpStateSchema } from "@/features/auth/api/otp/postCall/postCall.contract";
import OTPForm from "@/features/auth/ui/OTPForm";
import { useEntranceAnimation } from "@/hooks/useEntranceAnimation";
import { authRouters } from "@/routes";

export default function OTPPage() {
  const { state } = useLocation();
  const call = otpStateSchema.safeParse(state);
  const section = useEntranceAnimation<HTMLElement>();

  if (!call.success) return <Navigate to={`/${authRouters.login}`} replace />;

  return (
    <section ref={section} aria-labelledby="otp-title">
      <h1 id="otp-title" className="type-h3">
        Enter verification code
      </h1>
      <p className="text-subtitle-2 text-content-secondary">
        Enter the 4-digit code from the call to{" "}
        <bdi className="inline-block">{call.data.formattedPhone}</bdi>.
      </p>
      <OTPForm key={call.data.resendAvailableAt} call={call.data} />
    </section>
  );
}
