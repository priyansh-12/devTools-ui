import { useEffect, useMemo, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiSearch, FiX } from "react-icons/fi";
import { useToast } from "../../components/Toast/toastContext";
import { NETWORK_ERROR_MESSAGE } from "../../api/client";
import { fetchExecutionLogs } from "../../api/httpRequests";
import { copyText, formatDuration, formatMs, headerRows, hitTone, normalizeLogs, pretty, preview, toCurl } from "./hitFormat";
import { statusTone } from "./executionColumns";
import ResizeHandle from "./ResizeHandle";
import styles from "./hitsDialog.module.css";


const VIEW_KEY = "devdeck.hitsView"; // remembers Popup / Side panel
// Widths the user can change by dragging. The minimums match hitsDialog.module.css.
const LIST_WIDTH = { key: "devdeck.hitsListWidth", initial: 320, min: 220 };
const SIDE_WIDTH = { key: "devdeck.hitsSideWidth", initial: 880, min: 600 };
const DETAIL_MIN = 340; // the selected hit never gets narrower than this
const PAGE = 50; // hits added to the list each time it is scrolled to the bottom
const TABS = [
  { id: "response", label: "Response" },
  { id: "request", label: "Request" },
  { id: "headers", label: "Headers" },
];

// A width in px that is remembered between visits.
const useSavedWidth = ({ key, initial }) => {
  const [width, setWidth] = useState(() => Number(localStorage.getItem(key)) || initial);
  const change = (next) => {
    setWidth(next);
    localStorage.setItem(key, next);
  };
  return [width, change];
};

const CodeBlock = ({ label, text, onCopy }) => (
  <div className={styles.block}>
    <div className={styles.blockHeader}>
      <span className={styles.blockLabel}>{label}</span>
      <button type="button" className={styles.smallButton} onClick={() => onCopy(text)} disabled={!text}>
        Copy
      </button>
    </div>
    <pre className={styles.code}>{text ? pretty(text) : "(empty)"}</pre>
  </div>
);

// Every hit of one run: a list on the left, the selected hit on the right.
const HitsDialog = ({ run, api, onClose }) => {
  const toast = useToast();
  const [view, setView] = useState(() => localStorage.getItem(VIEW_KEY) || "popup");
  const [data, setData] = useState(null); // { request, header, hits }
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0); // bumped by "Try again"
  const [selected, setSelected] = useState(null); // sno
  const [tab, setTab] = useState("response");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(PAGE);
  const dialogRef = useRef(null);
  const listRef = useRef(null);
  const listPaneRef = useRef(null);
  const [listWidth, setListWidth] = useSavedWidth(LIST_WIDTH);
  const [sideWidth, setSideWidth] = useSavedWidth(SIDE_WIDTH);

  // Load the hits of this run.
  useEffect(() => {
    let cancelled = false;
    fetchExecutionLogs(run.id)
      .then((wrapper) => {
        if (cancelled) return;
        const logs = normalizeLogs(wrapper);
        setData(logs);
        setSelected(logs.hits[0]?.sno ?? null);
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("Unable to load the hits:", error);
        setFailed(true);
        toast.error("Unable to load the hits", error.fromBackend ? error.message : NETWORK_ERROR_MESSAGE);
      });
    return () => {
      cancelled = true;
    };
  }, [run.id, toast, attempt]);

  const retry = () => {
    setFailed(false);
    setAttempt((value) => value + 1);
  };

  // Modal behaviour: focus inside, Esc closes, page doesn't scroll behind, focus returns on close.
  useEffect(() => {
    const previous = document.activeElement;
    dialogRef.current?.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [onClose]);

  const hits = useMemo(() => data?.hits ?? [], [data]);
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return hits;
    // "#77" means hit number 77 only; anything else also searches the response text.
    if (query.startsWith("#")) return hits.filter((hit) => String(hit.sno) === query.slice(1));
    return hits.filter(
      (hit) =>
        String(hit.sno) === query ||
        String(hit.statusCode ?? "") === query ||
        hit.status.toLowerCase() === query ||
        hit.response.toLowerCase().includes(query),
    );
  }, [hits, search]);
  const shown = filtered.slice(0, limit);

  const index = hits.findIndex((hit) => hit.sno === selected);
  const hit = index >= 0 ? hits[index] : null;

  const select = (sno) => {
    setSelected(sno);
    // keep the chosen row visible in the list
    requestAnimationFrame(() =>
      listRef.current?.querySelector(`[data-sno="${sno}"]`)?.scrollIntoView({ block: "nearest" })
    );
  };
  const step = (delta) => {
    const next = hits[index + delta];
    if (!next) return;
    // make sure the row exists in the (lazily grown) list
    const position = filtered.findIndex((item) => item.sno === next.sno);
    if (position >= limit) setLimit(position + PAGE);
    select(next.sno);
  };

  const onListKey = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      step(event.key === "ArrowDown" ? 1 : -1);
    }
  };

  const onListScroll = (event) => {
    const el = event.currentTarget;
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 80 && limit < filtered.length) {
      setLimit((current) => current + PAGE);
    }
  };

  const changeView = (next) => {
    setView(next);
    localStorage.setItem(VIEW_KEY, next);
  };

  const copy = async (text, what = "Copied") => {
    const ok = await copyText(text);
    if (ok) toast.success(what);
    else toast.error("Couldn't copy", "Your browser blocked the clipboard.");
  };

  const curl = () =>
    copy(toCurl({ method: api?.method, url: data?.url || api?.endPoint, header: data?.header, request: data?.request }), "cURL copied");

  const rows = headerRows(data?.header);

  return (
    <div className={styles.backdrop} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        className={`${styles.dialog} ${view === "side" ? styles.side : styles.popup}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hits-title"
        tabIndex={-1}
        style={{ "--list-width": `${listWidth}px`, "--side-width": `${sideWidth}px` }}
      >
        {view === "side" && (
          <ResizeHandle
            targetRef={dialogRef}
            edge="left"
            label="Resize the side panel"
            width={sideWidth}
            min={SIDE_WIDTH.min}
            getMax={() => window.innerWidth}
            onChange={setSideWidth}
            onReset={() => setSideWidth(SIDE_WIDTH.initial)}
          />
        )}
        <header className={styles.top}>
          <div className={styles.topText}>
            <h2 id="hits-title" className={styles.title}>
              Run #{run.serial ?? run.id} · every hit
            </h2>
            {(data?.url || api) && (
              <p className={styles.subtitle}>
                {api?.method && <span className={styles.methodText}>{api.method}</span>} {data?.url || api?.endPoint}
              </p>
            )}
            {data && (data.status || data.totalExecutionTime != null) && (
              <p className={styles.runSummary}>
                {data.status && (
                  <span className={`${styles.statusChip} ${styles[statusTone(data.status)]}`}>
                    {String(data.status).replace(/_/g, " ").toLowerCase()}
                  </span>
                )}
                {data.totalExecutionTime != null && (
                  <span>
                    Total time <strong>{formatDuration(data.totalExecutionTime)}</strong>
                  </span>
                )}
              </p>
            )}
          </div>
          <div className={styles.topActions}>
            <div className={styles.segment} role="group" aria-label="Show as">
              <button type="button" aria-pressed={view === "popup"} onClick={() => changeView("popup")}>
                Popup
              </button>
              <button type="button" aria-pressed={view === "side"} onClick={() => changeView("side")}>
                Side panel
              </button>
            </div>
            <button type="button" className={styles.iconButton} onClick={onClose} aria-label="Close">
              <FiX />
            </button>
          </div>
        </header>

        {!data && !failed && <p className={styles.state}>Loading the hits…</p>}
        {failed && (
          <div className={styles.state}>
            <p>The hits couldn't be loaded.</p>
            <button type="button" className={styles.smallButton} onClick={retry}>
              Try again
            </button>
          </div>
        )}
        {data && hits.length === 0 && <p className={styles.state}>This run has no hits yet.</p>}

        {data && hits.length > 0 && (
          <div className={styles.body}>
            {/* ---------- Left: every hit ---------- */}
            <div ref={listPaneRef} className={styles.listPane}>
              <ResizeHandle
                targetRef={listPaneRef}
                edge="right"
                label="Resize the hits list"
                width={listWidth}
                min={LIST_WIDTH.min}
                getMax={() => dialogRef.current.clientWidth - DETAIL_MIN}
                onChange={setListWidth}
                onReset={() => setListWidth(LIST_WIDTH.initial)}
              />
              <label className={styles.search}>
                <FiSearch className={styles.searchIcon} aria-hidden="true" />
                <input
                  type="search"
                  className="input"
                  placeholder="Hit #, status code or text"
                  aria-label="Find a hit by number or response text"
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setLimit(PAGE);
                  }}
                />
              </label>

              <ul
                ref={listRef}
                className={styles.list}
                aria-label="Hits"
                onScroll={onListScroll}
                onKeyDown={onListKey}
              >
                {shown.map((item) => (
                  <li key={item.sno}>
                    <button
                      type="button"
                      data-sno={item.sno}
                      className={`${styles.hitRow} ${item.sno === selected ? styles.hitRowOn : ""}`}
                      aria-current={item.sno === selected ? "true" : undefined}
                      onClick={() => select(item.sno)}
                    >
                      <span className={styles.sno}>#{item.sno}</span>
                      <span className={`${styles.codeBadge} ${styles[hitTone(item, statusTone)]}`}>
                        {item.statusCode ?? (item.status ? item.status.slice(0, 4) : "—")}
                      </span>
                      <span className={styles.preview}>{preview(item.response)}</span>
                      <span className={styles.time}>{formatMs(item.executionTime)}</span>
                    </button>
                  </li>
                ))}
                {filtered.length === 0 && <li className={styles.noMatch}>No hit matches "{search.trim()}".</li>}
              </ul>

              <p className={styles.listNote}>
                Showing {shown.length} of {filtered.length}
                {shown.length < filtered.length ? " · scroll for more" : ""}
              </p>
            </div>

            {/* ---------- Right: the selected hit ---------- */}
            {hit && (
              <div className={styles.detailPane}>
                <div className={styles.detailTop}>
                  <div className={styles.detailTitle}>
                    <h3>Hit #{hit.sno}</h3>
                    {hit.statusCode != null && (
                      <span className={`${styles.codeBadge} ${styles[hitTone(hit, statusTone)]}`}>{hit.statusCode}</span>
                    )}
                    {hit.status && (
                      <span className={`${styles.statusChip} ${styles[statusTone(hit.status)]}`}>
                        {String(hit.status).replace(/_/g, " ").toLowerCase()}
                      </span>
                    )}
                    <span className={styles.meta}>{formatMs(hit.executionTime)}</span>
                  </div>
                  <div className={styles.navButtons}>
                    <button
                      type="button"
                      className={styles.iconButton}
                      onClick={() => step(-1)}
                      disabled={index <= 0}
                      aria-label="Previous hit"
                    >
                      <FiChevronLeft />
                    </button>
                    <button
                      type="button"
                      className={styles.iconButton}
                      onClick={() => step(1)}
                      disabled={index >= hits.length - 1}
                      aria-label="Next hit"
                    >
                      <FiChevronRight />
                    </button>
                  </div>
                </div>

                <div className={styles.tabs} role="tablist" aria-label="Hit details">
                  {TABS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      id={`hit-tab-${item.id}`}
                      aria-selected={tab === item.id}
                      aria-controls="hit-tab-panel"
                      className={tab === item.id ? styles.tabOn : undefined}
                      onClick={() => setTab(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className={styles.panel} role="tabpanel" id="hit-tab-panel" aria-labelledby={`hit-tab-${tab}`}>
                  {tab === "response" && <CodeBlock label="Response body" text={hit.response} onCopy={copy} />}
                  {tab === "request" && <CodeBlock label="Request body" text={data.request} onCopy={copy} />}
                  {tab === "headers" &&
                    (rows ? (
                      <div className={styles.block}>
                        <div className={styles.blockHeader}>
                          <span className={styles.blockLabel}>Request headers</span>
                          <button type="button" className={styles.smallButton} onClick={() => copy(data.header)}>
                            Copy
                          </button>
                        </div>
                        <table className={styles.headerTable}>
                          <tbody>
                            {rows.map(([key, value]) => (
                              <tr key={key}>
                                <th scope="row">{key}</th>
                                <td>{value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <CodeBlock label="Request headers" text={data.header} onCopy={copy} />
                    ))}
                </div>

                <footer className={styles.footer}>
                  <button type="button" className="btn btn-ghost" onClick={curl}>
                    Copy as cURL
                  </button>
                </footer>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default HitsDialog;
