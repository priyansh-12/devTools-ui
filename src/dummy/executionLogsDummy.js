/*
 * DUMMY DATA for the "every hit" view of one run, shaped like the backend's
 * ExecutionLogsDetailWrapper:
 *   { request: String, header: String, status: String, url: String, totalExecutionTime: Long,
 *     logsWrapper (each also has status: String, statusCode: Integer): [{ response: String, sno: Integer, executionTime: Long }] }
 * Replace dummyExecutionLogs() with the real call once the endpoint exists.
 */

export const DUMMY_EXECUTION_LOGS_API = "GET /execution-logs?executionId={runId} (endpoint not agreed yet)";

const okResponse = (n) =>
  JSON.stringify({ id: `ord_${(0x1a07 + n).toString(16)}`, status: "CREATED", total: 59.98, currency: "USD" });

const ERRORS = [
  [400, JSON.stringify({ error: "validation_failed", field: "items", message: "items must not be empty" })],
  [409, JSON.stringify({ error: "conflict", message: "order already exists" })],
  [500, "Internal Server Error"],
];

export const dummyExecutionLogs = (runId) => {
  const total = 120;
  const logsWrapper = Array.from({ length: total }, (_, index) => {
    const sno = index + 1;
    const isError = (sno * 7 + Number(runId || 0)) % 13 === 0;
    return {
      sno,
      executionTime: 90 + ((sno * 37) % 260) + (isError ? 0 : 20),
      response: isError ? ERRORS[sno % ERRORS.length][1] : okResponse(sno),
      status: isError ? "FAILED" : "SUCCESS",
      statusCode: isError ? ERRORS[sno % ERRORS.length][0] : 201,
    };
  });
  return {
    request: JSON.stringify({ customerId: "orders.customer_id", items: [{ sku: "TSHIRT-01", qty: 2 }] }),
    header: JSON.stringify({ "Content-Type": "application/json", Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.dummy" }),
    status: "COMPLETED",
    url: "https://api.shop.dev/orders",
    totalExecutionTime: logsWrapper.reduce((sum, log) => sum + log.executionTime, 0),
    logsWrapper,
  };
};
