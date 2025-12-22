import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ApiPlaygroundContext } from "@context/ApiPlaygroundContext";
import type { CancellationReason, ResponseData, RunRequestArgs, Stage } from "@app-types/api";
import { useCountdownTimeout } from "@hooks/useCountdownTimeout";
// import { mockFetch } from "@utils/mockFetch";

type ApiPlaygroundContextProviderProps = {
  children: ReactNode;
};

const ApiPlaygroundContextProvider = ({ children }: ApiPlaygroundContextProviderProps) => {
  const abortControllerRef = useRef<AbortController | null>(null);

  const [stage, setStage] = useState<Stage>("IDLE");
  const [message, setMessage] = useState<string | null>(null);

  const { secondsLeft, startTimeout, clearTimeout } = useCountdownTimeout({
    onTimeout: () => cancelRequest("timeout"),
  });

  // Function to cancel the ongoing request
  const cancelRequest = useCallback(
    (reason: CancellationReason = "cancelled") => {
      abortControllerRef.current?.abort();
      abortControllerRef.current = null;

      clearTimeout();

      if (reason === "timeout") {
        setStage("ERROR");
        setMessage("Request is cancelled due to timeout.");
      } else {
        setStage("IDLE");
        setMessage("Request has been cancelled.");
      }
    },
    [clearTimeout]
  );

  // Function to run the API request
  const runRequest = async ({
    url,
    method,
    body,
    timeoutSeconds = 0,
  }: RunRequestArgs): Promise<ResponseData> => {
    setMessage(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const { signal } = controller;

    if (!isNaN(timeoutSeconds) && timeoutSeconds > 0) {
      startTimeout(timeoutSeconds);
    }

    try {
      const start = performance.now();

      setStage("SENDING");

      // toggle between real network requests and a mocked API
      const responsePromise = fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body ?? undefined,
        signal,
      });

      // const responsePromise = await mockFetch(url, {
      //   signal,
      //   delayMs: 3000,
      //   shouldFail: false,
      // });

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

      if (!response.ok) {
        setStage("ERROR");
        setMessage(`Request failed: ${response.status} ${response.statusText}`);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      setStage("SUCCESS");

      const responseData: ResponseData = {
        data: formattedData,
        status: response.status,
        statusText: response.statusText,
        responseTime: end - start,
      };

      return responseData;
    } catch (error: unknown) {
      const isInstanceOfError = error instanceof Error;

      if (isInstanceOfError && error.name === "AbortError") throw error;

      setStage("ERROR");
      setMessage(
        `Request has failed with error:  ${isInstanceOfError ? error.message : "Unknown error"}`
      );

      throw isInstanceOfError ? error : new Error("Unknown error");
    } finally {
      clearTimeout();
      abortControllerRef.current = null;
    }
  };

  const reset = () => {
    setStage("IDLE");
    setMessage(null);
  };

  // Handle Escape key to cancel request
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") cancelRequest("cancelled");
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cancelRequest]);

  const value = {
    stage,
    message,
    secondsLeft,
    reset,
    runRequest,
    cancelRequest,
  };

  return <ApiPlaygroundContext.Provider value={value}>{children}</ApiPlaygroundContext.Provider>;
};

export default ApiPlaygroundContextProvider;
