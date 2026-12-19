/*
 * DUMMY DATA, shown on the Dashboard until the backend has these endpoints.
 * Everything here is marked with a "Dummy data" tag in the UI (components/DummyTag).
 * When an endpoint exists, load from it and delete the matching export below.
 */

// Needs: run counts per day, e.g. GET /stats/runs?userId={id}&days=14
export const DUMMY_RUN_STATS = {
  api: "GET /stats/runs?userId={id}&days=14",
  thisWeek: 23,
  changeVsLastWeek: 8,
  // runs per day, oldest first (last 14 days), for the small trend line
  perDay: [1, 0, 2, 3, 1, 2, 1, 4, 2, 3, 5, 3, 4, 2],
  avgPassRate: 96,
};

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

// Needs: an activity log, e.g. GET /activity?userId={id}
export const DUMMY_ACTIVITY = {
  api: "GET /activity?userId={id}",
  items: [
    { id: 1, who: "You", what: "ran", target: "Create order", detail: "97% passed", when: "2 h ago" },
    { id: 2, who: "You", what: "edited", target: "Refresh token", detail: "headers", when: "5 h ago" },
    { id: 3, who: "Ravi", what: "created", target: "Auth Service", detail: "project", when: "Yesterday" },
    { id: 4, who: "You", what: "configured", target: "Login", detail: "200 requests", when: "2 days ago" },
  ],
};
