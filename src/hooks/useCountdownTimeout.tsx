import { useCallback, useRef, useState, useEffect } from "react";

type UseCountdownTimeoutArgs = {
  onTimeout: () => void;
};

export const useCountdownTimeout = ({ onTimeout }: UseCountdownTimeoutArgs) => {
  const timeoutIdRef = useRef<number | null>(null);
  const intervalIdRef = useRef<number | null>(null);

  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  const clearTimeout = useCallback(() => {
    if (timeoutIdRef.current != null) {
      window.clearTimeout(timeoutIdRef.current);
      timeoutIdRef.current = null;
    }
    if (intervalIdRef.current != null) {
      window.clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
    setSecondsLeft(null);
  }, []);

  const startTimeout = useCallback(
    (timeoutSeconds: number) => {
      clearTimeout();

      if (!Number.isFinite(timeoutSeconds) || timeoutSeconds <= 0) return;

      const deadline = Date.now() + timeoutSeconds * 1000;
      setSecondsLeft(timeoutSeconds);

      intervalIdRef.current = window.setInterval(() => {
        const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        setSecondsLeft(remaining);
      }, 1000);

      timeoutIdRef.current = window.setTimeout(() => {
        onTimeout();
      }, timeoutSeconds * 1000);
    },
    [onTimeout, clearTimeout]
  );

  useEffect(() => clearTimeout, [clearTimeout]);

  return { secondsLeft, startTimeout, clearTimeout };
};