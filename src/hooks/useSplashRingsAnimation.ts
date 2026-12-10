import { useRef } from "react";
import { gsap, motion, useGSAP } from "../lib/gsap";

export function useSplashRingsAnimation() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const svg = root.querySelector<SVGSVGElement>("svg");
      const rings = Array.from(
        root.querySelectorAll<SVGPathElement>("[data-splash-ring]"),
      );
      if (!svg || rings.length === 0) return;

      const { x, y, width, height } = svg.viewBox.baseVal;
      const media = gsap.matchMedia();

      media.add(motion.media.noPreference, () => {
        gsap.set(rings, {
          svgOrigin: `${x + width / 2} ${y + height / 2}`,
          smoothOrigin: true,
          opacity: 0,
        });

        rings.forEach((ring, index) => {
          gsap
            .timeline({
              delay: index * 0.09,
              repeat: -1,
              repeatDelay: 0.5,
            })
            .fromTo(
              ring,
              {
                scale: 0.9,
                opacity: 0,
              },
              {
                scale: 1,
                opacity: 1,
                duration: 0.85,
                ease: "sine.out",
              },
            )
            .to(ring, {
              scale: 1.14,
              opacity: 0,
              duration: 2.55,
              ease: "sine.inOut",
            });
        });
      });

      return () => media.revert();
    },
    { scope },
  );

  return scope;
}
