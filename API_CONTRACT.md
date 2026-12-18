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

### `POST /users/create-user` — Planned (Sign Up page)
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
The edit screen reuses this response to fill the form (also `payload`, `headers` or `headerMap`, `project.id`).

## API Runner — Planned

To be agreed before the Run screen is built. Draft of what the UI will need:

- Last run results per API (passed / total, when), to show on the list page
- Save a request config: method, URL, headers, body, auth, total requests, concurrency, timeout
- Start a run, returning a run id right away (the run continues in the background)
- Poll the run's progress: completed / failed / total
- Get the run's results: status code counts, avg / p95 latency, requests per second, and a page of individual responses
