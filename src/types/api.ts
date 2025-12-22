import type { HTTP_METHODS, PIPELINE_STAGES } from "@constants/http";

// Types
export type HttpMethod = (typeof HTTP_METHODS)[number];
export type Stage = (typeof PIPELINE_STAGES)[number];
export type CancellationReason = "timeout" | "cancelled";
export type ParsedResponse =
  | { contentType: "json"; data: string }
  | { contentType: "text"; data: string }
  | { contentType: "blob"; data: BlobType };
export type BlobType = { url: string; mime: string };

// Interfaces
export interface RunRequestArgs {
  url: string;
  method: HttpMethod;
  body?: string;
  timeoutSeconds: number;
}

export interface ResponseData {
  data: string | BlobType;
  status: number;
  statusText: string;
  responseTime: number;
  contentType?: "json" | "text" | "blob";
}
