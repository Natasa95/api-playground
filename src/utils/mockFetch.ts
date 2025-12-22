/**
 * Simulates an API request with optional delay, failure and cancellation support.
 *
 * Useful for testing request lifecycle states (loading, success, error, abort)
 * without making real network calls.
 *
 * @param url - The request URL to mock
 * @param options - Optional configuration for the mock request
 * @param options.signal - AbortSignal used to cancel the request
 * @param options.delayMs - Artificial delay in milliseconds before resolving (default: 2000)
 * @param options.shouldFail - Whether the request should simulate a server error (default: false)
 *
 * @returns A Promise that resolves with a mock Response object or rejects with an AbortError
 */
export const mockFetch = (
  url: string,
  options?: {
    signal?: AbortSignal;
    delayMs?: number;
    shouldFail?: boolean;
  }
): Promise<Response> => {
  const { signal, delayMs = 2000, shouldFail = false } = options || {};

  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      if (shouldFail) {
        resolve(
          new Response(JSON.stringify({ error: "Server error" }), {
            status: 500,
            statusText: "Internal Server Error",
            headers: { "Content-Type": "application/json" },
          })
        );
      } else {
        resolve(
          new Response(JSON.stringify({ message: "Hello from mock API", url }), {
            status: 200,
            statusText: "OK",
            headers: { "Content-Type": "application/json" },
          })
        );
      }
    }, delayMs);

    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
};
