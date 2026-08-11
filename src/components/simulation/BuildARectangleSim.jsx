import { useState, useRef, useCallback } from 'react';
import GridCanvas, { useDragHandle } from './GridCanvas';
import './BuildARectangleSim.css';

const UNIT = 36;
const GRID_COLS = 14;
const GRID_ROWS = 12;
const MIN_DIM = 1;
const MAX_DIM = 12;
const ORIGIN = { x: 1, y: 1 };

export default function BuildARectangleSim({ onComplete, maxDim = 12 }) {
  const [length, setLength] = useState(6);
  const [width, setWidth] = useState(4);
  const svgRef = useRef(null);
  const [completed, setCompleted] = useState(false);

  const area = length * width;
  const perimeter = 2 * (length + width);

  // Drag length handle (right edge midpoint)
  const { handleMouseDown: dragLength } = useDragHandle(svgRef, UNIT, (svgX) => {
    const newLen = Math.min(Math.max(MIN_DIM, Math.round((svgX - ORIGIN.x * UNIT) / UNIT)), Math.min(MAX_DIM, maxDim));
    setLength(newLen);
  });

  // Drag width handle (bottom edge midpoint)
  const { handleMouseDown: dragWidth } = useDragHandle(svgRef, UNIT, (_, svgY) => {
    const newW = Math.min(Math.max(MIN_DIM, Math.round((svgY - ORIGIN.y * UNIT) / UNIT)), Math.min(MAX_DIM, maxDim));
    setWidth(newW);
  });

  // Keyboard nudge for handles
  function nudgeLength(delta) { setLength(l => Math.min(Math.max(MIN_DIM, l + delta), maxDim)); }
  function nudgeWidth(delta)  { setWidth(w => Math.min(Math.max(MIN_DIM, w + delta), maxDim)); }

  function handleComplete() {
    setCompleted(true);
    onComplete?.();
  }

  // Render tile fill inside rectangle
  const tiles = [];
  for (let r = 0; r < width; r++) {
    for (let c = 0; c < length; c++) {
      tiles.push(
        <rect
          key={`${c},${r}`}
          x={(ORIGIN.x + c) * UNIT + 1}
          y={(ORIGIN.y + r) * UNIT + 1}
          width={UNIT - 2} height={UNIT - 2}
          fill="rgba(76,175,80,0.22)"
          stroke="rgba(76,175,80,0.35)"
          strokeWidth="0.5"
        />
      );
    }
  }

  const rectX = ORIGIN.x * UNIT;
  const rectY = ORIGIN.y * UNIT;
  const rectW = length * UNIT;
  const rectH = width * UNIT;

  // Handle positions
  const lenHandleX = rectX + rectW;
  const lenHandleY = rectY + rectH / 2;
  const widHandleX = rectX + rectW / 2;
  const widHandleY = rectY + rectH;

  return (
    <div className="build-sim sim-panel">
      {/* Header */}
      <div className="sim-header">
        <div className="sim-title">🔧 Build-a-Rectangle</div>
        <div className="sim-instruction">
          Drag the <span style={{ color: '#ffd54f', fontWeight: 700 }}>yellow handles</span> to resize the rectangle.
          Watch Area and Perimeter update live!
        </div>
      </div>

      {/* Live readouts */}
      <div className="build-readouts" aria-live="polite" aria-label="Rectangle measurements">
        <div className="stat-badge">
          <div className="stat-badge-value">{length}</div>
          <div className="stat-badge-label">Length</div>
        </div>
        <div className="stat-badge">
          <div className="stat-badge-value">{width}</div>
          <div className="stat-badge-label">Width</div>
        </div>
        <div className="stat-badge" style={{ '--color': '#4caf50' }}>
          <div className="stat-badge-value" style={{ color: 'var(--green-light)' }}>{area}</div>
          <div className="stat-badge-label">Area (sq units)</div>
        </div>
        <div className="stat-badge" style={{ '--color': '#ffc107' }}>
          <div className="stat-badge-value" style={{ color: 'var(--gold)' }}>{perimeter}</div>
          <div className="stat-badge-label">Perimeter (units)</div>
        </div>
      </div>

      {/* Grid */}
      <div ref={svgRef} style={{ position: 'relative' }}>
        <GridCanvas gridCols={GRID_COLS} gridRows={GRID_ROWS} unitSize={UNIT}>
          {/* Tile fill */}
          {tiles}

          {/* Rectangle stroke */}
          <rect x={rectX} y={rectY} width={rectW} height={rectH}
            fill="none" stroke="rgba(0,229,255,0.6)" strokeWidth="2.5"/>

          {/* Perimeter dashed outline */}
          <rect x={rectX} y={rectY} width={rectW} height={rectH}
            fill="none" stroke="#ffc107" strokeWidth="2" strokeDasharray="6 4" opacity="0.6"/>

          {/* Length dimension line */}
          <text x={rectX + rectW / 2} y={rectY - 8}
            textAnchor="middle" fontFamily="Fredoka" fontSize="14" fontWeight="600" fill="#ffd54f">
            l = {length} units
          </text>

          {/* Width dimension line */}
          <text
            x={rectX - 8} y={rectY + rectH / 2}
            textAnchor="middle" fontFamily="Fredoka" fontSize="14" fontWeight="600" fill="#ffd54f"
            transform={`rotate(-90,${rectX - 8},${rectY + rectH / 2})`}
          >
            w = {width} units
          </text>

          {/* Formula live labels */}
          <text x={rectX + rectW / 2} y={rectY + rectH / 2 - 10}
            textAnchor="middle" fontFamily="Fredoka" fontSize="13" fontWeight="700" fill="#81c784">
            A = {length}×{width} = {area}
          </text>
          <text x={rectX + rectW / 2} y={rectY + rectH / 2 + 10}
            textAnchor="middle" fontFamily="Nunito" fontSize="11" fontWeight="600" fill="rgba(255,193,7,0.8)">
            P = 2({length}+{width}) = {perimeter}
          </text>

          {/* Length handle (right edge) */}
          <g
            transform={`translate(${lenHandleX},${lenHandleY})`}
            style={{ cursor: 'ew-resize' }}
            onMouseDown={(e) => { e.stopPropagation(); dragLength(e); }}
            onTouchStart={(e) => { e.stopPropagation(); dragLength(e); }}
            role="slider"
            aria-label={`Rectangle length, currently ${length} units`}
            aria-valuemin={MIN_DIM}
            aria-valuemax={MAX_DIM}
            aria-valuenow={length}
            tabIndex={0}
            onKeyDown={e => {
              if (e.key === 'ArrowRight') nudgeLength(1);
              if (e.key === 'ArrowLeft') nudgeLength(-1);
            }}
          >
            <circle cx="0" cy="0" r="10" fill="#ffd54f" stroke="#1a1a2e" strokeWidth="2"/>
            <text x="0" y="5" textAnchor="middle" fontFamily="Fredoka" fontSize="12" fill="#1a1a2e" fontWeight="700">↔</text>
          </g>

          {/* Width handle (bottom edge) */}
          <g
            transform={`translate(${widHandleX},${widHandleY})`}
            style={{ cursor: 'ns-resize' }}
            onMouseDown={(e) => { e.stopPropagation(); dragWidth(e); }}
            onTouchStart={(e) => { e.stopPropagation(); dragWidth(e); }}
            role="slider"
            aria-label={`Rectangle width, currently ${width} units`}
            aria-valuemin={MIN_DIM}
            aria-valuemax={MAX_DIM}
            aria-valuenow={width}
            tabIndex={0}
            onKeyDown={e => {
              if (e.key === 'ArrowDown') nudgeWidth(1);
              if (e.key === 'ArrowUp') nudgeWidth(-1);
            }}
          >
            <circle cx="0" cy="0" r="10" fill="#ffd54f" stroke="#1a1a2e" strokeWidth="2"/>
            <text x="0" y="5" textAnchor="middle" fontFamily="Fredoka" fontSize="12" fill="#1a1a2e" fontWeight="700">↕</text>
          </g>
        </GridCanvas>
      </div>

      {/* Formula summary */}
      <div className="build-formula-bar">
        <div className="build-formula-item build-formula-item--area">
          <span className="build-formula-label">Area = l × w</span>
          <span className="build-formula-val">{length} × {width} = <strong>{area} sq units</strong></span>
        </div>
        <div className="build-formula-item build-formula-item--perimeter">
          <span className="build-formula-label">Perimeter = 2(l+w)</span>
          <span className="build-formula-val">2({length}+{width}) = <strong>{perimeter} units</strong></span>
        </div>
      </div>

      {!completed && (
        <div className="sim-cta">
          <button id="build-complete-btn" className="btn btn-green" onClick={handleComplete}>
            ✅ I understand the formulas!
          </button>
        </div>
      )}
    </div>
  );
}
