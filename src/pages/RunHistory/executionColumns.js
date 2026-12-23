// Turns the runs from GET /execution-masters/get-executions into table columns.
// The columns come from the fields the backend sends, so new fields show up by themselves.

const ISO_DATE = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/;

const isPlain = (value) => value === null || ["string", "number", "boolean"].includes(typeof value);

const isDateKey = (key) => /(time|date|At|On)$/.test(key) || /^(created|updated|started|ended|completed)/i.test(key);

export const isStatusKey = (key) => /status/i.test(key);

// Serial number shown to the user: the backend's sno when it sends one, otherwise counted
// in the UI (oldest run = 1; runs are newest first). The database id stays for API calls only.
export const serialFor = (run, index, total) => run.sno ?? run.Sno ?? run.SNo ?? total - index;

const isIdOrSno = (key) => /^(id|sno)$/i.test(key);

// Columns: the run's serial first, then status, dates and the rest as sent (id / sno not repeated).
export const columnsFor = (runs) => {
  const keys = ["#"];
  runs.slice(0, 25).forEach((run) => {
    Object.entries(run).forEach(([key, value]) => {
      if (isPlain(value) && !keys.includes(key) && !isIdOrSno(key) && !/^is_?deleted$/i.test(key)) keys.push(key);
    });
  });
  const rank = (key) => {
    if (key === "#") return 0;
    if (isStatusKey(key)) return 1;
    if (isDateKey(key)) return 2;
    return 3;
  };
  return keys
    .map((key, index) => ({ key, index }))
    .sort((a, b) => rank(a.key) - rank(b.key) || a.index - b.index)
    .map(({ key }) => key);
};

// "totalRequest" -> "Total request", "requestId" -> "Request ID", "id" -> "Run"
export const labelFor = (key) => {
  if (key === "#") return "Run";
  const words = key
    .replace(/_/g, " ")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .trim()
    .toLowerCase()
    .replace(/\bid\b/g, "ID");
  return words.charAt(0).toUpperCase() + words.slice(1);
};

export const formatValue = (key, value) => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (key === "#") return `#${value}`;
  const looksLikeDate =
    (typeof value === "string" && ISO_DATE.test(value)) ||
    (typeof value === "number" && isDateKey(key) && value > 1e11);
  if (looksLikeDate) {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
    }
  }
  return String(value);
};

// Colour for a status value: running, good, bad or neutral.
export const statusTone = (value) => {
  const status = String(value ?? "").toUpperCase();
  if (/PROGRESS|RUNNING|PROCESS|STARTED|PENDING/.test(status)) return "running";
  if (/COMPLETE|SUCCESS|PASS|DONE|FINISH/.test(status)) return "good";
  if (/FAIL|ERROR|ABORT|CANCEL|STOP/.test(status)) return "bad";
  return "neutral";
};

// Newest first: by id when the ids are numbers, else as sent.
export const newestFirst = (runs) => {
  const allNumeric = runs.every((run) => typeof (run.id ?? run.Id) === "number");
  return allNumeric ? [...runs].sort((a, b) => (b.id ?? b.Id) - (a.id ?? a.Id)) : runs;
};
