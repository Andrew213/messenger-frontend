import WelcomeActions from "../../features/auth/ui/WelcomeActions";
import WelcomeIntro from "../../features/auth/ui/WelcomeIntro";

export default function WelcomeScreen() {
  return (
    <main
      data-theme="light"
      lang="en"
      className="flex min-h-dvh flex-col items-center overflow-clip bg-canvas pt-[max(3rem,calc(50dvh_-_187px))] pb-[max(2.5rem,calc(env(safe-area-inset-bottom,0px)_+_1rem))] text-center text-content"
    >
      <WelcomeIntro />
      <WelcomeActions />
      <footer className="type-description-2 mt-16 text-line">
        © 2021 • Monster Inc
      </footer>
    </main>
  );
}
