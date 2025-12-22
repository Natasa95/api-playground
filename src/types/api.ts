import type { HTTP_METHODS, PIPELINE_STAGES } from "@constants/http";

export type HttpMethod = (typeof HTTP_METHODS)[number];
export type Stage = (typeof PIPELINE_STAGES)[number];
export type CancellationReason = "timeout" | "cancelled";

export interface RunRequestArgs {
  url: string;
  method: HttpMethod;
  body?: string;
  timeoutSeconds: number;
}

export interface ResponseData {
  data: string;
  status: number;
  statusText: string;
  responseTime: number;
}