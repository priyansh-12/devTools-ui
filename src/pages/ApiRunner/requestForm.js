// Shape of the configure form, and how it turns into the HttpRequest entity
// the backend saves with POST /http-request.

export const EMPTY_FORM = {
  requestName: "",
  projectId: "",
  httpType: "POST",
  endPoint: "",
  payload: "{\n\n}",
  headers: [
    { key: "Content-Type", value: "application/json" },
    { key: "", value: "" },
  ],
  authType: "Bearer token",
  token: "",
  totalRequest: "100",
  concurrencyNumber: "10",
  expectedStatus: "201",
  timeoutMs: "5000",
};

// Headers are stored as one JSON string, e.g. {"Content-Type":"application/json"}.
// The Auth tab is saved as a header too, because the entity has no auth column.
const headersJson = (form) => {
  const headers = {};
  form.headers.forEach(({ key, value }) => {
    if (key.trim()) headers[key.trim()] = value;
  });
  const token = form.token.trim();
  if (token && form.authType === "Bearer token") headers.Authorization = `Bearer ${token}`;
  if (token && form.authType === "API key") headers["X-API-Key"] = token;
  return JSON.stringify(headers);
};

// The body is sent as single-line JSON, e.g. {"customerId":"orders.customer_id"}.
// Returns { payload } or { error } when the body isn't valid JSON. An empty body is "".
export const compactPayload = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return { payload: "" };
  try {
    return { payload: JSON.stringify(JSON.parse(trimmed)) };
  } catch (error) {
    return { error: error.message };
  }
};

// Returns the first problem that stops the form from being saved, or null.
export const findProblem = (form, user) => {
  if (!user) return "You're signed out. Sign in again to save.";
  if (!form.requestName.trim()) return "Give the API a name.";
  if (!form.projectId) return "Pick the project this API belongs to.";
  if (!Number.isInteger(Number(form.projectId))) {
    return "This project has no id. The project list from the backend must include each project's id.";
  }
  if (!form.endPoint.trim()) return "Add the endpoint URL.";
  if (!(Number(form.totalRequest) > 0)) return "Total requests must be a number above 0.";
  if (!(Number(form.concurrencyNumber) > 0)) return "Concurrency must be a number above 0.";
  if (Number(form.concurrencyNumber) > Number(form.totalRequest)) {
    return "Concurrency can't be more than total requests.";
  }
  const { error } = compactPayload(form.payload);
  if (error) return `The JSON body isn't valid JSON (${error}).`;
  return null;
};

// Keys match the backend's HttpRequest fields exactly (its JSON uses the Java field
// names, so "RequestName" and "userId" keep that casing).
export const toHttpRequest = (form, user) => ({
  RequestName: form.requestName.trim(),
  project: { id: Number(form.projectId) },
  endPoint: form.endPoint.trim(),
  httpType: form.httpType,
  totalRequest: Number(form.totalRequest),
  concurrencyNumber: Number(form.concurrencyNumber),
  payload: compactPayload(form.payload).payload,
  headers: headersJson(form),
  isDeleted: false,
  userId: { id: user.id },
});
