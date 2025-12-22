import React, { useState } from "react";
import { RequestComposerForm, RequestPipeline } from "@components";
import { ResponseDisplay } from "@ui-components";
import type { ResponseData } from "@app-types/api";

const ApiPlayground: React.FC = () => {
  const [responseData, setResponseData] = useState<ResponseData | null>(null);

  return (
    <div className="flex flex-col items-center px-6 py-12 gap-8 lg:gap-12 lg:p-24">
      <h1 className="lg:text-5xl text-4xl">API Playground</h1>
      <RequestComposerForm setResponseData={setResponseData} />
      <RequestPipeline />
      <ResponseDisplay responseData={responseData} />
    </div>
  );
};

export default ApiPlayground;
