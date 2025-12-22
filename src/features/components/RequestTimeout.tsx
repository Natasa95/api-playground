import React, { useId, useMemo } from "react";
import { MAX_NUMBER_INPUT, MIN_NUMBER_INPUT } from "@constants/config";
import type { FormErrors } from "@app-types/forms";

interface RequestTimeoutProps {
  requestTimeout: string;
  setRequestTimeout: (timeout: string) => void;
  setTimeoutError: React.Dispatch<React.SetStateAction<FormErrors>>;
}

const RequestTimeout: React.FC<RequestTimeoutProps> = ({
  requestTimeout,
  setRequestTimeout,
  setTimeoutError,
}) => {
  const timeoutId = useId();

  const validation = useMemo(() => {
    if (!requestTimeout) return { ok: true, message: "" };

    if (!/^\d+$/.test(requestTimeout))
      return { ok: false, message: "Please use positive integers only." };

    const numericValue = Number(requestTimeout);

    if (!Number.isFinite(numericValue)) return { ok: false, message: "Invalid number." };
    if (numericValue < MIN_NUMBER_INPUT)
      return { ok: false, message: `Minimum timeout is ${MIN_NUMBER_INPUT}s.` };
    if (numericValue > MAX_NUMBER_INPUT)
      return { ok: false, message: `Maximum timeout is ${MAX_NUMBER_INPUT}s.` };

    return { ok: true, message: "" };
  }, [requestTimeout]);

  return (
    <>
      <label htmlFor={timeoutId} className="self-start block mb-2 font-medium">
        Timeout in seconds
      </label>
      <input
        id={timeoutId}
        step={1}
        type="number"
        inputMode="numeric"
        value={requestTimeout}
        min={MIN_NUMBER_INPUT}
        max={MAX_NUMBER_INPUT}
        className="p-2 border border-gray-300 rounded-lg min-w-40"
        onChange={(e) => {
          setTimeoutError((prev) => ({ ...prev, timeout: "" }));
          setRequestTimeout(e.target.value);
        }}
        onBlur={() => {
          if (!validation.ok) {
            setTimeoutError((prev) => ({ ...prev, timeout: validation.message }));
          }
        }}
      />
    </>
  );
};

export default RequestTimeout;
