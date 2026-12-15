import { Popover } from "@base-ui/react/popover";
import { Link, useMatch } from "react-router";
import { authRouters } from "@/routes";
import backIcon from "@/assets/auth/chevron-back.svg";
import "./AuthPopup.css";

export default function AuthHeader() {
  const isOTP = useMatch(`/${authRouters.otp}`);
  return (
    <header
      lang="en"
      className="flex h-22 items-end justify-between px-6 pb-px"
    >
      <Link
        to={isOTP ? `/${authRouters.login}` : "/"}
        replace={Boolean(isOTP)}
        aria-label="Back"
        className="-ml-2.5 grid size-11 place-items-center"
      >
        <img src={backIcon} width="24" height="24" alt="" />
      </Link>
      <Popover.Root>
        <Popover.Trigger className="text-subtitle-1 -mr-2.5 h-11 min-w-11 px-2.5 font-normal text-content-secondary hover:text-content">
          Help
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner align="end" className="z-10">
            <Popover.Popup
              lang="en"
              className="auth-popup text-subtitle-2 w-64 rounded-card bg-canvas p-4 text-content shadow-lg ring-1 ring-divider"
            >
              <Popover.Title className="type-subtitle-3">
                {isOTP ? "Verification code" : "Phone number"}
              </Popover.Title>
              <Popover.Description className="mt-1 text-content-secondary">
                {isOTP
                  ? "Enter the four digits from the incoming call. If the call doesn’t arrive, check your number or request another call when the timer ends."
                  : "Choose your country and enter your number without the country code. You can also paste a full number starting with +."}
              </Popover.Description>
              <Popover.Close className="type-subtitle-2 mt-2 min-h-11 w-full rounded-full bg-primary text-white">
                Got it
              </Popover.Close>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </header>
  );
}
