// Single place that knows where the backend lives.
//
// In development, requests go to "/api/..." on the Vite dev server, which proxies them
// to the backend (see vite.config.js). Same origin = no CORS preflight (OPTIONS) request.
//
// For a deployed build, set VITE_API_BASE_URL (e.g. https://api.devdeck.dev) in a .env file.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export const apiUrl = (path) => `${API_BASE_URL}${path}`;

/**
 * Turn a failed backend response into a readable message for the user.
 *
 * Handles the shapes the backend sends today:
 *   - BusinessException (HTTP 500): {"errorCode": 500, "exceptionMessage": "User Not Available"}
 *   - plain text error messages
 * and falls back to "<status> <statusText>" when the body has nothing useful.
 */
export const readErrorMessage = async (response) => {
  const fallback = `${response.status} ${response.statusText}`.trim();
  let body = "";
  try {
    body = (await response.text()).trim();
  } catch {
    return fallback;
  }
  if (!body) {
    return fallback;
  }
  try {
    const json = JSON.parse(body);
    return json.exceptionMessage || json.message || json.error || fallback;
  } catch {
    // Not JSON: the backend sent the message as plain text.
    return body.length > 200 ? `${body.slice(0, 200)}…` : body;
  }
};

// Message for when the request never reached the backend (server down, wrong URL, CORS).
export const NETWORK_ERROR_MESSAGE =
  "Couldn't reach the server. Check that the backend is running and try again.";
