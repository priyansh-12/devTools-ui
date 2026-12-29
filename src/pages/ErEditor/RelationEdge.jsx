import { BaseEdge, getBezierPath } from "@xyflow/react";

// A relationship line: crow's foot ("many") at the foreign key, a bar ("one") at the column it points to.
// One-to-one relationships get a bar at both ends. Lines of the selected table are drawn in lime.
const RelationEdge = ({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data }) => {
  // Tables stacked above each other link from the same side: bend the line outwards
  // so it doesn't run along the cards' edges.
  const sameSide = sourcePosition === targetPosition;
  const out = (sourcePosition === "left" ? -1 : 1) * (50 + Math.abs(targetY - sourceY) * 0.15);
  const [bezier] = getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition, curvature: 0.35 });
  const path = sameSide
    ? `M ${sourceX},${sourceY} C ${sourceX + out},${sourceY} ${targetX + out},${targetY} ${targetX},${targetY}`
    : bezier;
  const on = data?.highlighted ? "-on" : "";
  return (
    <BaseEdge
      id={id}
      path={path}
      markerStart={`url(#er-${data?.oneToOne ? "one" : "many"}${on})`}
      markerEnd={`url(#er-one${on})`}
      style={{ stroke: data?.highlighted ? "#4d7c0f" : "#a8a69c", strokeWidth: data?.highlighted ? 2 : 1.4 }}
    />
  );
};

// SVG markers used by RelationEdge; rendered once inside the canvas.
export const RelationMarkers = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <defs>
      {[
        ["", "#a8a69c", 1.4],
        ["-on", "#4d7c0f", 2],
      ].map(([suffix, color, width]) => (
        <g key={suffix || "off"}>
          {/* drawn for the end of a line; auto-start-reverse flips it for the start */}
          <marker id={`er-one${suffix}`} viewBox="0 0 20 20" refX="18" refY="10" markerWidth="20" markerHeight="20" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M11 4 V16" stroke={color} strokeWidth={width} fill="none" />
          </marker>
          <marker id={`er-many${suffix}`} viewBox="0 0 20 20" refX="18" refY="10" markerWidth="20" markerHeight="20" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
            <path d="M6 10 L18 3 M6 10 L18 17 M6 10 L18 10" stroke={color} strokeWidth={width} fill="none" />
          </marker>
        </g>
      ))}
    </defs>
  </svg>
);

export default RelationEdge;
