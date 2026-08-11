import { useState, useRef } from 'react';
import GridCanvas, { useDragHandle } from './GridCanvas';
import './BuildARectangleSim.css';

const UNIT = 36;
const GRID_COLS = 14;
const GRID_ROWS = 12;
const ORIGIN = { x: 1, y: 1 };

export default function GardenPlannerSim({ onComplete }) {
  // Random target (area or perimeter) generated on mount
  const targetRef = useRef(pickTarget());
  const { targetType, targetValue, character, objectName } = targetRef.current;

  const [length, setLength] = useState(4);
  const [width, setWidth] = useState(3);
  const [succeeded, setSucceeded] = useState(false);
  const svgRef = useRef(null);

  const area = length * width;
  const perimeter = 2 * (length + width);
  const currentValue = targetType === 'area' ? area : perimeter;
  const isMatch = currentValue === targetValue;

  const { handleMouseDown: dragLength } = useDragHandle(svgRef, UNIT, (svgX) => {
    const newLen = Math.min(Math.max(1, Math.round((svgX - ORIGIN.x * UNIT) / UNIT)), 12);
    setLength(newLen);
  });
  const { handleMouseDown: dragWidth } = useDragHandle(svgRef, UNIT, (_, svgY) => {
    const newW = Math.min(Math.max(1, Math.round((svgY - ORIGIN.y * UNIT) / UNIT)), 10);
    setWidth(newW);
  });

  function handleCheck() {
    if (isMatch && !succeeded) {
      setSucceeded(true);
      onComplete?.();
    }
  }

  function reset() {
    targetRef.current = pickTarget();
    setLength(4); setWidth(3); setSucceeded(false);
  }

  const rectX = ORIGIN.x * UNIT, rectY = ORIGIN.y * UNIT;
  const rectW = length * UNIT, rectH = width * UNIT;
  const lenHandleX = rectX + rectW, lenHandleY = rectY + rectH / 2;
  const widHandleX = rectX + rectW / 2, widHandleY = rectY + rectH;

  const tiles = [];
  for (let r = 0; r < width; r++)
    for (let c = 0; c < length; c++)
      tiles.push(<rect key={`${c},${r}`}
        x={(ORIGIN.x + c) * UNIT + 1} y={(ORIGIN.y + r) * UNIT + 1}
        width={UNIT - 2} height={UNIT - 2}
        fill={isMatch ? 'rgba(76,175,80,0.4)' : 'rgba(0,229,255,0.1)'}
        stroke={isMatch ? 'rgba(76,175,80,0.5)' : 'rgba(0,229,255,0.2)'}
        strokeWidth="0.5"
        style={{ transition: 'fill 0.2s' }}
      />);

  return (
    <div className="sim-panel">
      <div className="sim-header">
        <div className="sim-title">🌿 Garden Planner</div>
        <div className="sim-instruction">
          <strong>{character}</strong> needs a garden with a {targetType} of exactly <strong style={{ color: '#ffd54f' }}>{targetValue} {targetType === 'area' ? 'square units' : 'units'}</strong>.<br />
          Drag the handles to resize the <em>{objectName}</em> until the {targetType} matches!
        </div>
      </div>

      {/* Target vs current */}
      <div className="build-readouts">
        <div className="stat-badge">
          <div className="stat-badge-value" style={{ color: isMatch ? 'var(--green-light)' : 'var(--gold)' }}>
            {currentValue}
          </div>
          <div className="stat-badge-label">Current {targetType}</div>
        </div>
        <div className="stat-badge" style={{ opacity: 0.6 }}>
          <div className="stat-badge-value">{targetValue}</div>
          <div className="stat-badge-label">Target {targetType}</div>
        </div>
        <div className="stat-badge">
          <div className="stat-badge-value">{length}</div>
          <div className="stat-badge-label">Length</div>
        </div>
        <div className="stat-badge">
          <div className="stat-badge-value">{width}</div>
          <div className="stat-badge-label">Width</div>
        </div>
      </div>

      <div ref={svgRef}>
        <GridCanvas gridCols={GRID_COLS} gridRows={GRID_ROWS} unitSize={UNIT}>
          {tiles}
          <rect x={rectX} y={rectY} width={rectW} height={rectH}
            fill="none" stroke={isMatch ? '#4caf50' : 'rgba(0,229,255,0.6)'} strokeWidth="2.5"/>

          <text x={rectX + rectW / 2} y={rectY - 8}
            textAnchor="middle" fontFamily="Fredoka" fontSize="13" fontWeight="600" fill="#ffd54f">
            l = {length}
          </text>
          <text x={rectX - 8} y={rectY + rectH / 2}
            textAnchor="middle" fontFamily="Fredoka" fontSize="13" fontWeight="600" fill="#ffd54f"
            transform={`rotate(-90,${rectX - 8},${rectY + rectH / 2})`}>
            w = {width}
          </text>

          {/* Handles */}
          <g transform={`translate(${lenHandleX},${lenHandleY})`} style={{ cursor: 'ew-resize' }}
            onMouseDown={e => { e.stopPropagation(); dragLength(e); }}
            onTouchStart={e => { e.stopPropagation(); dragLength(e); }}
            role="slider" tabIndex={0}
            aria-label={`Length handle, current: ${length}`}
            aria-valuenow={length} aria-valuemin={1} aria-valuemax={12}
            onKeyDown={e => { if (e.key==='ArrowRight') setLength(l=>Math.min(12,l+1)); if (e.key==='ArrowLeft') setLength(l=>Math.max(1,l-1)); }}>
            <circle r="10" fill="#ffd54f" stroke="#1a1a2e" strokeWidth="2"/>
            <text y="4" textAnchor="middle" fontFamily="Fredoka" fontSize="11" fill="#1a1a2e" fontWeight="700">↔</text>
          </g>

          <g transform={`translate(${widHandleX},${widHandleY})`} style={{ cursor: 'ns-resize' }}
            onMouseDown={e => { e.stopPropagation(); dragWidth(e); }}
            onTouchStart={e => { e.stopPropagation(); dragWidth(e); }}
            role="slider" tabIndex={0}
            aria-label={`Width handle, current: ${width}`}
            aria-valuenow={width} aria-valuemin={1} aria-valuemax={10}
            onKeyDown={e => { if (e.key==='ArrowDown') setWidth(w=>Math.min(10,w+1)); if (e.key==='ArrowUp') setWidth(w=>Math.max(1,w-1)); }}>
            <circle r="10" fill="#ffd54f" stroke="#1a1a2e" strokeWidth="2"/>
            <text y="4" textAnchor="middle" fontFamily="Fredoka" fontSize="11" fill="#1a1a2e" fontWeight="700">↕</text>
          </g>

          {isMatch && (
            <text x={(GRID_COLS / 2) * UNIT} y={(ORIGIN.y + width + 0.7) * UNIT}
              textAnchor="middle" fontFamily="Fredoka" fontSize="15" fontWeight="700" fill="#4caf50">
              🎉 Perfect match! {targetType === 'area' ? `Area = ${area}` : `Perimeter = ${perimeter}`} ✓
            </text>
          )}
        </GridCanvas>
      </div>

      <div className="sim-controls">
        {!succeeded && (
          <button id="garden-check-btn" className="btn btn-green" onClick={handleCheck} disabled={!isMatch}>
            {isMatch ? '✅ Submit!' : `Keep adjusting... (${currentValue} ≠ ${targetValue})`}
          </button>
        )}
        <button className="btn btn-outline btn-sm sim-reset-btn" onClick={reset}>↺ New Challenge</button>
      </div>

      {succeeded && (
        <div className="tile-success animate-scale-in">
          🎉 Excellent! You built a {length}×{width} garden with {targetType === 'area' ? `Area = ${area} square units` : `Perimeter = ${perimeter} units`}!
        </div>
      )}
    </div>
  );
}

function pickTarget() {
  const characters = ['John','Priya','Ahmed','Emma','Kwame','Diego'];
  const objects = ['garden plot','carpet area','mural wall','sports field','flower bed'];
  const types = ['area','area','perimeter'];
  const char = characters[Math.floor(Math.random() * characters.length)];
  const obj = objects[Math.floor(Math.random() * objects.length)];
  const ttype = types[Math.floor(Math.random() * types.length)];
  // Pick a nice achievable target
  const areaTargets = [12, 15, 16, 18, 20, 24, 25, 30];
  const periTargets = [12, 14, 16, 18, 20, 22, 24, 28];
  const pool = ttype === 'area' ? areaTargets : periTargets;
  const val = pool[Math.floor(Math.random() * pool.length)];
  return { targetType: ttype, targetValue: val, character: char, objectName: obj };
}
