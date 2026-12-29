// Tables and columns of the ER editor, and the checks on their names.

export const COLUMN_TYPES = [
  "uuid",
  "bigint",
  "integer",
  "smallint",
  "varchar(20)",
  "varchar(64)",
  "varchar(120)",
  "varchar(255)",
  "text",
  "boolean",
  "numeric(10,2)",
  "date",
  "timestamp",
  "timestamptz",
  "json",
  "jsonb",
];

export const FLAGS = [
  { key: "pk", label: "PK" },
  { key: "notNull", label: "NOT NULL" },
  { key: "unique", label: "UNIQUE" },
  { key: "index", label: "INDEX" },
];

let counter = 0;
export const newId = (prefix) => `${prefix}_${Date.now().toString(36)}${(counter++).toString(36)}`;

export const newColumn = (name = "", overrides = {}) => ({
  id: newId("c"),
  name,
  type: "varchar(255)",
  pk: false,
  notNull: false,
  unique: false,
  index: false,
  ...overrides,
});

// A new table starts with an id primary key.
export const newTableData = (name) => ({
  name,
  columns: [newColumn("id", { type: "bigint", pk: true, notNull: true })],
});

// "table_1", "table_2", ... skipping names already used.
export const nextTableName = (existingNames) => {
  const used = new Set(existingNames.map((n) => n.toLowerCase()));
  let i = 1;
  while (used.has(`table_${i}`)) i += 1;
  return `table_${i}`;
};

const NAME = /^[A-Za-z_][A-Za-z0-9_]*$/;

// Problem with a table or column name, or null. `others` are the sibling names.
export const nameProblem = (name, others, what) => {
  const value = name.trim();
  if (!value) return `Give the ${what} a name.`;
  if (!NAME.test(value)) return "Use letters, numbers and _ (not starting with a number).";
  if (others.some((other) => other.trim().toLowerCase() === value.toLowerCase())) {
    return `Another ${what} is already called "${value}".`;
  }
  return null;
};

// Rough size of a table card on the canvas (matches erEditor.module.css).
const CARD_WIDTH = 230;
const cardHeight = (columnCount) => 44 + Math.max(columnCount, 1) * 29 + 8;

// First free spot for a new card, starting at `center` and moving outwards on a grid,
// so a new table never lands on top of another one.
export const freeSpot = (center, nodes, newColumnCount = 1) => {
  const gapX = CARD_WIDTH + 40;
  const gapY = 60;
  const height = cardHeight(newColumnCount);
  const rects = nodes.map((n) => ({
    x: n.position.x,
    y: n.position.y,
    w: n.measured?.width ?? CARD_WIDTH,
    h: n.measured?.height ?? cardHeight(n.data.columns.length),
  }));
  const free = (x, y) =>
    rects.every((r) => x + CARD_WIDTH + 20 <= r.x || x >= r.x + r.w + 20 || y + height + 20 <= r.y || y >= r.y + r.h + 20);

  const start = { x: center.x - CARD_WIDTH / 2, y: center.y - height / 2 };
  for (let ring = 0; ring < 8; ring += 1) {
    for (let dy = -ring; dy <= ring; dy += 1) {
      for (let dx = -ring; dx <= ring; dx += 1) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== ring) continue;
        const x = start.x + dx * gapX;
        const y = start.y + dy * (height + gapY);
        if (free(x, y)) return { x, y };
      }
    }
  }
  return start;
};

// ---------- Relationships ----------
// A relationship: { id, fromTable, fromColumn, toTable, toColumn, onDelete }.
// "from" is the foreign key column (the "many" side), "to" is the column it points at (usually a PK).

export const ON_DELETE = [
  { value: "RESTRICT", label: "Restrict" },
  { value: "CASCADE", label: "Cascade" },
  { value: "SET NULL", label: "Set null" },
  { value: "NO ACTION", label: "No action" },
];

// Handle ids on a column row: "<columnId>:l" (left dot) and "<columnId>:r" (right dot).
export const handleId = (columnId, side) => `${columnId}:${side}`;
export const columnOfHandle = (handle) => String(handle ?? "").split(":")[0];

const findColumn = (nodes, tableId, columnId) =>
  nodes.find((n) => n.id === tableId)?.data.columns.find((c) => c.id === columnId);

// Turns a drag between two column dots into a relationship. Dragging from a primary key to a
// non-key column is flipped, so the foreign key is always the "from" side.
export const relationFromConnection = (connection, nodes) => {
  let from = { table: connection.source, column: columnOfHandle(connection.sourceHandle) };
  let to = { table: connection.target, column: columnOfHandle(connection.targetHandle) };
  const fromCol = findColumn(nodes, from.table, from.column);
  const toCol = findColumn(nodes, to.table, to.column);
  if (!fromCol || !toCol) return null;
  if (fromCol.pk && !toCol.pk) [from, to] = [to, from];
  return { id: newId("r"), fromTable: from.table, fromColumn: from.column, toTable: to.table, toColumn: to.column, onDelete: "RESTRICT" };
};

// One-to-one when the foreign key column is unique (or the primary key); otherwise many-to-one.
export const isOneToOne = (relation, nodes) => {
  const column = findColumn(nodes, relation.fromTable, relation.fromColumn);
  return Boolean(column?.unique || column?.pk);
};

// "orders.id" style label for one end of a relationship.
export const endLabel = (nodes, tableId, columnId) => {
  const table = nodes.find((n) => n.id === tableId);
  const column = table?.data.columns.find((c) => c.id === columnId);
  return `${table?.data.name || "?"}.${column?.name || "?"}`;
};
