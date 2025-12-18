import React, { useId, useState } from "react";
import { HTTP_METHODS } from "../constants/http";
import type { HttpMethod, ResponseData } from "../types/api";
import RequestTimeout from "./RequestTimeout";
import ErrorMessage from "./ui-elements/ErrorMessage";
import useApiPlaygroundRequest from "../hooks/useApiPlaygroundRequest";

interface RequestComposerFormProps {
  api: ReturnType<typeof useApiPlaygroundRequest>;
  setResponseData: (data: ResponseData | null) => void;
}

const RequestComposerForm: React.FC<RequestComposerFormProps> = ({ api, setResponseData }) => {
  // form states
  const [requestUrl, setRequestUrl] = useState<string>("");
  const [httpMethod, setHttpMethod] = useState<HttpMethod>("GET");
  const [requestBody, setRequestBody] = useState<string>("");
  const [requestTimeout, setRequestTimeout] = useState<string>("");

  // error states
  const [urlError, setUrlError] = useState<string>("");
  const [bodyError, setBodyError] = useState<string>("");
  const [timeoutError, setTimeoutError] = useState<string>("");

  const { cancelRequest, reset, stage, secondsLeft, runRequest } = api;

  const hasRequestBody = httpMethod === "POST" || httpMethod === "PUT";
  const isRequestInProgress = stage === "SENDING" || stage === "WAITING";
  const isSubmitButtonDisabled =
    (hasRequestBody && !requestBody) ||
    !requestUrl ||
    !!urlError ||
    !!timeoutError ||
    !!bodyError ||
    isRequestInProgress;

  // ids for accessibility
  const bodyId = useId();
  const methodId = useId();
  const urlId = useId();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const urlError = validateRequestUrl(requestUrl);
    setUrlError(urlError);

    if (urlError) return;

    const parsedRequestBody = hasRequestBody
      ? JSON.stringify(parseRequestBody(requestBody))
      : undefined;

    if (hasRequestBody && bodyError) return;

    runRequest({
      url: requestUrl,
      method: httpMethod,
      body: parsedRequestBody,
      timeoutSeconds: Number(requestTimeout),
      onDisplayResponse: setResponseData,
    });
  };

  const validateRequestUrl = (raw: string): string => {
    const value = raw.trim();

    if (!value) return "Request URL is required.";

    try {
      const url = new URL(value);
      if (url.protocol !== "http:" && url.protocol !== "https:") {
        return "Only http:// and https:// are supported.";
      }
      return "";
    } catch {
      return "Please enter a valid URL (e.g. https://example.com).";
    }
  };

  const parseRequestBody = (body: string) => {
    if (!body.trim()) return undefined;

    try {
      return JSON.parse(body);
    } catch {
      setBodyError("Request body must be valid JSON.");
      throw new Error("Invalid JSON format");
    }
  };

  const handleOnBlur = () => {
    const urlError = validateRequestUrl(requestUrl);
    setUrlError(urlError);
  };

  const handleOnInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrlError("");
    setBodyError("");
    setRequestUrl(e.target.value);

    reset();
    setResponseData(null);
    setRequestTimeout("");
  };

  const handleOnMethodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const method = e.target.value as HttpMethod;
    setHttpMethod(method);

    if (!(method === "POST" || method === "PUT")) {
      setRequestBody("");
      setBodyError("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="lg:w-auto w-full max-w-3xl">
      <div className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
        <label htmlFor={methodId} className="sr-only">
          HTTP method
        </label>
        <select
          id={methodId}
          value={httpMethod}
          onChange={handleOnMethodChange}
          className="w-full md:w-40 px-3 py-3 border border-gray-300 md:rounded-l-lg md:rounded-r-none rounded-lg font-bold bg-indigo-200 text-slate-900"
        >
          {HTTP_METHODS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <label htmlFor={urlId} className="sr-only">
          Request URL
        </label>
        <input
          required
          id={urlId}
          type="url"
          value={requestUrl}
          placeholder="Please enter URL"
          className="w-full px-3 py-3 border border-gray-300 md:border-l-0 md:rounded-r-lg md:rounded-l-none rounded-lg"
          onChange={handleOnInputChange}
          onBlur={handleOnBlur}
          aria-invalid={!!urlError}
          aria-describedby={urlError ? "url-error" : undefined}
        />
      </div>
      <ErrorMessage message={urlError} />
      <div>
        <label className="block mb-1 font-medium lg:mt-4 mt-2" htmlFor={bodyId}>
          Body
        </label>
        <textarea
          id={bodyId}
          value={requestBody}
          disabled={!hasRequestBody}
          onChange={(e) => {
            setBodyError("");
            setRequestBody(e.target.value);
          }}
          className="w-full min-h-40 p-3 border border-gray-300 rounded-lg disabled:cursor-not-allowed disabled:border-gray-400"
          placeholder="Enter request body here for POST or PUT requests"
        />
      </div>
      <ErrorMessage message={bodyError} />
      <div className="lg:mt-6 mt-2">
        <RequestTimeout
          requestTimeout={requestTimeout}
          setRequestTimeout={setRequestTimeout}
          setTimeoutError={setTimeoutError}
        />
        <button
          type="submit"
          disabled={isSubmitButtonDisabled}
          className="mt-4 lg:mt-0 lg:ml-6 w-full sm:w-auto px-4 py-2 rounded-lg border border-transparent bg-indigo-600 text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit
        </button>
        {isRequestInProgress && (
          <button
            type="button"
            className="mt-4 lg:mt-0 lg:ml-6 w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-300 bg-indigo-100 text-slate-900"
            style={{ backgroundColor: "#D6D9FF", color: "#2A2C4A" }}
            onClick={() => cancelRequest("cancelled")}
          >
            Cancel
          </button>
        )}
        <ErrorMessage message={timeoutError} />
      </div>
      {!!secondsLeft && isRequestInProgress && <span>{`⏳ Timeout in: ${secondsLeft}s`}</span>}
    </form>
  );
};

export default RequestComposerForm;
