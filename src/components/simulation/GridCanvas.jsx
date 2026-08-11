import { useRef, useCallback } from 'react';
import './GridCanvas.css';

/**
 * GridCanvas — shared SVG grid primitive for all simulations.
 * Props:
 *   gridCols, gridRows: grid dimensions in unit squares
 *   unitSize: px size of each unit square
 *   children: SVG children rendered on top of the grid
 *   onGridClick(col, row): callback when user clicks a grid cell
 *   className: additional class names
 */
export default function GridCanvas({
  gridCols = 10,
  gridRows = 10,
  unitSize = 36,
  children,
  onGridClick,
  className = '',
  style = {}
}) {
  const svgRef = useRef(null);
  const svgW = gridCols * unitSize;
  const svgH = gridRows * unitSize;

  const handleClick = useCallback((e) => {
    if (!onGridClick) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = svgW / rect.width;
    const scaleY = svgH / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const col = Math.floor(x / unitSize);
    const row = Math.floor(y / unitSize);
    if (col >= 0 && col < gridCols && row >= 0 && row < gridRows) {
      onGridClick(col, row);
    }
  }, [onGridClick, unitSize, gridCols, gridRows, svgW, svgH]);

  const handleTouch = useCallback((e) => {
    if (!onGridClick) return;
    e.preventDefault();
    const touch = e.touches[0];
    const svg = svgRef.current;
    if (!svg || !touch) return;
    const rect = svg.getBoundingClientRect();
    const scaleX = svgW / rect.width;
    const scaleY = svgH / rect.height;
    const x = (touch.clientX - rect.left) * scaleX;
    const y = (touch.clientY - rect.top) * scaleY;
    const col = Math.floor(x / unitSize);
    const row = Math.floor(y / unitSize);
    if (col >= 0 && col < gridCols && row >= 0 && row < gridRows) {
      onGridClick(col, row);
    }
  }, [onGridClick, unitSize, gridCols, gridRows, svgW, svgH]);

  return (
    <div className={`grid-canvas-wrapper ${className}`} style={style}>
      <svg
        ref={svgRef}
        className="grid-canvas-svg"
        viewBox={`0 0 ${svgW} ${svgH}`}
        width="100%"
        aria-label="Interactive grid"
        role="img"
        onClick={handleClick}
        onTouchStart={handleTouch}
        style={{ touchAction: 'none' }}
      >
        {/* Grid pattern */}
        <defs>
          <pattern id="unitGrid" width={unitSize} height={unitSize} patternUnits="userSpaceOnUse">
            <rect width={unitSize} height={unitSize} fill="none" stroke="rgba(0,229,255,0.18)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width={svgW} height={svgH} fill="rgba(10,10,46,0.6)" aria-hidden="true"/>
        <rect width={svgW} height={svgH} fill="url(#unitGrid)" aria-hidden="true"/>

        {/* Outer border */}
        <rect x="0.5" y="0.5" width={svgW - 1} height={svgH - 1}
          fill="none" stroke="rgba(0,229,255,0.3)" strokeWidth="1"/>

        {children}
      </svg>
    </div>
  );
}

/**
 * useDragHandle — hook for draggable SVG handles
 * Returns { handleMouseDown } and the raw SVG coordinates are emitted via onDrag(svgX, svgY)
 */
export function useDragHandle(svgRef, unitSize, onDrag) {
  function handleMouseDown(e) {
    e.preventDefault();
    let svg = svgRef.current;
    if (!svg) return;
    if (svg.tagName !== 'svg' && svg.tagName !== 'SVG') {
      svg = svg.querySelector('svg');
    }
    if (!svg) return;

    function onMove(ev) {
      const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
      const rect = svg.getBoundingClientRect();
      const viewBox = svg.viewBox.baseVal;
      const scaleX = viewBox.width / rect.width;
      const scaleY = viewBox.height / rect.height;
      const svgX = (clientX - rect.left) * scaleX;
      const svgY = (clientY - rect.top) * scaleY;
      // Snap to grid
      const snapX = Math.round(svgX / unitSize) * unitSize;
      const snapY = Math.round(svgY / unitSize) * unitSize;
      onDrag(snapX, snapY);
    }

    function onUp() {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
  }

  return { handleMouseDown };
}
