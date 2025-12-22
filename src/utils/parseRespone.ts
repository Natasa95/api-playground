import type { ParsedResponse } from "@app-types/api";

/**
 * Parses an HTTP Response into a normalized, UI-friendly format.
 *
 * @param response - Fetch API `Response` object to be parsed
 * @returns A `ParsedResponse` describing the parsed response body and its type
 */
export const parseResponse = async (response: Response): Promise<ParsedResponse> => {
  const contentType = response.headers.get("content-type") ?? "";

  if (response.status === 204 || response.status === 205) {
    return { data: "", contentType: "text" };
  }

  if (contentType.includes("application/json")) {
    const data = await response.text();
    let parsedData = data;
    try {
      const transformedObject = JSON.parse(data);
      parsedData = JSON.stringify(transformedObject, null, 2);
    } catch {
      parsedData = data;
    }
    return { data: parsedData, contentType: "json" };
  }

  if (contentType.startsWith("text/")) {
    const data = await response.text();
    return { data, contentType: "text" };
  }

  const blob = await response.blob();

  return {
    data: {
      url: URL.createObjectURL(blob),
      mime: blob.type || contentType || "application/octet-stream",
    },
    contentType: "blob",
  };
};
