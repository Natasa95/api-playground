import React from "react";
import type { Stage } from "../types/api";
import PipelineIndicator from "./ui-elements/PipelineIndicator";

type Step = { id: Stage; label: string; description: string };

const STEPS: Step[] = [
  { id: "IDLE", label: "Idle", description: "No active request" },
  { id: "SENDING", label: "Sending", description: "Request is being sent" },
  { id: "WAITING", label: "Waiting", description: "Awaiting response" },
  { id: "SUCCESS", label: "Success", description: "Response received" },
  { id: "ERROR", label: "Error", description: "Failed or timed out" },
];

interface RequestPipelineProps {
  stage: Stage;
  cancelledMessage?: string | undefined;
}

const RequestPipeline: React.FC<RequestPipelineProps> = ({ stage, cancelledMessage }) => {
  const currentIdx = STEPS.findIndex((step) => step.id === stage);

  return (
    <div>
      <div className="flex flex-col gap-6 md:gap-3 md:flex-row items-start">
        {STEPS.map((step, idx) => {
          const isActive = step.id === stage;
          const isDone = idx < currentIdx && !(stage === "ERROR" && step.id === "SUCCESS");

          const isError = step.id === "ERROR";
          const isSuccess = step.id === "SUCCESS";
          const isTerminalStage =
            (stage === "SUCCESS" && step.id === "SUCCESS") ||
            (stage === "ERROR" && step.id === "ERROR");

          return (
            <div key={step.id} className="flex-1 min-w-40">
              <div className="flex items-center gap-2">
                <PipelineIndicator stage={step.id} isActive={isActive} isDone={isDone} />
                <div>
                  <div className={`text-sm font-medium ${isActive ? "opacity-100" : "opacity-70"}`}>
                    {step.label}
                  </div>
                  <div className="text-xs opacity-60 truncate">{step.description}</div>
                </div>
              </div>
              {idx < STEPS.length && (
                <div className="mt-3 h-1 rounded bg-black/10 overflow-hidden">
                  <div
                    className={[
                      "h-full transition-all duration-300",
                      isDone || isTerminalStage ? "w-full" : isActive ? "w-1/2" : "w-0",
                      isError && isActive
                        ? "bg-red-500"
                        : isSuccess && isActive
                          ? "bg-green-500"
                          : "bg-black/40",
                    ].join(" ")}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
      {!!cancelledMessage && (
        <div className="mt-6 md:text-m">
          <span>🚫</span>&nbsp;
          <span className="opacity-70">{cancelledMessage}</span>
        </div>
      )}
    </div>
  );
};

export default RequestPipeline;
