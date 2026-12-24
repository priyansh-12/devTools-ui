import { useRef, useState } from "react";
import styles from "./hitsDialog.module.css";

const KEY_STEP = 24; // px moved by one arrow key press

// A vertical line the user drags (or moves with the arrow keys) to change the width of `targetRef`.
// edge "right": the line is on the target's right side. edge "left": on its left side.
const ResizeHandle = ({ targetRef, edge, label, width, min, getMax, onChange, onReset }) => {
  const drag = useRef(null); // { x, width } where the drag started
  const [dragging, setDragging] = useState(false);
  const direction = edge === "right" ? 1 : -1;

  const currentWidth = () => targetRef.current.getBoundingClientRect().width;
  const resize = (next) => onChange(Math.round(Math.max(min, Math.min(getMax(), next))));

  const onPointerDown = (event) => {
    if (event.button !== 0) return;
    event.preventDefault(); // don't select text while dragging
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, width: currentWidth() };
    setDragging(true);
  };

  const onPointerMove = (event) => {
    if (!drag.current) return;
    resize(drag.current.width + (event.clientX - drag.current.x) * direction);
  };

  const stop = () => {
    drag.current = null;
    setDragging(false);
  };

  const onKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    resize(currentWidth() + (event.key === "ArrowRight" ? KEY_STEP : -KEY_STEP) * direction);
  };

  return (
    <div
      className={`${styles.resizer} ${edge === "right" ? styles.resizerRight : styles.resizerLeft} ${dragging ? styles.resizing : ""}`}
      role="separator"
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={width}
      aria-valuemin={min}
      tabIndex={0}
      title="Drag to resize, double-click to reset"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={stop}
      onPointerCancel={stop}
      onLostPointerCapture={stop}
      onDoubleClick={onReset}
      onKeyDown={onKeyDown}
    />
  );
};

export default ResizeHandle;
