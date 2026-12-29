# API contract

The endpoints the UI calls, with the request and response shapes it expects.
This file is the shared agreement between the UI and backend repositories:
when an endpoint changes on either side, update it here.

Base URL (local): `http://localhost:8082`

Status legend: **Live** = UI calls it today · **Planned** = UI work not started yet

---

## Errors

The UI shows the backend's error message in a snackbar. It understands:

- JSON with `exceptionMessage` (what `BusinessException` returns today), `message` or `error`:
  ```json
  { "errorCode": 500, "exceptionMessage": "User Not Available" }
  ```
- a plain-text body

Use a non-2xx status for errors. `initiate-project` currently returns `200` with the error
text instead of `Success`; the UI handles that too, but a 4xx/5xx status would be cleaner.

---

## Users

### `POST /users/authenticate-user` — Live
Sign in.

Request:
```json
{ "email": "dev@example.com", "password": "secret" }
```

Response `200`:
```json
{ "id": 1, "username": "dev", "email": "dev@example.com", "fullName": "Dev User" }
```

Error: any non-2xx status. The UI shows "Invalid Email or Password".

> The UI never needs `password` in this response. Please don't return it.

### `POST /users/create-user` — Used by the Sign Up page (`/signup`)
After it succeeds the UI calls `authenticate-user` with the same email and password and opens the dashboard.
`userName` comes from the Username field (3–30 letters, numbers, `.`, `-` or `_`). If it's taken, send an `exceptionMessage` like "Username already taken".
The password must have 8+ characters, a number, an uppercase letter and a symbol (checked in the UI only).
On failure, send `{"exceptionMessage": "..."}` (e.g. "Email already registered"); the form shows it.

Request:
```json
{ "userName": "dev", "email": "dev@example.com", "password": "secret", "fullName": "Dev User" }
```
Response `200`: `"SUCCESS"`

---

## Projects

### `POST /projects/initiate-project` — Live
Create a project.

Request:
```json
{ "user": 1, "projectName": "Shop API", "description": "Load tests for checkout" }
```

Response `200`: plain text `Success`. The UI checks for exactly this string.

### `GET /projects/get-projects-by-userId?userId={id}` — Live
List a user's projects.

Response `200`:
```json
[
  { "id": 3, "projectName": "Shop API", "projectDescription": "Load tests for checkout" }
]
```

`id` is required: it is the React list key, and the API Runner sends it as `project: { id }` when saving an API.
Without it the Save API button stops with "This project has no id".

---

## Dashboard

### `GET /dash-boards/get-dashboard-data?userId={id}` — Live (dashboard tiles)

`userId` is the signed-in user's `id`. The response's numeric fields fill the tiles, matched by name:
a field with "running" / "progress" in it → Running now, with "project" → Projects, with "api" / "request" →
Configured APIs (e.g. `{ "projectCount": 3, "apiCount": 12, "runningCount": 1 }`).
A count that's missing, or a failed call, falls back to counting the project and API lists.
It's asked again whenever the number of running APIs changes.

## API Runner

### `POST /http-request` — Used by the Save API button

Body (the `HttpRequest` entity; `project` and `userId` carry only the id). Keys match the
Java field names exactly, because that is how the backend's JSON is named (`RequestName`, `userId`):

```json
{
  "RequestName": "Create order",
  "project": { "id": 3 },
  "endPoint": "https://api.shop.dev/orders",
  "httpType": "POST",
  "totalRequest": 500,
  "concurrencyNumber": 20,
  "payload": "{\"customerId\":\"orders.customer_id\"}",
  "headers": "{\"Content-Type\":\"application/json\",\"Authorization\":\"Bearer tok123\"}",
  "isDeleted": false,
  "userId": { "id": 7 }
}
```

- When editing a saved API (`/apirunner/{id}`), the body also has `"id": 4`, so `repository.save` updates that row instead of adding a new one.
- `payload` is the body as single-line JSON (the UI refuses to save a body that isn't valid JSON; empty is `""`).
- `headers` is one JSON string. The Auth tab is folded into it (`Authorization: Bearer …` or `X-API-Key: …`).
- Any 2xx counts as saved. Errors are read like everywhere else (see Errors).
- Expected status and Timeout are shown in the form but not sent yet: the entity has no columns for them.

### `GET /http-request/get-configured-apis?userId={id}` — Live (API Runner list page)

Returns an array of `HttpRequest` objects (same fields as above). The list reads:
`id`, `RequestName` (or `requestName`), `httpType`, `endPoint`, `totalRequest`, `concurrencyNumber`, `isDeleted`
(rows with `true` are hidden) and `project.projectName`.
Each item may also have `status`: a running value (`RUNNING`, `IN_PROGRESS`, `IN_PROCESS`,
`PROCESSING` or `STARTED`, any case) while a run is in progress, and `null` otherwise. Running
APIs show "Running…" instead of the Run button, and the list re-checks every 5 seconds while
any API is running.
The edit screen reuses this response to fill the form (also `payload`, `headers` or `headerMap`, `project.id`).

### `PATCH /http-request/execute-api/{httpRequestId}` — Used by the Run buttons

Starts a run of a saved API. Any 2xx counts as started (the text reply is not shown);
errors are read like everywhere else. On the create/edit form, Run saves the form first
(so a new API gets its id from the save response) and then calls this.

### `GET /execution-masters/get-executions?requestId={id}` — Live (Run history page)

Returns an array of runs (execution masters) of one saved API. The Run history page
(`/apirunner/{id}/history`) shows them newest first (by `id`). Its columns come from the plain
fields of each run (nested objects are skipped), so new fields appear without UI changes:
the "Run" column shows the run's `sno` when the backend sends one, otherwise a number counted in the UI (oldest run = #1); the database `id` is only used for API calls, any field with "status" in its name becomes a coloured chip
(`IN_PROGRESS` amber, `COMPLETED`/`SUCCESS` green, `FAILED`/`ERROR` red), and ISO dates are
formatted. While any run is in progress the page re-checks every 5 seconds.
Clicking a run (or its "View hits" button) opens the run's individual results, below.

### `GET /execution-masters/execution-logs?executionId={executionMasterId}` — Live (every-hit panel)

Every hit of one run, for the "every hit" popup / side panel on the Run history page.
Shape (`ExecutionLogsDetailWrapper`):

```json
{
  "request": "{\"customerId\":42}",
  "header": "{\"Content-Type\":\"application/json\"}",
  "status": "COMPLETED",
  "url": "https://api.shop.dev/orders",
  "totalExecutionTime": 25840,
  "logsWrapper": [
    { "sno": 1, "executionTime": 147, "status": "SUCCESS", "statusCode": 201, "response": "{\"id\":\"ord_1a08\"}" }
  ]
}
```

- `request` and `header` are the body and headers sent (the same for every hit of the run).
  `header` as a JSON object string is shown as a key / value table, anything else as text.
- `url` replaces the saved API's URL in the panel title and in Copy as cURL.
- `status` is shown as a chip next to the total time (`IN_PROGRESS` amber, `COMPLETED` green, `FAILED` red).
- `executionTime` and `totalExecutionTime` are read as milliseconds.
- Called by `fetchExecutionLogs` in `src/api/httpRequests.js` with the run's `id` from get-executions.
- Each hit's `statusCode` is a small badge in the list and next to "Hit #N" (2xx green, 3xx grey,
  4xx/5xx red); without a code the badge falls back to the hit's `status`. The hit's `status`
  is a chip next to the code. Searching for `500` or `failed` finds those hits.
- Useful later: a timestamp per hit.

## API Runner — Planned

To be agreed before the Run screen is built. Draft of what the UI will need:

- Last run results per API (passed / total, when), to show on the list page
- Save a request config: method, URL, headers, body, auth, total requests, concurrency, timeout
- Start a run, returning a run id right away (the run continues in the background)
- Poll the run's progress: completed / failed / total
- Get the run's results: status code counts, avg / p95 latency, requests per second, and a page of individual responses

---

## Dummy data still in the UI

Every spot below shows a "Dummy data" tag in the app (hover it to see the endpoint it needs).
The dummy values live in `src/dummy/dashboardDummy.js`; search the code for `DummyTag` to find each use.

| Where | What | Needs |
| --- | --- | --- |
| ER diagrams page (`/erdiagram`) | the diagram list and both tiles | `GET /er-diagrams?userId={id}` (path not agreed): `[{ id, name, projectId, projectName, tables, relations, database, createdAt, updatedAt }]` |
| ER editor (`/erdiagram/new`) | the diagram being drawn is kept in this browser (localStorage `devdeck.erDraft`): `{ name, tables: [{ id, name, x, y, columns: [{ id, name, type, pk, notNull, unique, index }] }], relations: [{ id, fromTable, fromColumn, toTable, toColumn, onDelete }] }` | a save / load endpoint for one diagram (not agreed yet) |
| API form, "Linked table" | the `orders` chip | ER tables (ER Editor not built yet) |

The other dashboard numbers are real: Projects (project list), Configured APIs and Running now
(`get-configured-apis`), and the APIs per project in the projects table.

