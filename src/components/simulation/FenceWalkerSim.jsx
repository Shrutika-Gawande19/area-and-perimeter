import { useState, useCallback } from 'react';
import GridCanvas from './GridCanvas';
import './FenceWalkerSim.css';

// Fixed rectangle for the perimeter demo
const RECT = { x: 1, y: 1, w: 6, h: 4 };
const EDGES = [
  { id: 'top',    label: `Top (${RECT.w} units)`,    length: RECT.w },
  { id: 'right',  label: `Right (${RECT.h} units)`,  length: RECT.h },
  { id: 'bottom', label: `Bottom (${RECT.w} units)`, length: RECT.w },
  { id: 'left',   label: `Left (${RECT.h} units)`,   length: RECT.h }
];
const TOTAL_PERIMETER = 2 * (RECT.w + RECT.h);

const UNIT = 44;
const GRID_COLS = RECT.x + RECT.w + 2;
const GRID_ROWS = RECT.y + RECT.h + 2;

// Character positions along each edge (as SVG coordinates)
function getCharPos(completedEdges) {
  const n = completedEdges.length;
  const x0 = RECT.x * UNIT, y0 = RECT.y * UNIT;
  const x1 = (RECT.x + RECT.w) * UNIT, y1 = (RECT.y + RECT.h) * UNIT;
  if (n === 0) return { x: x0, y: y0 };
  if (n === 1) return { x: x1, y: y0 };
  if (n === 2) return { x: x1, y: y1 };
  if (n === 3) return { x: x0, y: y1 };
  return { x: x0, y: y0 };
}

export default function FenceWalkerSim({ onComplete }) {
  const [completedEdges, setCompletedEdges] = useState([]);
  const [done, setDone] = useState(false);

  const runningTotal = completedEdges.reduce((sum, id) => {
    const edge = EDGES.find(e => e.id === id);
    return sum + (edge?.length || 0);
  }, 0);

  const nextEdge = EDGES.find(e => !completedEdges.includes(e.id));

  function handleEdgeClick(edgeId) {
    if (completedEdges.includes(edgeId)) return;
    if (nextEdge?.id !== edgeId) return; // must go in order
    const newCompleted = [...completedEdges, edgeId];
    setCompletedEdges(newCompleted);
    if (newCompleted.length === EDGES.length) {
      setDone(true);
      setTimeout(() => onComplete?.(), 800);
    }
  }

  function reset() {
    setCompletedEdges([]);
    setDone(false);
  }

  const charPos = getCharPos(completedEdges);

  // Edge click areas (invisible wide hit targets on top of visible strokes)
  const edgeHitAreas = [
    { id: 'top',    x1: RECT.x, y1: RECT.y,          x2: RECT.x + RECT.w, y2: RECT.y },
    { id: 'right',  x1: RECT.x + RECT.w, y1: RECT.y, x2: RECT.x + RECT.w, y2: RECT.y + RECT.h },
    { id: 'bottom', x1: RECT.x, y1: RECT.y + RECT.h, x2: RECT.x + RECT.w, y2: RECT.y + RECT.h },
    { id: 'left',   x1: RECT.x, y1: RECT.y,           x2: RECT.x,          y2: RECT.y + RECT.h }
  ];

  return (
    <div className="fence-sim sim-panel">
      {/* Header */}
      <div className="sim-header">
        <div className="sim-title">🚧 Fence Walker</div>
        <div className="sim-instruction">
          Click each side of the garden <strong>in order</strong> to walk the fence!
          <br />Click: {nextEdge ? <span className="sim-highlight">{nextEdge.label}</span> : '✅ All done!'}
        </div>
      </div>

      {/* Fence meter */}
      <div className="fence-meter">
        <div className="fence-meter-label">Fence used so far:</div>
        <div className="fence-meter-value" aria-live="polite">
          <span className="fence-meter-num">{runningTotal}</span>
          <span className="fence-meter-unit"> / {TOTAL_PERIMETER} units</span>
        </div>
        <div className="progress-bar-track" style={{ marginTop: 6 }}>
          <div className="progress-bar-fill" style={{ width: `${(runningTotal / TOTAL_PERIMETER) * 100}%` }}/>
        </div>
      </div>

      {/* Grid */}
      <GridCanvas gridCols={GRID_COLS} gridRows={GRID_ROWS} unitSize={UNIT}>
        {/* Area fill */}
        <rect
          x={RECT.x * UNIT} y={RECT.y * UNIT}
          width={RECT.w * UNIT} height={RECT.h * UNIT}
          fill="rgba(76,175,80,0.08)"
        />

        {/* Rectangle outline (dim base) */}
        <rect
          x={RECT.x * UNIT} y={RECT.y * UNIT}
          width={RECT.w * UNIT} height={RECT.h * UNIT}
          fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2"
        />

        {/* Edge hit targets + highlighted edges */}
        {edgeHitAreas.map(edge => {
          const isDone = completedEdges.includes(edge.id);
          const isNext = nextEdge?.id === edge.id;
          return (
            <g key={edge.id}>
              <line
                x1={edge.x1 * UNIT} y1={edge.y1 * UNIT}
                x2={edge.x2 * UNIT} y2={edge.y2 * UNIT}
                stroke={isDone ? '#ffc107' : isNext ? 'rgba(255,193,7,0.4)' : 'transparent'}
                strokeWidth={isDone ? 5 : 3}
                strokeLinecap="round"
              />
              {/* Invisible wide hit area */}
              <line
                x1={edge.x1 * UNIT} y1={edge.y1 * UNIT}
                x2={edge.x2 * UNIT} y2={edge.y2 * UNIT}
                stroke="transparent"
                strokeWidth="20"
                style={{ cursor: isNext && !done ? 'pointer' : 'default' }}
                onClick={() => !done && handleEdgeClick(edge.id)}
                role="button"
                aria-label={`Click ${edge.id} edge`}
                tabIndex={isNext ? 0 : -1}
                onKeyDown={e => e.key === 'Enter' && !done && handleEdgeClick(edge.id)}
              />
            </g>
          );
        })}

        {/* Dimension labels */}
        <text x={(RECT.x + RECT.w / 2) * UNIT} y={(RECT.y - 0.35) * UNIT}
          textAnchor="middle" fontFamily="Nunito" fontSize="12" fontWeight="700" fill="#ffd54f">
          {RECT.w} units
        </text>
        <text x={(RECT.x + RECT.w + 0.15) * UNIT} y={(RECT.y + RECT.h / 2) * UNIT}
          textAnchor="start" fontFamily="Nunito" fontSize="12" fontWeight="700" fill="#ffd54f"
          transform={`rotate(90,${(RECT.x + RECT.w + 0.15) * UNIT},${(RECT.y + RECT.h / 2) * UNIT})`}>
          {RECT.h} units
        </text>

        {/* Walking character */}
        <g transform={`translate(${charPos.x},${charPos.y})`} style={{ transition: 'transform 0.5s ease' }}>
          <circle cx="0" cy="-18" r="8" fill="#ffc107"/>
          <line x1="0" y1="-10" x2="0" y2="6" stroke="#ffc107" strokeWidth="2.5"/>
          <line x1="0" y1="-2" x2="-8" y2="4" stroke="#ffc107" strokeWidth="2"/>
          <line x1="0" y1="-2" x2="8" y2="4" stroke="#ffc107" strokeWidth="2"/>
          <line x1="-4" y1="6" x2="-4" y2="14" stroke="#ffc107" strokeWidth="2"/>
          <line x1="4" y1="6" x2="4" y2="14" stroke="#ffc107" strokeWidth="2"/>
        </g>

        {done && (
          <text x={(GRID_COLS / 2) * UNIT} y={(GRID_ROWS - 0.3) * UNIT}
            textAnchor="middle" fontFamily="Fredoka" fontSize="16" fontWeight="700" fill="#4caf50">
            🎉 Perimeter = {TOTAL_PERIMETER} units!
          </text>
        )}
      </GridCanvas>

      {/* Edge checklist */}
      <div className="fence-edges" role="list" aria-label="Fence segments">
        {EDGES.map((edge, i) => (
          <div
            key={edge.id}
            role="listitem"
            className={`fence-edge-item ${completedEdges.includes(edge.id) ? 'done' : ''}`}
          >
            <span className="fence-edge-check">{completedEdges.includes(edge.id) ? '✓' : (i + 1)}</span>
            <span>{edge.label}</span>
          </div>
        ))}
      </div>

      <button className="btn btn-outline btn-sm sim-reset-btn" onClick={reset} aria-label="Reset simulation">
        ↺ Reset
      </button>
    </div>
  );
}
