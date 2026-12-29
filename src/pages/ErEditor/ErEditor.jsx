import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Background, BackgroundVariant, Controls, ReactFlow, ReactFlowProvider, useNodesState, useReactFlow } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { LuPlus } from "react-icons/lu";
import TableNode from "./TableNode";
import TableInspector from "./TableInspector";
import { freeSpot, newId, newTableData, nextTableName } from "./tableModel";
import styles from "./erEditor.module.css";

// Until the backend saves diagrams, the one being drawn is kept in this browser.
const DRAFT_KEY = "devdeck.erDraft";

const nodeTypes = { table: TableNode };

const readDraft = () => {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
    if (!draft || !Array.isArray(draft.tables)) return null;
    return {
      name: draft.name || "Untitled diagram",
      nodes: draft.tables.map((t) => ({
        id: t.id,
        type: "table",
        position: { x: t.x ?? 0, y: t.y ?? 0 },
        data: { name: t.name ?? "", columns: Array.isArray(t.columns) ? t.columns : [] },
      })),
    };
  } catch {
    return null;
  }
};

const Editor = () => {
  const [draft] = useState(readDraft);
  const [diagramName, setDiagramName] = useState(draft?.name ?? "Untitled diagram");
  const [nodes, setNodes, onNodesChange] = useNodesState(draft?.nodes ?? []);
  const [justAddedId, setJustAddedId] = useState(null);
  const { screenToFlowPosition } = useReactFlow();
  const canvasRef = useRef(null);

  const selected = nodes.find((node) => node.selected) ?? null;

  // Keep the draft in this browser, shortly after each change.
  useEffect(() => {
    const timer = setTimeout(() => {
      const tables = nodes.map((node) => ({ id: node.id, x: node.position.x, y: node.position.y, ...node.data }));
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ name: diagramName, tables }));
    }, 400);
    return () => clearTimeout(timer);
  }, [nodes, diagramName]);

  // New tables appear near the middle of what's on screen, in the nearest free spot.
  const addTable = () => {
    const rect = canvasRef.current.getBoundingClientRect();
    const center = screenToFlowPosition({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    const id = newId("t");
    const data = newTableData(nextTableName(nodes.map((n) => n.data.name)));
    const table = {
      id,
      type: "table",
      position: freeSpot(center, nodes, data.columns.length),
      data,
      selected: true,
    };
    setNodes((current) => [...current.map((n) => ({ ...n, selected: false })), table]);
    setJustAddedId(id);
  };

  const updateTable = useCallback(
    (id, patch) => setNodes((current) => current.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...patch } } : n))),
    [setNodes]
  );

  const deleteTable = (id) => setNodes((current) => current.filter((n) => n.id !== id));
  const clearSelection = () => setNodes((current) => current.map((n) => (n.selected ? { ...n, selected: false } : n)));

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link to="/erdiagram">ER diagrams</Link>
          <span aria-hidden="true">/</span>
          <label className="sr-only" htmlFor="er-diagram-name">Diagram name</label>
          <input
            id="er-diagram-name"
            className={styles.diagramName}
            value={diagramName}
            onChange={(event) => setDiagramName(event.target.value)}
            onBlur={() => !diagramName.trim() && setDiagramName("Untitled diagram")}
            size={Math.max(diagramName.length, 8)}
            spellCheck={false}
          />
          <span className={styles.savedNote}>Draft saved in this browser</span>
        </nav>
        <button type="button" className="btn btn-primary" onClick={addTable}>
          <LuPlus aria-hidden="true" /> Add table
        </button>
      </header>

      <div className={`${styles.workspace} ${selected ? styles.withInspector : ""}`}>
        <div className={styles.canvas} ref={canvasRef}>
          <ReactFlow
            nodes={nodes}
            onNodesChange={onNodesChange}
            nodeTypes={nodeTypes}
            deleteKeyCode={null}
            minZoom={0.3}
            maxZoom={2}
            fitView={nodes.length > 0}
            fitViewOptions={{ maxZoom: 1 }}
          >
            <Background variant={BackgroundVariant.Dots} gap={18} size={1.2} color="#cfcdc4" />
            <Controls showInteractive={false} />
          </ReactFlow>

          {nodes.length === 0 && (
            <div className={styles.emptyCanvas}>
              <p className={styles.emptyTitle}>Start with a table</p>
              <p>Click "Add table" at the top right. Drag tables to arrange them, and click one to edit its columns.</p>
            </div>
          )}
        </div>

        {selected && (
          <TableInspector
            key={selected.id}
            table={selected}
            otherTableNames={nodes.filter((n) => n.id !== selected.id).map((n) => n.data.name)}
            onChange={(patch) => updateTable(selected.id, patch)}
            onDelete={() => deleteTable(selected.id)}
            onClose={clearSelection}
            focusName={justAddedId === selected.id}
          />
        )}
      </div>
    </div>
  );
};

// /erdiagram/new: draw tables on a canvas and configure their columns.
const ErEditor = () => (
  <ReactFlowProvider>
    <Editor />
  </ReactFlowProvider>
);

export default ErEditor;
