import type { HTTP_METHODS, PIPELINE_STAGES } from "../constants/http";

export type HttpMethod = (typeof HTTP_METHODS)[number];
export type Stage = (typeof PIPELINE_STAGES)[number];
export type CancellationReason = "timeout" | "cancelled";

export interface ResponseData {
    data: string;
    status: number;
    statusText: string;
    reponseTime: number;
}