import React, { useState } from "react";
import RequestComposerForm from "../components/RequestComposerForm";
import RequestPipeline from "../components/RequestPipeline";
import useApiPlaygroundRequest from "../hooks/useApiPlaygroundRequest";
import ResponseDisplay from "../components/ui-elements/ResponseDisplay";
import type { ResponseData } from "../types/api";

const ApiPlayground: React.FC = () => {
  const [responseData, setResponseData] = useState<ResponseData | null>(null);
  const api = useApiPlaygroundRequest();

  return (
    <div className="flex flex-col items-center lg:gap-12 gap-8 lg:p-24 px-6 py-12">
      <h1 className="lg:text-5xl text-4xl">API Playground</h1>
      <RequestComposerForm api={api} setResponseData={setResponseData} />
      <RequestPipeline stage={api.stage} cancelledMessage={api.message ?? undefined} />
      <ResponseDisplay responseData={responseData} />
    </div>
  );
};

export default ApiPlayground;
