import { useRef } from "react";
import { gsap, motion, useGSAP } from "@/lib/gsap";

/** Place inside the relative, grouped wrapper of a single input. */
export default function FocusLine() {
  const line = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = line.current;
      const field = element?.parentElement;
      if (!element || !field) return;

      const media = gsap.matchMedia();
      media.add(motion.media.noPreference, () => {
        const tween = gsap.fromTo(
          element,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: motion.duration.normal,
            ease: motion.ease.move,
            paused: true,
          },
        );
        if (field.matches(":focus-within")) tween.progress(1);

        const expand = () => tween.timeScale(1).play();
        const collapse = () =>
          tween
            .timeScale(motion.duration.normal / motion.duration.fast)
            .reverse();
        field.addEventListener("focusin", expand);
        field.addEventListener("focusout", collapse);
        return () => {
          field.removeEventListener("focusin", expand);
          field.removeEventListener("focusout", collapse);
        };
      });
      return () => media.revert();
    },
    { scope: line },
  );

  return (
    <span
      ref={line}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-px rounded-full bg-primary motion-reduce:opacity-0 motion-reduce:group-focus-within:opacity-100"
    />
  );
}
