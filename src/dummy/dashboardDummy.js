/*
 * DUMMY DATA, shown on the Dashboard until the backend has these endpoints.
 * Everything here is marked with a "Dummy data" tag in the UI (components/DummyTag).
 * When an endpoint exists, load from it and delete the matching export below.
 */

// Needs: the latest runs across the user's APIs, e.g. GET /http-request/recent-runs?userId={id}
export const DUMMY_RECENT_RUNS = {
  api: "GET /http-request/recent-runs?userId={id}",
  runs: [
    { id: 101, apiName: "Create order", method: "POST", passed: 486, total: 500, when: "2 h ago" },
    { id: 102, apiName: "Login", method: "POST", passed: 200, total: 200, when: "Today" },
    { id: 103, apiName: "Refresh token", method: "POST", passed: 171, total: 200, when: "5 h ago" },
    { id: 104, apiName: "Get order by id", method: "GET", passed: 120, total: 120, when: "Yesterday" },
  ],
};
