import React, { useId, Fragment, useMemo } from "react";
import { MAX_NUMBER_INPUT, MIN_NUMBER_INPUT } from "../config";

interface RequestTimeoutProps {
  requestTimeout: string;
  setRequestTimeout: (timeout: string) => void;
  setTimeoutError: (error: string) => void;
}

const RequestTimeout: React.FC<RequestTimeoutProps> = ({ requestTimeout, setRequestTimeout, setTimeoutError }) => {
  const timeoutId = useId();

  const validation = useMemo(() => {
    if (!requestTimeout) return { ok: true, msg: "" };

    if (!/^\d+$/.test(requestTimeout))
      return { ok: false, msg: "Please use positive integers only." };

    const numericValue = Number(requestTimeout);

    if (!Number.isFinite(numericValue))
      return { ok: false, msg: "Invalid number." };
    if (numericValue < MIN_NUMBER_INPUT)
      return { ok: false, msg: `Minimum timeout is ${MIN_NUMBER_INPUT}s.` };
    if (numericValue > MAX_NUMBER_INPUT)
      return { ok: false, msg: `Maximum timeout is ${MAX_NUMBER_INPUT}s.` };

    return { ok: true, msg: "" };
  }, [requestTimeout]);

  return (
    <Fragment>
      <label htmlFor={timeoutId} className="self-start block mb-2 font-medium">
        Timeout in seconds
      </label>
      <input
        id={timeoutId}
        type="number"
        value={requestTimeout}
        min={MIN_NUMBER_INPUT}
        max={MAX_NUMBER_INPUT}
        className="p-2 border border-gray-300 rounded-lg min-w-40"
        onChange={(e) => {
          setTimeoutError("");
          setRequestTimeout(e.target.value);
        }}
        onBlur={() => {
          if (!validation.ok) setTimeoutError(validation.msg);
        }}
      />
    </Fragment>
  );
};

export default RequestTimeout;
