import { useEffect, useRef } from "react";
import { LuPlus, LuTrash2, LuX } from "react-icons/lu";
import { COLUMN_TYPES, FLAGS, ON_DELETE, endLabel, isOneToOne, nameProblem, newColumn } from "./tableModel";
import styles from "./erEditor.module.css";

// Right panel: the selected table's name and columns.
const TableInspector = ({
  table,
  otherTableNames,
  nodes,
  relations,
  onChange,
  onDelete,
  onClose,
  onChangeRelation,
  onDeleteRelation,
  focusName,
}) => {
  const { name, columns } = table.data;
  const focusColumnId = useRef(null); // column to focus after it renders
  const nameRef = useRef(null);
  const listRef = useRef(null);

  // A freshly added table gets its name selected, ready to type over.
  useEffect(() => {
    if (focusName) nameRef.current?.select();
  }, [focusName, table.id]);

  // A freshly added column gets focus on its name.
  useEffect(() => {
    if (!focusColumnId.current) return;
    listRef.current?.querySelector(`[data-column="${focusColumnId.current}"]`)?.focus();
    focusColumnId.current = null;
  }, [columns]);

  const tableProblem = nameProblem(name, otherTableNames, "table");
  const columnName = (columnId) => columns.find((c) => c.id === columnId)?.name || "?";
  const outgoingOf = (columnId) => relations.find((r) => r.fromTable === table.id && r.fromColumn === columnId);

  const setColumns = (next) => onChange({ columns: next });
  const updateColumn = (id, patch) =>
    setColumns(columns.map((column) => (column.id === id ? { ...column, ...patch } : column)));

  const toggleFlag = (column, key) => {
    const on = !column[key];
    // A primary key is always NOT NULL.
    if (key === "pk") updateColumn(column.id, on ? { pk: true, notNull: true } : { pk: false });
    else if (key === "notNull" && column.pk) return;
    else updateColumn(column.id, { [key]: on });
  };

  const addColumn = () => {
    const column = newColumn("");
    setColumns([...columns, column]);
    focusColumnId.current = column.id;
  };

  // Types the list doesn't have (e.g. from a saved diagram) still show up.
  const typesFor = (type) => (COLUMN_TYPES.includes(type) ? COLUMN_TYPES : [type, ...COLUMN_TYPES]);

  return (
    <aside className={styles.inspector} aria-label="Table settings">
      <div className={styles.inspectorHead}>
        <span className={styles.inspectorLabel}>Table</span>
        <button type="button" className={styles.iconButton} onClick={onClose} aria-label="Close table settings">
          <LuX />
        </button>
      </div>

      <div>
        <label className="sr-only" htmlFor="er-table-name">Table name</label>
        <input
          ref={nameRef}
          id="er-table-name"
          className={`input input-mono ${tableProblem ? styles.invalid : ""}`}
          value={name}
          onChange={(event) => onChange({ name: event.target.value })}
          spellCheck={false}
          autoComplete="off"
        />
        {tableProblem && <p className={styles.fieldError}>{tableProblem}</p>}
      </div>

      <div className={styles.columnsHead}>
        <h3>
          Columns <span className={styles.count}>{columns.length}</span>
        </h3>
        <button type="button" className={styles.darkButton} onClick={addColumn} aria-label="Add column">
          <LuPlus aria-hidden="true" /> Column
        </button>
      </div>

      <div className={styles.columnEditors} ref={listRef}>
        {columns.map((column, index) => {
          const others = columns.filter((c) => c.id !== column.id).map((c) => c.name);
          const problem = nameProblem(column.name, others, "column");
          return (
            <div key={column.id} className={styles.columnEditor}>
              <div className={styles.columnEditorRow}>
                <input
                  data-column={column.id}
                  className={`input input-mono ${styles.columnNameInput} ${problem ? styles.invalid : ""}`}
                  value={column.name}
                  placeholder="column_name"
                  aria-label={`Column ${index + 1} name`}
                  onChange={(event) => updateColumn(column.id, { name: event.target.value })}
                  spellCheck={false}
                  autoComplete="off"
                />
                <select
                  className={`input input-mono ${styles.typeSelect}`}
                  value={column.type}
                  aria-label={`Column ${index + 1} type`}
                  onChange={(event) => updateColumn(column.id, { type: event.target.value })}
                >
                  {typesFor(column.type).map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => setColumns(columns.filter((c) => c.id !== column.id))}
                  aria-label={`Delete column ${column.name || index + 1}`}
                >
                  <LuTrash2 />
                </button>
              </div>
              {problem && <p className={styles.fieldError}>{problem}</p>}
              <div className={styles.flags} role="group" aria-label={`Column ${index + 1} options`}>
                {FLAGS.map((flag) => (
                  <button
                    key={flag.key}
                    type="button"
                    className={`${styles.flag} ${column[flag.key] ? styles.flagOn : ""}`}
                    aria-pressed={Boolean(column[flag.key])}
                    disabled={flag.key === "notNull" && column.pk}
                    title={flag.key === "notNull" && column.pk ? "A primary key is always NOT NULL" : undefined}
                    onClick={() => toggleFlag(column, flag.key)}
                  >
                    {flag.label}
                  </button>
                ))}
              </div>
              {outgoingOf(column.id) && (
                <span className={styles.fkChip}>
                  → {endLabel(nodes, outgoingOf(column.id).toTable, outgoingOf(column.id).toColumn)}
                </span>
              )}
            </div>
          );
        })}
        {columns.length === 0 && <p className={styles.muted}>No columns yet. Add one with "+ Column".</p>}
      </div>

      <section className={styles.relations} aria-label="Relationships">
        <h3>
          Relationships <span className={styles.count}>{relations.length}</span>
        </h3>
        {relations.map((r) => {
          const outgoing = r.fromTable === table.id;
          const title = outgoing
            ? `${columnName(r.fromColumn)} → ${endLabel(nodes, r.toTable, r.toColumn)}`
            : `${endLabel(nodes, r.fromTable, r.fromColumn)} → ${columnName(r.toColumn)}`;
          return (
            <div key={r.id} className={styles.relationCard}>
              <div className={styles.relationTitle}>
                <span>{title}</span>
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => onDeleteRelation(r.id)}
                  aria-label={`Remove relationship ${title}`}
                >
                  <LuTrash2 />
                </button>
              </div>
              <div className={styles.relationMeta}>
                <span className={styles.cardinality}>{isOneToOne(r, nodes) ? "One to one" : "Many to one"}</span>
                <label className={styles.onDelete}>
                  On delete
                  <select
                    className="input"
                    value={r.onDelete}
                    onChange={(event) => onChangeRelation(r.id, { onDelete: event.target.value })}
                  >
                    {ON_DELETE.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          );
        })}
        {relations.length === 0 && (
          <p className={styles.muted}>
            Drag from the dot beside a column to a column of another table, e.g. orders.user_id → users.id.
          </p>
        )}
      </section>

      <button type="button" className={styles.deleteTable} onClick={onDelete}>
        <LuTrash2 aria-hidden="true" /> Delete table
      </button>
    </aside>
  );
};

export default TableInspector;
