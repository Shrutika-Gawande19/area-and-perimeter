import { useState, useRef, useEffect } from 'react';
import GridCanvas, { useDragHandle } from '../../simulation/GridCanvas';
import { narrate, stopNarration } from '../../../utils/audio';
import { simulateStation1Intro, simulateStation1Complete, simulateStation1RoundCheer } from '../../../utils/narration';
import '../SimulatePhase.css';

const UNIT = 40;
const GRID_COLS = 12;
const GRID_ROWS = 10;
const ORIGIN = { x: 1, y: 1 };

const LEVELS = [
  { targetArea: 6, animal: '🐔', name: 'Chicken', maxFence: 10, targetFence: 10 },
  { targetArea: 12, animal: '🐑', name: 'Sheep', maxFence: 16, targetFence: 14 },
  { targetArea: 24, animal: '🐄', name: 'Cow', maxFence: 22, targetFence: 20 },
];

export default function FenceTheFarm({ onComplete, voiceEnabled }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [length, setLength] = useState(3);
  const [width, setWidth] = useState(2);
  const svgRef = useRef(null);

  useEffect(() => {
    stopNarration();
    if (voiceEnabled) {
      narrate(simulateStation1Intro(), true);
    }
    return () => stopNarration();
  }, [voiceEnabled, levelIdx]);

  const level = LEVELS[levelIdx];
  const area = length * width;
  const perimeter = 2 * (length + width);

  const { handleMouseDown: dragCorner } = useDragHandle(svgRef, UNIT, (svgX, svgY) => {
    const newLen = Math.min(Math.max(1, Math.round((svgX - ORIGIN.x * UNIT) / UNIT)), 10);
    const newWid = Math.min(Math.max(1, Math.round((svgY - ORIGIN.y * UNIT) / UNIT)), 8);
    if (newLen !== length || newWid !== width) {
      setLength(newLen);
      setWidth(newWid);
    }
  });

  const rectX = ORIGIN.x * UNIT, rectY = ORIGIN.y * UNIT;
  const rectW = length * UNIT, rectH = width * UNIT;
  const cornerX = rectX + rectW, cornerY = rectY + rectH;

  const handleSubmit = () => {
    if (area === level.targetArea) {
      stopNarration();
      if (levelIdx < LEVELS.length - 1) {
        // Play round cheer, then after it's done start the next level intro
        if (voiceEnabled) {
          narrate(simulateStation1RoundCheer(), true).then(() => {
            narrate(simulateStation1Intro(), true);
          });
        }
        setLevelIdx(levelIdx + 1);
        setLength(3);
        setWidth(2);
      } else {
        if (voiceEnabled) narrate(simulateStation1Complete(), true);
        onComplete();
      }
    }
  };

  const isAreaCorrect = area === level.targetArea;
  const efficiency = perimeter <= level.targetFence ? '⭐⭐⭐' : perimeter <= level.maxFence ? '⭐⭐' : '⭐';

  return (
    <div className="simulate-phase">
      <div className="sim-header" style={{ marginBottom: '10px' }}>
        <h2 className="sim-title" style={{ color: '#4caf50' }}>🚜 Fence the Farm</h2>
        <p className="sim-instruction" style={{ margin: '5px 0' }}>
          Level {levelIdx + 1}: Build a pen for the {level.name} with exactly <strong>{level.targetArea} sq. units</strong> of grass using the <strong>LEAST</strong> fence possible!
        </p>
      </div>

      <div className="sim-layout" style={{ gap: '20px', alignItems: 'center' }}>
        <div className="sim-canvas-area" ref={svgRef} style={{ background: '#1e3a2f', borderColor: '#4caf50' }}>
          <GridCanvas gridCols={GRID_COLS} gridRows={GRID_ROWS} unitSize={UNIT}>
            {/* Draw Grass Tiles (Area) */}
            {Array.from({ length: width }).map((_, r) => 
              Array.from({ length: length }).map((_, c) => (
                <rect key={`grass-${r}-${c}`}
                  x={(ORIGIN.x + c) * UNIT + 1} y={(ORIGIN.y + r) * UNIT + 1}
                  width={UNIT - 2} height={UNIT - 2}
                  fill="rgba(76, 175, 80, 0.5)" stroke="rgba(76, 175, 80, 0.8)"
                />
              ))
            )}

            {/* Draw Fence (Perimeter) */}
            <rect x={rectX} y={rectY} width={rectW} height={rectH}
              fill="none" stroke="#d7ccc8" strokeWidth="6" strokeDasharray="10 5" />
            
            {/* Animal in the middle */}
            <text x={rectX + rectW / 2} y={rectY + rectH / 2 + 15} textAnchor="middle" fontSize="40">
              {level.animal}
            </text>

            {/* Corner Drag Handle */}
            <g transform={`translate(${cornerX},${cornerY})`} style={{ cursor: 'nwse-resize' }}
              onMouseDown={dragCorner} onTouchStart={dragCorner}>
              <circle r="14" fill="#ff9800" stroke="#fff" strokeWidth="3"/>
              <text y="5" textAnchor="middle" fontSize="14" fill="#000">⤡</text>
            </g>
          </GridCanvas>
        </div>

        <div className="sim-panel" style={{ minWidth: '300px' }}>
          <div className="sim-card" style={{ background: 'rgba(76, 175, 80, 0.15)', borderColor: '#4caf50' }}>
            <h3 style={{ color: '#81c784' }}>🟩 Area (Grass)</h3>
            <div className="sim-card-val" style={{ color: isAreaCorrect ? '#4caf50' : '#fff' }}>
              {area} / {level.targetArea} sq. units
            </div>
            {isAreaCorrect && <p style={{ color: '#4caf50', margin: 0 }}>Target reached! ✅</p>}
          </div>

          <div className="sim-card" style={{ background: 'rgba(255, 152, 0, 0.15)', borderColor: '#ff9800' }}>
            <h3 style={{ color: '#ffcc80' }}>🚧 Perimeter (Fence)</h3>
            <div className="sim-card-val" style={{ color: '#fff' }}>
              {perimeter} segments
            </div>
            {isAreaCorrect && (
              <p style={{ color: '#ffb74d', margin: 0 }}>
                Efficiency: {efficiency}
              </p>
            )}
          </div>

          <button 
            className="btn btn-primary"
            style={{ width: '100%', padding: '15px', fontSize: '1.2rem', marginTop: '10px', background: isAreaCorrect ? '#4caf50' : '#555', cursor: isAreaCorrect ? 'pointer' : 'not-allowed' }}
            onClick={handleSubmit}
            disabled={!isAreaCorrect}
          >
            {isAreaCorrect ? (levelIdx < LEVELS.length - 1 ? 'Next Level ➔' : 'Finish Station ✨') : 'Match the Target Area!'}
          </button>
        </div>
      </div>
    </div>
  );
}
