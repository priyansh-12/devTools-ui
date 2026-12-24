// Helpers for the "every hit" view.

// Turns the backend's ExecutionLogsDetailWrapper into what the view uses.
export const normalizeLogs = (wrapper) => {
  const logs = wrapper?.logsWrapper ?? wrapper?.LogsWrapper ?? wrapper?.logs ?? [];
  return {
    request: wrapper?.request ?? "",
    header: wrapper?.header ?? wrapper?.headers ?? "",
    status: wrapper?.status ?? "",
    url: wrapper?.url ?? "",
    totalExecutionTime: wrapper?.totalExecutionTime ?? null,
    hits: (Array.isArray(logs) ? logs : [])
      .map((log, index) => ({
        sno: log.sno ?? log.Sno ?? index + 1,
        executionTime: log.executionTime ?? null,
        response: log.response ?? "",
        status: log.status ?? "",
        statusCode: log.statusCode ?? log.StatusCode ?? null,
      }))
      .sort((a, b) => a.sno - b.sno),
  };
};

// Pretty-prints JSON text; returns other text unchanged.
export const pretty = (text) => {
  if (text == null || text === "") return "";
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return String(text);
  }
};

// One-line preview of a response for the hit list (CSS cuts it to the width of the list).
export const preview = (text) => {
  const value = String(text ?? "").replace(/\s+/g, " ").trim();
  return value.length > 300 ? `${value.slice(0, 300)}…` : value || "(empty)";
};

export const formatMs = (ms) => (ms == null ? "—" : `${ms} ms`);

// Colour of one hit: by HTTP code when there is one (2xx good, 3xx neutral, 4xx/5xx bad), else by status text.
export const hitTone = (hit, statusTone) => {
  const code = Number(hit?.statusCode);
  if (hit?.statusCode != null && !Number.isNaN(code)) {
    if (code >= 200 && code < 300) return "good";
    if (code >= 400) return "bad";
    return "neutral";
  }
  return hit?.status ? statusTone(hit.status) : "neutral";
};

// Longer durations for the run total: "840 ms", "12.4 s", "3 m 05 s".
export const formatDuration = (ms) => {
  if (ms == null || Number.isNaN(Number(ms))) return "—";
  const value = Number(ms);
  if (value < 1000) return `${value} ms`;
  if (value < 60000) return `${(value / 1000).toFixed(1)} s`;
  const minutes = Math.floor(value / 60000);
  const seconds = Math.round((value % 60000) / 1000);
  return `${minutes} m ${String(seconds).padStart(2, "0")} s`;
};

// Header text as key/value rows when it is a JSON object, else null.
export const headerRows = (text) => {
  try {
    const parsed = JSON.parse(text || "");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.entries(parsed).map(([key, value]) => [key, String(value)]);
    }
  } catch {
    // not JSON
  }
  return null;
};

const shellQuote = (value) => `'${String(value).replace(/'/g, `'\\''`)}'`;

// A cURL command that repeats the request (same method, URL, headers and body).
export const toCurl = ({ method, url, header, request }) => {
  const parts = [`curl -X ${method || "GET"} ${shellQuote(url || "")}`];
  (headerRows(header) ?? []).forEach(([key, value]) => parts.push(`-H ${shellQuote(`${key}: ${value}`)}`));
  if (request && method !== "GET") parts.push(`--data ${shellQuote(request)}`);
  return parts.join(" \\\n  ");
};

export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / non-HTTPS: fall back to a hidden textarea.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
};
