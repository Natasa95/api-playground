import { useEffect, useRef, useState, useCallback } from "react";
import type { CancellationReason, HttpMethod, ResponseData, Stage } from "../types/api";
// import { mockFetch } from "../utils/mockFetch";

type RunRequestArgs = {
  url: string;
  method: HttpMethod;
  body?: string;
  timeoutSeconds: number;
  onDisplayResponse: (data: ResponseData | null) => void;
};

const useApiPlaygroundRequest = () => {
  const abortControllerRef = useRef<AbortController | null>(null);
  const timeoutTimerRef = useRef<number | null>(null);
  const intervalRef = useRef<number | null>(null);

  const [stage, setStage] = useState<Stage>("IDLE");
  const [message, setMessage] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);

  const startTimeout = (timeoutSeconds: number) => {
    const deadline = Date.now() + timeoutSeconds * 1000;
    setSecondsLeft(timeoutSeconds);

    const intervalId = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsLeft(remaining);
    }, 1000);

    const timeoutId = window.setTimeout(() => {
      cancelRequest("timeout");
    }, timeoutSeconds * 1000);

    return { intervalId, timeoutId };
  };

  const cleanupTimers = () => {
    if (timeoutTimerRef.current != null) {
      window.clearTimeout(timeoutTimerRef.current);
      timeoutTimerRef.current = null;
    }
    if (intervalRef.current != null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const cancelRequest = useCallback((reason: CancellationReason = "cancelled") => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    cleanupTimers();

    if (reason === "timeout") {
      setStage("ERROR");
      setMessage("Request is cancelled due to timeout.");
    } else {
      setStage("IDLE");
      setMessage("Request has been cancelled.");
    }
  }, []);

  const runRequest = async ({
    url,
    method,
    body,
    timeoutSeconds = 0,
    onDisplayResponse,
  }: RunRequestArgs) => {
    setMessage(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const { signal } = controller;

    if (!isNaN(timeoutSeconds) && timeoutSeconds > 0) {
      const timers: { intervalId?: number; timeoutId?: number } = startTimeout(timeoutSeconds) || {
        intervalId: 0,
        timeoutId: 0,
      };

      timeoutTimerRef.current = timers.timeoutId || null;
      intervalRef.current = timers.intervalId || null;
    }

    try {
      onDisplayResponse(null);
      const start = performance.now();

      setStage("SENDING");

      // Toggle between real network requests and a mocked API.
      // mockFetch simulates latency, errors and supports AbortSignal
      // so the request pipeline behaves the same as with fetch.
      const responsePromise = fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ?? undefined,
        signal,
      });

      //   const responsePromise = await mockFetch(url, {
      //     signal,
      //     delayMs: 3000,
      //     shouldFail: true,
      //   });

      setStage("WAITING");

      const response = await responsePromise;
      const end = performance.now();

      const contentType = response.headers.get("content-type") ?? "";
      const rawData = await response.text();

      let formattedData = rawData;

      if (contentType.includes("application/json") && rawData) {
        try {
          const json = JSON.parse(rawData);
          formattedData = JSON.stringify(json, null, 2);
        } catch {
          formattedData = rawData;
        }
      }

      onDisplayResponse({
        data: formattedData,
        status: response.status,
        statusText: response.statusText,
        reponseTime: end - start,
      });

      if (!response.ok) {
        setStage("ERROR");
        setMessage(`Request failed: ${response.status} ${response.statusText}`);
        return;
      }

      setStage("SUCCESS");
    } catch (error: unknown) {
      if (error instanceof Error === false || error.name === "AbortError") return;

      setStage("ERROR");
      setMessage("Request has failed with error: " + error.message);
    } finally {
      cleanupTimers();
      abortControllerRef.current = null;
      setSecondsLeft(null);
    }
  };

  const reset = () => {
    setStage("IDLE");
    setMessage(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") cancelRequest("cancelled");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cancelRequest]);

  return {
    stage,
    message,
    secondsLeft,
    reset,
    setStage,
    runRequest,
    cancelRequest,
  };
};

export default useApiPlaygroundRequest;
