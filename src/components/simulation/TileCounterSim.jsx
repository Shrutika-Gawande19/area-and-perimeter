import { useState } from 'react';
import GridCanvas from './GridCanvas';
import './TileCounterSim.css';

const RECT = { x: 1, y: 1, w: 5, h: 4 };
const TOTAL_TILES = RECT.w * RECT.h;
const UNIT = 44;
const GRID_COLS = RECT.x + RECT.w + 2;
const GRID_ROWS = RECT.y + RECT.h + 2;

function makeTileKey(col, row) { return `${col},${row}`; }

export default function TileCounterSim({ onComplete }) {
  const [painted, setPainted] = useState(new Set());
  const [done, setDone] = useState(false);

  // All cells inside the rectangle
  const insideCells = [];
  for (let r = RECT.y; r < RECT.y + RECT.h; r++) {
    for (let c = RECT.x; c < RECT.x + RECT.w; c++) {
      insideCells.push({ col: c, row: r, key: makeTileKey(c, r) });
    }
  }

  function handleGridClick(col, row) {
    if (done) return;
    // Only allow painting cells inside the rectangle
    if (col < RECT.x || col >= RECT.x + RECT.w || row < RECT.y || row >= RECT.y + RECT.h) return;
    const key = makeTileKey(col, row);
    setPainted(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key); else next.add(key);
      if (next.size === TOTAL_TILES) {
        setDone(true);
        setTimeout(() => onComplete?.(), 1200);
      }
      return next;
    });
  }

  function handlePaintAll() {
    const all = new Set(insideCells.map(c => c.key));
    setPainted(all);
    setDone(true);
    setTimeout(() => onComplete?.(), 800);
  }

  function reset() {
    setPainted(new Set());
    setDone(false);
  }

  return (
    <div className="tile-sim sim-panel">
      {/* Header */}
      <div className="sim-header">
        <div className="sim-title">🟦 Tile Counter</div>
        <div className="sim-instruction">
          Click inside the rectangle to paint each unit tile.<br />
          Count how many tiles fill the space — that's the Area!
        </div>
      </div>

      {/* Counter */}
      <div className="tile-counter">
        <div className="tile-counter-value" aria-live="polite">
          <span className="tile-counter-num">{painted.size}</span>
          <span className="tile-counter-sep"> / </span>
          <span className="tile-counter-total">{TOTAL_TILES}</span>
        </div>
        <div className="tile-counter-label">tiles painted</div>
        <div className="progress-bar-track" style={{ marginTop: 8, maxWidth: 300 }}>
          <div className="progress-bar-fill" style={{ width: `${(painted.size / TOTAL_TILES) * 100}%`, background: 'linear-gradient(90deg, #4caf50, #81c784)' }}/>
        </div>
      </div>

      {/* Grid */}
      <GridCanvas gridCols={GRID_COLS} gridRows={GRID_ROWS} unitSize={UNIT} onGridClick={handleGridClick}>
        {/* Rectangle outline */}
        <rect
          x={RECT.x * UNIT} y={RECT.y * UNIT}
          width={RECT.w * UNIT} height={RECT.h * UNIT}
          fill="none" stroke="#4caf50" strokeWidth="2.5"
        />

        {/* Tile cells */}
        {insideCells.map(cell => (
          <rect
            key={cell.key}
            x={cell.col * UNIT + 1} y={cell.row * UNIT + 1}
            width={UNIT - 2} height={UNIT - 2}
            fill={painted.has(cell.key) ? 'rgba(76,175,80,0.55)' : 'rgba(76,175,80,0.06)'}
            stroke={painted.has(cell.key) ? '#4caf50' : 'rgba(76,175,80,0.2)'}
            strokeWidth="1"
            style={{ cursor: 'pointer', transition: 'fill 0.15s ease' }}
          />
        ))}

        {/* Dimension labels */}
        <text x={(RECT.x + RECT.w / 2) * UNIT} y={(RECT.y - 0.3) * UNIT}
          textAnchor="middle" fontFamily="Nunito" fontSize="12" fontWeight="700" fill="#81c784">
          {RECT.w} units
        </text>
        <text x={(RECT.x - 0.15) * UNIT} y={(RECT.y + RECT.h / 2) * UNIT + 4}
          textAnchor="middle" fontFamily="Nunito" fontSize="12" fontWeight="700" fill="#81c784"
          transform={`rotate(-90,${(RECT.x - 0.15) * UNIT},${(RECT.y + RECT.h / 2) * UNIT + 4})`}>
          {RECT.h} units
        </text>

        {/* Completion celebration */}
        {done && (
          <>
            <rect x={RECT.x * UNIT} y={RECT.y * UNIT}
              width={RECT.w * UNIT} height={RECT.h * UNIT}
              fill="rgba(76,175,80,0.2)"
            />
            <text x={(RECT.x + RECT.w / 2) * UNIT} y={(RECT.y + RECT.h / 2) * UNIT + 6}
              textAnchor="middle" fontFamily="Fredoka" fontSize="18" fontWeight="700" fill="#4caf50">
              Area = {TOTAL_TILES} sq units! 🎉
            </text>
          </>
        )}
      </GridCanvas>

      <div className="sim-controls">
        <button className="btn btn-green btn-sm" onClick={handlePaintAll} disabled={done}>
          Fill All Tiles ✨
        </button>
        <button className="btn btn-outline btn-sm sim-reset-btn" onClick={reset}>
          ↺ Reset
        </button>
      </div>

      {done && (
        <div className="tile-success animate-scale-in">
          🎉 You've covered all <strong>{TOTAL_TILES}</strong> unit squares — that's the <strong>Area = {RECT.w} × {RECT.h} = {TOTAL_TILES} square units!</strong>
        </div>
      )}
    </div>
  );
}
