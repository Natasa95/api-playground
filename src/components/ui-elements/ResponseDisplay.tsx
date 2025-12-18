import React from "react";
import type { ResponseData } from "../../types/api";
import { STATUS_LABELS } from "../../constants/http";

interface ResponseDisplayProps {
  responseData: ResponseData | null;
}

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ responseData }) => {
  if (!responseData) return null;

  const statusText: string = responseData.statusText || STATUS_LABELS[responseData.status] || "";

  return (
    <div>
      <h2 className="mb-4 lg:text-lg text-2xl font-medium">🔬 Response Data</h2>
      <p className="text-indigo-300">
        👉 Http status:&nbsp;
        <span className="font-medium">{`${responseData.status} ${statusText}`}</span>
      </p>
      <p className="mt-2 mb-4 text-indigo-300">
        👉 Completed in:&nbsp;
        <span className="font-medium">{`${responseData.reponseTime.toFixed(2)}ms`}</span>
      </p>
      <h3 className="mb-2 lg:text-m text-lg font-medium">Response body</h3>
      {responseData.data ? (
        <div className="bg-black/20 border border-gray-300 rounded-lg p-2 w-xs md:w-2xl overflow-scroll max-h-86 md:max-h-96">
          <pre className="text-xs">{responseData.data}</pre>
        </div>
      ) : (
        <i className="text-gray-300">No response data.</i>
      )}
    </div>
  );
};

export default ResponseDisplay;
