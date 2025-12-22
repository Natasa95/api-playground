import React, { useId, useState } from "react";
import { RequestTimeout } from "@components";
import { Button, ErrorMessage } from "@ui-components";
import { useApiPlayground } from "@hooks/useApiPlayground";
import { validateRequestUrl } from "@utils/validateRequestUrl";
import { HTTP_METHODS } from "@constants/http";
import type { HttpMethod, ResponseData } from "@app-types/api";
import type { FormErrors } from "@app-types/forms";

interface RequestComposerFormProps {
  setResponseData: (data: ResponseData | null) => void;
}

const RequestComposerForm: React.FC<RequestComposerFormProps> = ({ setResponseData }) => {
  // Form states
  const [requestUrl, setRequestUrl] = useState<string>("");
  const [httpMethod, setHttpMethod] = useState<HttpMethod>("GET");
  const [requestBody, setRequestBody] = useState<string>("");
  const [requestTimeout, setRequestTimeout] = useState<string>("");

  // Error states
  const [errorMessage, setErrorMessage] = useState<FormErrors>({
    url: "",
    body: "",
    timeout: "",
  });

  const { cancelRequest, reset, stage, secondsLeft, runRequest } = useApiPlayground();

  const hasRequestBody = httpMethod === "POST" || httpMethod === "PUT";
  const isRequestInProgress = stage === "SENDING" || stage === "WAITING";
  const hasErrorMessage = Object.values(errorMessage).some((error) => error);

  const isSubmitButtonDisabled =
    (hasRequestBody && !requestBody) || hasErrorMessage || !requestUrl || isRequestInProgress;

  // Ids for accessibility
  const bodyId = useId();
  const methodId = useId();
  const urlId = useId();

  // Submit form handler
  const handleOnSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const urlError = validateRequestUrl(requestUrl);

    if (urlError) {
      setErrorMessage((prev) => ({ ...prev, url: urlError }));
      return;
    }

    let parsedRequestBody: string | undefined;

    if (hasRequestBody) {
      if (!requestBody.trim()) {
        setErrorMessage((prev) => ({
          ...prev,
          body: `Request body is required for ${httpMethod} method.`,
        }));
        return;
      }

      // validate request body format
      try {
        const transformedObject = JSON.parse(requestBody);
        parsedRequestBody = JSON.stringify(transformedObject);
      } catch (error) {
        console.error(error);
        setErrorMessage((prev) => ({ ...prev, body: "Request body must be valid JSON." }));
        return;
      }
    }

    setResponseData(null);

    try {
      const data = await runRequest({
        url: requestUrl,
        method: httpMethod,
        body: parsedRequestBody,
        timeoutSeconds: Number(requestTimeout),
      });
      setResponseData(data);
    } catch (error: unknown) {
      if (error instanceof Error && error.name === "AbortError") {
        console.error("Request was aborted", error);
        return;
      }
      console.error("An error occurred: ", error);
    }
  };

  // Blur handler for URL input
  const handleOnBlur = () => {
    const urlError = validateRequestUrl(requestUrl);
    setErrorMessage((prev) => ({ ...prev, url: urlError }));
  };

  // Change handler for URL input
  const handleOnInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRequestUrl(e.target.value);

    setErrorMessage((prev) => ({
      ...prev,
      url: "",
      body: "",
    }));

    reset();
    setResponseData(null);
  };

  // Change handler for HTTP method select
  const handleOnMethodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const method = e.target.value as HttpMethod;
    setHttpMethod(method);

    if (!["POST", "PUT"].includes(method)) {
      setRequestBody("");
      setErrorMessage((prev) => ({ ...prev, body: "" }));
    }
    
    setResponseData(null);
  };

  const formatTime = (totalSeconds: number): string => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
  
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <form onSubmit={handleOnSubmit} className="md:max-w-xl lg:max-w-2xl max-w-xs">
      <div className="flex flex-col gap-2 md:flex-row md:items-stretch md:gap-0">
        <label htmlFor={methodId} className="sr-only">
          HTTP method
        </label>
        <select
          id={methodId}
          value={httpMethod}
          onChange={handleOnMethodChange}
          className="w-full md:w-32 px-3 py-3 border border-gray-300 md:rounded-l-lg md:rounded-r-none rounded-lg font-bold bg-indigo-200 text-slate-900"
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
          aria-invalid={!!errorMessage.url}
          aria-describedby={errorMessage.url ? "url-error" : undefined}
        />
      </div>
      <ErrorMessage message={errorMessage.url} />
      <div>
        <label className="block mb-1 font-medium lg:mt-4 mt-2" htmlFor={bodyId}>
          Body
        </label>
        <textarea
          id={bodyId}
          value={requestBody}
          disabled={!hasRequestBody}
          onChange={(e) => {
            setErrorMessage((prev) => ({ ...prev, body: "" }));
            setRequestBody(e.target.value);
          }}
          className="w-full min-h-40 p-3 border border-gray-300 rounded-lg disabled:cursor-not-allowed disabled:border-gray-400"
          placeholder="Enter request body here for POST or PUT requests"
        />
      </div>
      <ErrorMessage message={errorMessage.body} />
      <div className="lg:mt-6 mt-2">
        <RequestTimeout
          requestTimeout={requestTimeout}
          setRequestTimeout={setRequestTimeout}
          setTimeoutError={setErrorMessage}
        />
        <Button
          variant="primary"
          type="submit"
          disabled={isSubmitButtonDisabled}
          className="mt-4 md:mt-0 md:ml-6 w-full sm:w-auto"
        >
          Submit
        </Button>
        {isRequestInProgress && (
          <Button
            variant="secondary"
            type="button"
            onClick={() => cancelRequest("cancelled")}
            className="mt-4 md:mt-0 md:ml-6 w-full sm:w-auto"
          >
            Cancel
          </Button>
        )}
        <ErrorMessage message={errorMessage.timeout} />
      </div>
      {!!secondsLeft && isRequestInProgress && <span>{`⏳ Timeout in: ${formatTime(secondsLeft)}`}</span>}
    </form>
  );
};

export default RequestComposerForm;
