import { apiUrl, readErrorMessage } from "./client";

/**
 * GET /dash-boards/get-dashboard-data?userId={id}
 * Counts for the dashboard tiles. Resolves to the raw response object.
 */
export const fetchDashboardData = async (userId) => {
  const response = await fetch(apiUrl(`/dash-boards/get-dashboard-data?userId=${encodeURIComponent(userId)}`));
  if (!response.ok) {
    const error = new Error(await readErrorMessage(response));
    error.fromBackend = true;
    throw error;
  }
  return response.json();
};

const asNumber = (value) => (typeof value === "number" ? value : /^\d+$/.test(String(value ?? "")) ? Number(value) : null);

/**
 * Picks the three tile counts out of the response, whatever the exact field names are
 * (e.g. projectCount / totalProjects, apiCount / totalHttpRequests, runningCount / inProgressCount).
 * A count the response doesn't have comes back as null, and the tile uses the lists instead.
 */
export const toDashboardCounts = (data) => {
  const counts = { projects: null, apis: null, running: null };
  Object.entries(data && typeof data === "object" ? data : {}).forEach(([key, raw]) => {
    const value = asNumber(raw);
    if (value == null) return;
    const name = key.toLowerCase();
    if (/running|progress|executing|active/.test(name)) counts.running ??= value;
    else if (/project/.test(name)) counts.projects ??= value;
    else if (/api|request/.test(name)) counts.apis ??= value;
  });
  return counts;
};
