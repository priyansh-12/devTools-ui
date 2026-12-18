import { apiUrl, readErrorMessage } from "./client";

/**
 * GET /http-request/get-configured-apis?userId={id}
 * Resolves to the array of HttpRequest objects (deleted ones removed).
 * Throws an Error whose message is the backend's message when the call fails,
 * or a TypeError when the backend can't be reached.
 */
export const fetchConfiguredApis = async (userId) => {
  const response = await fetch(apiUrl(`/http-request/get-configured-apis?userId=${userId}`));
  if (!response.ok) {
    const error = new Error(await readErrorMessage(response));
    error.fromBackend = true;
    throw error;
  }
  const data = await response.json();
  return (Array.isArray(data) ? data : []).filter((item) => !item.isDeleted);
};
