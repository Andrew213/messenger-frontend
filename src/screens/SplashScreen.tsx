import logo from "../assets/splash/logo.svg";
import SplashPattern from "../assets/splash/pattern.svg?react";
import { useSplashRingsAnimation } from "../hooks/useSplashRingsAnimation";

export function SplashScreen() {
  const scope = useSplashRingsAnimation();

  return (
    <main
      ref={scope}
      className="relative isolate min-h-dvh overflow-clip bg-mint bg-[linear-gradient(to_bottom_left,var(--color-mint)_0.8988813497%,#4facfe_100%)] text-white"
      data-theme="light"
      aria-labelledby="splash-title"
    >
      <h1 id="splash-title" className="sr-only">
        Messenger
      </h1>

      <SplashPattern
        focusable="false"
        aria-hidden="true"
        className="pointer-events-none overflow-visible absolute -z-10 top-[calc(50%_-_16.727px)] left-[calc(50%_-_0.282px)] h-[min(95.879dvh,60.824rem)] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 md:top-1/2 md:left-1/2 md:h-[min(108dvh,68rem)]"
      />

      <div className="absolute top-[calc(50%_-_19px)] left-[calc(50%_+_0.5px)] -translate-x-1/2 -translate-y-1/2 md:top-1/2 md:left-1/2 md:scale-[1.3333333333]">
        <img
          src={logo}
          width="48"
          height="48"
          alt="Логотип мессенджера"
          fetchPriority="high"
          className="block"
        />
      </div>

      <footer className="type-description-2 absolute right-6 bottom-[max(2.5rem,calc(env(safe-area-inset-bottom,0px)_+_1rem))] left-6 text-center md:text-xs">
        <p>© 2021 • Monster Inc</p>
      </footer>
    </main>
  );
}
