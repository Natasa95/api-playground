export const HTTP_METHODS = ["GET", "POST", "PUT", "DELETE"] as const;
export const PIPELINE_STAGES = ["IDLE", "SENDING", "WAITING", "SUCCESS", "ERROR"] as const;
export const STATUS_LABELS: Record<number, string> = {
  200: "OK",
  201: "Created",
  204: "No Content",
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  500: "Internal Server Error",
};
