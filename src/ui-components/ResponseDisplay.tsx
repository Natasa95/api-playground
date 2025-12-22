import React from "react";
import type { BlobType, ResponseData } from "@app-types/api";
import { STATUS_LABELS } from "@constants/http";

interface ResponseDisplayProps {
  responseData: ResponseData | null;
}

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ responseData }) => {
  if (!responseData) return null;

  const statusText: string = responseData.statusText || STATUS_LABELS[responseData.status] || "";

  const renderResponseData = (data: string | BlobType) => {
    if (typeof data === "string") {
      return (
        <div className="bg-black/20 border border-gray-300 rounded-lg p-2 w-xs md:w-2xl overflow-scroll max-h-86 md:max-h-96">
          <pre className="text-xs">{data}</pre>
        </div>
      );
    } else {
      if (data.mime.startsWith("image/")) {
        return <img src={data.url} alt="API response" />;
      }

      if (data.mime === "application/pdf") {
        return <embed src={data.url} type="application/pdf" width="100%" height="500" />;
      }

      return (
        <a href={data.url} target="_blank" rel="noreferrer">
          Download file
        </a>
      );
    }
  };

  return (
    <div>
      <h2 className="mb-4 lg:text-lg text-2xl font-medium">🔬 Response Data</h2>
      <p className="text-indigo-300">
        👉 Http status:&nbsp;
        <span className="font-medium">{`${responseData.status} ${statusText}`}</span>
      </p>
      <p className="mt-2 mb-4 text-indigo-300">
        👉 Completed in:&nbsp;
        <span className="font-medium">{`${Math.round(responseData.responseTime)}ms`}</span>
      </p>
      <h3 className="mb-2 lg:text-m text-lg font-medium">Response body</h3>
      {responseData.data ? (
        renderResponseData(responseData.data)
      ) : (
        <i className="text-gray-300">No response data.</i>
      )}
    </div>
  );
};

export default ResponseDisplay;
