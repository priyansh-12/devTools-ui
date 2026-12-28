/*
 * DUMMY DATA for the ER diagrams list, until the backend has an endpoint.
 * Every place that shows it carries a "Dummy data" tag.
 */

export const DUMMY_ER_DIAGRAMS_API = "GET /er-diagrams?userId={id} (endpoint not agreed yet)";

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const ago = (ms) => new Date(Date.now() - ms).toISOString();

// One row per diagram: { id, name, projectId, projectName, tables, relations, database, createdAt, updatedAt }
export const dummyErDiagrams = () => [
  { id: 1, name: "Shop database", projectId: 1, projectName: "Shop app", tables: 5, relations: 4, database: "PostgreSQL", createdAt: ago(2 * DAY), updatedAt: ago(2 * MINUTE) },
  { id: 2, name: "Payments ledger", projectId: 1, projectName: "Shop app", tables: 4, relations: 3, database: "PostgreSQL", createdAt: ago(6 * DAY), updatedAt: ago(DAY + 3 * HOUR) },
  { id: 3, name: "Auth & teams", projectId: 2, projectName: "Auth service", tables: 4, relations: 3, database: "PostgreSQL", createdAt: ago(12 * DAY), updatedAt: ago(DAY + 6 * HOUR) },
  { id: 4, name: "Inventory", projectId: 1, projectName: "Shop app", tables: 3, relations: 2, database: "PostgreSQL", createdAt: ago(40 * DAY), updatedAt: ago(3 * DAY) },
  { id: 5, name: "Blog CMS", projectId: 3, projectName: "Content platform", tables: 6, relations: 5, database: "MySQL", createdAt: ago(55 * DAY), updatedAt: ago(3 * DAY + 2 * HOUR) },
  { id: 6, name: "Sessions & tokens", projectId: 2, projectName: "Auth service", tables: 2, relations: 1, database: "PostgreSQL", createdAt: ago(70 * DAY), updatedAt: ago(8 * DAY) },
  { id: 7, name: "Analytics events", projectId: 1, projectName: "Shop app", tables: 3, relations: 2, database: "PostgreSQL", createdAt: ago(90 * DAY), updatedAt: ago(9 * DAY) },
  { id: 8, name: "Media library", projectId: 3, projectName: "Content platform", tables: 3, relations: 2, database: "MySQL", createdAt: ago(120 * DAY), updatedAt: ago(15 * DAY) },
];
