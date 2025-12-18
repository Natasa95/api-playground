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
