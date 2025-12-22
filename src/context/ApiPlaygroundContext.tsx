import React from "react";
import type { CancellationReason, ResponseData, RunRequestArgs, Stage } from "@app-types/api";

type ApiPlaygroundContextValue = {
  stage: Stage;
  message: string | null;
  secondsLeft: number | null;
  reset: () => void;
  runRequest: (args: RunRequestArgs) => Promise<ResponseData>;
  cancelRequest: (reason?: CancellationReason) => void;
};

export const ApiPlaygroundContext = React.createContext<ApiPlaygroundContextValue | null>(null);
