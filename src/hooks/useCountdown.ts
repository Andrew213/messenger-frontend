import { useCallback, useSyncExternalStore } from "react";

export function useCountdown(expiresAt = 0) {
  const subscribe = useCallback(
    (notify: () => void) => {
      let timer: number;
      const tick = () => {
        const remaining = expiresAt - Date.now();
        if (remaining > 0) {
          timer = setTimeout(tick, remaining % 1000 || 1000);
        }
        notify();
      };

      if (expiresAt) tick();
      return () => clearTimeout(timer);
    },
    [expiresAt],
  );

  return useSyncExternalStore(subscribe, () =>
    Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)),
  );
}
