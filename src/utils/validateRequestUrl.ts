/**
 * Validates an API request URL.
 *
 * @param raw - Raw user input from the URL field
 * @returns An error message if invalid, otherwise an empty string
 */
export const validateRequestUrl = (raw: string): string => {
  const value = raw.trim();

  if (!value) return "Request URL is required.";

  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return "Only http:// and https:// are supported.";
    }
    return "";
  } catch {
    return "Please enter a valid URL (e.g. https://example.com).";
  }
};
