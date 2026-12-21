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

/**
 * PATCH /http-request/execute-api/{httpRequestId}
 * Starts a run of a saved API. Resolves to the backend's text reply.
 * Throws like fetchConfiguredApis on failure.
 */
export const executeApi = async (httpRequestId) => {
  const response = await fetch(apiUrl(`/http-request/execute-api/${httpRequestId}`), {
    method: "PATCH",
  });
  if (!response.ok) {
    const error = new Error(await readErrorMessage(response));
    error.fromBackend = true;
    throw error;
  }
  return (await response.text()).trim();
};

// The backend sends a run status on each API: a "running" value while a run is in
// progress, and null otherwise.
const RUNNING_STATUSES = ["RUNNING", "IN_PROGRESS", "IN_PROCESS", "PROCESSING", "STARTED"];

export const isRunning = (status) =>
  typeof status === "string" &&
  RUNNING_STATUSES.includes(status.trim().toUpperCase().replace(/[\s-]+/g, "_"));

/**
 * GET /execution-masters/get-executions?requestId={id}
 * The runs ("execution masters") of one saved API. Resolves to an array.
 */
export const fetchExecutions = async (requestId) => {
  const response = await fetch(apiUrl(`/execution-masters/get-executions?requestId=${requestId}`));
  if (!response.ok) {
    const error = new Error(await readErrorMessage(response));
    error.fromBackend = true;
    throw error;
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [];
};

/**
 * GET /rest/execution-masters/execution-logs?executionId={executionMasterId}
 * Every hit of one run (ExecutionLogsDetailWrapper:
 * { request, header, status, url, totalExecutionTime, logsWrapper: [{ sno, response, executionTime, status, statusCode }] }).
 */
export const fetchExecutionLogs = async (executionId) => {
  const response = await fetch(apiUrl(`/rest/execution-masters/execution-logs?executionId=${executionId}`));
  if (!response.ok) {
    const error = new Error(await readErrorMessage(response));
    error.fromBackend = true;
    throw error;
  }
  return response.json();
};
