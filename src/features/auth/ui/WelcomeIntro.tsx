import welcomeLogo from "../../../assets/auth/welcome-logo.svg";
import WelcomePattern from "../../../assets/auth/welcome-pattern.svg?react";
import { useRingsWaveAnimation } from "../../../hooks/useRingsWaveAnimation";

export default function WelcomeIntro() {
  const scope = useRingsWaveAnimation();

  return (
    <header ref={scope} className="relative isolate w-full px-4">
      <WelcomePattern
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute -z-10 top-[26.27px] left-[calc(50%_-_0.28px)] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
      <img
        src={welcomeLogo}
        width="48"
        height="48"
        alt=""
        className="mx-auto"
      />
      <h1 className="type-h1 mt-[39px]">Hi there !</h1>
      <p className="text-subtitle-2 mt-2 text-content-secondary">
        Welcome to Chat App V2,
        <br />
        Free messaging, voice and video calls, and more!
      </p>
    </header>
  );
}
