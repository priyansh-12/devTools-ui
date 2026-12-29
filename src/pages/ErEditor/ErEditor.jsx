import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Background,
  BackgroundVariant,
  ConnectionMode,
  Controls,
  ReactFlow,
  ReactFlowProvider,
  useNodesState,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { LuPlus } from "react-icons/lu";
import TableNode from "./TableNode";
import RelationEdge, { RelationMarkers } from "./RelationEdge";
import { RelationsContext } from "./relationsContext";
import TableInspector from "./TableInspector";
import {
  columnOfHandle,
  freeSpot,
  handleId,
  isOneToOne,
  newId,
  newTableData,
  nextTableName,
  relationFromConnection,
} from "./tableModel";
import styles from "./erEditor.module.css";

// Until the backend saves diagrams, the one being drawn is kept in this browser.
const DRAFT_KEY = "devdeck.erDraft";

const nodeTypes = { table: TableNode };
const edgeTypes = { relation: RelationEdge };
const CARD_WIDTH = 230;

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
      relations: Array.isArray(draft.relations) ? draft.relations : [],
    };
  } catch {
    return null;
  }
};

const Editor = () => {
  const [draft] = useState(readDraft);
  const [diagramName, setDiagramName] = useState(draft?.name ?? "Untitled diagram");
  const [nodes, setNodes, onNodesChange] = useNodesState(draft?.nodes ?? []);
  const [storedRelations, setRelations] = useState(draft?.relations ?? []);
  const [justAddedId, setJustAddedId] = useState(null);
  const { screenToFlowPosition } = useReactFlow();
  const canvasRef = useRef(null);

  const selected = nodes.find((node) => node.selected) ?? null;

  // Relationships whose tables and columns still exist (deleting a table or column drops its links).
  const relations = useMemo(() => {
    const columnsOf = new Map(nodes.map((n) => [n.id, new Set(n.data.columns.map((c) => c.id))]));
    return storedRelations.filter(
      (r) => columnsOf.get(r.fromTable)?.has(r.fromColumn) && columnsOf.get(r.toTable)?.has(r.toColumn),
    );
  }, [nodes, storedRelations]);

  // Lines leave from the side of each table that faces the other table.
  const edges = useMemo(() => {
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const centerX = (n) => n.position.x + (n.measured?.width ?? CARD_WIDTH) / 2;
    return relations.map((r) => {
      const from = byId.get(r.fromTable);
      const to = byId.get(r.toTable);
      const dx = centerX(to) - centerX(from);
      const [fromSide, toSide] = Math.abs(dx) < CARD_WIDTH / 2 ? ["r", "r"] : dx > 0 ? ["r", "l"] : ["l", "r"];
      return {
        id: r.id,
        type: "relation",
        source: r.fromTable,
        sourceHandle: handleId(r.fromColumn, fromSide),
        target: r.toTable,
        targetHandle: handleId(r.toColumn, toSide),
        selectable: false,
        focusable: false,
        data: {
          highlighted: Boolean(selected && (selected.id === r.fromTable || selected.id === r.toTable)),
          oneToOne: isOneToOne(r, nodes),
        },
      };
    });
  }, [nodes, relations, selected]);

  // Dragging from one column's dot to another column creates a relationship.
  // The foreign key takes the type of the column it points to.
  const connect = (connection) => {
    const relation = relationFromConnection(connection, nodes);
    if (!relation) return;
    setRelations((current) => [
      ...current.filter((r) => !(r.fromTable === relation.fromTable && r.fromColumn === relation.fromColumn)),
      relation,
    ]);
    const target = nodes.find((n) => n.id === relation.toTable)?.data.columns.find((c) => c.id === relation.toColumn);
    if (target) {
      setNodes((current) =>
        current.map((n) =>
          n.id === relation.fromTable
            ? {
                ...n,
                data: {
                  ...n.data,
                  columns: n.data.columns.map((c) => (c.id === relation.fromColumn ? { ...c, type: target.type } : c)),
                },
              }
            : n,
        ),
      );
    }
  };

  // A column can't link to itself.
  const isValidConnection = (c) =>
    !(c.source === c.target && columnOfHandle(c.sourceHandle) === columnOfHandle(c.targetHandle));

  const updateRelation = (id, patch) =>
    setRelations((current) => current.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const deleteRelation = (id) => setRelations((current) => current.filter((r) => r.id !== id));

  // Keep the draft in this browser, shortly after each change.
  useEffect(() => {
    const timer = setTimeout(() => {
      const tables = nodes.map((node) => ({ id: node.id, x: node.position.x, y: node.position.y, ...node.data }));
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ name: diagramName, tables, relations }));
    }, 400);
    return () => clearTimeout(timer);
  }, [nodes, relations, diagramName]);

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
    (id, patch) =>
      setNodes((current) => current.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...patch } } : n))),
    [setNodes],
  );

  const deleteTable = (id) => setNodes((current) => current.filter((n) => n.id !== id));
  const clearSelection = () => setNodes((current) => current.map((n) => (n.selected ? { ...n, selected: false } : n)));

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link to="/erdiagram">ER diagrams</Link>
          <span aria-hidden="true">/</span>
          <label className="sr-only" htmlFor="er-diagram-name">
            Diagram name
          </label>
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
          <RelationMarkers />
          <RelationsContext.Provider value={relations}>
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onConnect={connect}
              isValidConnection={isValidConnection}
              connectionMode={ConnectionMode.Loose}
              connectionLineStyle={{ stroke: "#4d7c0f", strokeWidth: 2 }}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              deleteKeyCode={null}
              minZoom={0.3}
              maxZoom={2}
              fitView={nodes.length > 0}
              fitViewOptions={{ maxZoom: 1 }}
            >
              <Background variant={BackgroundVariant.Dots} gap={18} size={1.2} color="#cfcdc4" />
              <Controls showInteractive={false} />
            </ReactFlow>
          </RelationsContext.Provider>

          {nodes.length === 0 && (
            <div className={styles.emptyCanvas}>
              <p className={styles.emptyTitle}>Start with a table</p>
              <p>
                Click "Add table" at the top right. Drag tables to arrange them, click one to edit its columns, and drag
                from a column's dot to another table's column to link them.
              </p>
            </div>
          )}
        </div>

        {selected && (
          <TableInspector
            key={selected.id}
            table={selected}
            otherTableNames={nodes.filter((n) => n.id !== selected.id).map((n) => n.data.name)}
            nodes={nodes}
            relations={relations.filter((r) => r.fromTable === selected.id || r.toTable === selected.id)}
            onChangeRelation={updateRelation}
            onDeleteRelation={deleteRelation}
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
