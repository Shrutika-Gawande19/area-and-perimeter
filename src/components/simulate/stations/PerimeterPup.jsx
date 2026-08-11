import { useState, useEffect, useRef } from 'react';
import { narrate, stopNarration } from '../../../utils/audio';
import { simulateStation2Intro, simulateStation2Complete, simulateStation2RoundCheer } from '../../../utils/narration';
import '../SimulatePhase.css';

const UNIT = 40;
const SHAPES = [
  { 
    id: 'rect', 
    name: 'The Big Yard', 
    width: 6, height: 4, 
    area: 24, perimeter: 20,
    path: 'M 0 0 L 240 0 L 240 160 L 0 160 Z',
    tiles: Array.from({length: 4}).flatMap((_, r) => Array.from({length: 6}).map((_, c) => ({x: c, y: r})))
  },
  { 
    id: 'lshape', 
    name: 'The L-Pen', 
    width: 5, height: 5, 
    area: 16, perimeter: 20,
    // 5x5 L-shape: Top part 2x5, right part 3x2 -> wait, let's do simple: 2 wide by 5 high, plus 3 wide by 2 high sticking out right
    // Path: 0,0 -> 80,0 -> 80,120 -> 200,120 -> 200,200 -> 0,200 Z
    path: 'M 0 0 L 80 0 L 80 120 L 200 120 L 200 200 L 0 200 Z',
    tiles: [
      ...Array.from({length: 3}).flatMap((_, r) => Array.from({length: 2}).map((_, c) => ({x: c, y: r}))),
      ...Array.from({length: 2}).flatMap((_, r) => Array.from({length: 5}).map((_, c) => ({x: c, y: r + 3})))
    ]
  },
  { 
    id: 'ushape', 
    name: 'The U-Turn', 
    width: 6, height: 4, 
    area: 20, perimeter: 24,
    // 6x4 U-shape: left 2x4, right 2x4, bottom middle 2x2.
    // Path: 0,0 -> 80,0 -> 80,80 -> 160,80 -> 160,0 -> 240,0 -> 240,160 -> 0,160 Z
    path: 'M 0 0 L 80 0 L 80 80 L 160 80 L 160 0 L 240 0 L 240 160 L 0 160 Z',
    tiles: [
      ...Array.from({length: 4}).flatMap((_, r) => Array.from({length: 2}).map((_, c) => ({x: c, y: r}))),
      ...Array.from({length: 2}).flatMap((_, r) => Array.from({length: 2}).map((_, c) => ({x: c + 2, y: r + 2}))),
      ...Array.from({length: 4}).flatMap((_, r) => Array.from({length: 2}).map((_, c) => ({x: c + 4, y: r})))
    ]
  }
];

export default function PerimeterPup({ onComplete, voiceEnabled }) {
  const [shapeIdx, setShapeIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [guessType, setGuessType] = useState(null); // 'perimeter' or 'area'
  const [mode, setMode] = useState('guess'); // 'guess', 'walking', 'painting', 'done'
  
  const [paws, setPaws] = useState(0);
  const [paint, setPaint] = useState(0);

  const shape = SHAPES[shapeIdx];
  const pathRef = useRef(null);

  useEffect(() => {
    stopNarration();
    if (voiceEnabled) {
      narrate(simulateStation2Intro(), true);
    }
    return () => stopNarration();
  }, [voiceEnabled, shapeIdx]);

  useEffect(() => {
    // Reset state when shape changes
    setMode('guess');
    setGuess('');
    setGuessType(null);
    setPaws(0);
    setPaint(0);
  }, [shapeIdx]);

  useEffect(() => {
    if (mode === 'walking') {
      let count = 0;
      const interval = setInterval(() => {
        count++;
        setPaws(count);
        if (count >= shape.perimeter) {
          clearInterval(interval);
          setMode('done_walk');
          // Cheer after walk completes
          if (voiceEnabled) {
            setTimeout(() => narrate(simulateStation2RoundCheer(), true), 300);
          }
        }
      }, 100);
      return () => clearInterval(interval);
    }
    if (mode === 'painting') {
      let count = 0;
      const interval = setInterval(() => {
        count++;
        setPaint(count);
        if (count >= shape.area) {
          clearInterval(interval);
          setMode('done_paint');
          // Cheer after paint completes
          if (voiceEnabled) {
            setTimeout(() => narrate(simulateStation2RoundCheer(), true), 300);
          }
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, [mode, shape, voiceEnabled]);

  const handleGuessSubmit = (type) => {
    if (!guess) return;
    setGuessType(type);
    if (type === 'perimeter') {
      setMode('walking');
    } else {
      setMode('painting');
    }
  };

  const isComplete = mode === 'done_walk' || mode === 'done_paint';
  const guessedNum = parseInt(guess);
  let starMsg = '';
  if (isComplete) {
    const target = guessType === 'perimeter' ? shape.perimeter : shape.area;
    if (guessedNum === target) starMsg = '⭐⭐⭐ Spot on!';
    else if (Math.abs(guessedNum - target) <= 2) starMsg = '⭐⭐ So close!';
    else starMsg = '⭐ Good try!';
  }

  return (
    <div className="simulate-phase">
      <div className="sim-header" style={{ marginBottom: '10px' }}>
        <h2 className="sim-title" style={{ color: '#ff9800' }}>🐕 Perimeter Pup & Area Roller 🎨</h2>
        <p className="sim-instruction" style={{ margin: '5px 0' }}>
          Shape: <strong>{shape.name}</strong>. Guess before you press!
        </p>
      </div>

      {/* Shape Selector */}
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
        {SHAPES.map((s, i) => (
          <button 
            key={i} 
            onClick={() => setShapeIdx(i)}
            style={{ 
              padding: '8px 16px', borderRadius: '15px', border: 'none',
              background: shapeIdx === i ? '#ff9800' : 'rgba(255,255,255,0.1)',
              color: shapeIdx === i ? '#fff' : '#ccc', cursor: 'pointer', fontWeight: 'bold'
            }}
          >
            {s.name}
          </button>
        ))}
      </div>

      <div className="sim-layout" style={{ gap: '20px', alignItems: 'center' }}>
        <div className="sim-canvas-area" style={{ background: '#2c3e50', borderColor: '#ff9800', position: 'relative' }}>
          
          <svg width={shape.width * UNIT} height={shape.height * UNIT} style={{ overflow: 'visible' }}>
            {/* Grid background */}
            <pattern id="grid" width={UNIT} height={UNIT} patternUnits="userSpaceOnUse">
              <path d={`M ${UNIT} 0 L 0 0 0 ${UNIT}`} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Area Tiles (Paint) */}
            {shape.tiles.map((t, i) => (
              <rect key={`tile-${i}`}
                x={t.x * UNIT + 1} y={t.y * UNIT + 1}
                width={UNIT - 2} height={UNIT - 2}
                fill="#4caf50" rx="4"
                style={{
                  opacity: (mode === 'painting' || mode === 'done_paint') && paint > i ? 1 : 0,
                  transition: 'opacity 0.1s'
                }}
              />
            ))}

            {/* Shape Outline (Base) */}
            <path d={shape.path} fill="rgba(0,0,0,0.2)" stroke="rgba(255,152,0,0.3)" strokeWidth="4" />

            {/* Perimeter Trace */}
            {(mode === 'walking' || mode === 'done_walk') && (
              <path 
                ref={pathRef}
                d={shape.path} 
                fill="none" stroke="#ff9800" strokeWidth="6" strokeDasharray="10 10"
                style={{
                  strokeDashoffset: -paws * UNIT,
                  transition: 'stroke-dashoffset 0.1s linear'
                }}
              />
            )}
          </svg>

          {/* Dog Character */}
          {(mode === 'walking' || mode === 'done_walk') && (
            <div style={{ position: 'absolute', top: 10, left: 10, fontSize: '2rem', transition: 'all 0.1s linear' }}>
              🐾
            </div>
          )}
        </div>

        <div className="sim-panel" style={{ minWidth: '320px' }}>
          
          {mode === 'guess' && (
            <div className="sim-card" style={{ background: 'rgba(255, 255, 255, 0.05)', textAlign: 'center' }}>
              <h3 style={{ color: '#fff', marginBottom: '15px' }}>Make a Guess!</h3>
              <input 
                type="number" 
                value={guess} onChange={e => setGuess(e.target.value)}
                placeholder="?"
                style={{ width: '80px', height: '60px', fontSize: '2rem', textAlign: 'center', borderRadius: '10px', border: '2px solid #ccc', marginBottom: '15px' }}
              />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => handleGuessSubmit('perimeter')}
                  disabled={!guess}
                  style={{ flex: 1, padding: '10px', background: '#ff9800', border: 'none', borderRadius: '10px', color: '#fff', fontWeight: 'bold', cursor: guess ? 'pointer' : 'not-allowed', opacity: guess ? 1 : 0.5 }}
                >
                  🐾 Walk Fence<br/>(Perimeter)
                </button>
                <button 
                  onClick={() => handleGuessSubmit('area')}
                  disabled={!guess}
                  style={{ flex: 1, padding: '10px', background: '#4caf50', border: 'none', borderRadius: '10px', color: '#fff', fontWeight: 'bold', cursor: guess ? 'pointer' : 'not-allowed', opacity: guess ? 1 : 0.5 }}
                >
                  🎨 Roll Paint<br/>(Area)
                </button>
              </div>
            </div>
          )}

          {mode !== 'guess' && (
            <>
              <div className="sim-card" style={{ background: guessType === 'perimeter' ? 'rgba(255, 152, 0, 0.2)' : 'rgba(255,255,255,0.05)' }}>
                <h3 style={{ color: '#ffcc80' }}>🐾 Paws (Perimeter)</h3>
                <div className="sim-card-val" style={{ color: '#fff' }}>{paws} steps</div>
              </div>

              <div className="sim-card" style={{ background: guessType === 'area' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255,255,255,0.05)' }}>
                <h3 style={{ color: '#81c784' }}>🎨 Paint (Area)</h3>
                <div className="sim-card-val" style={{ color: '#fff' }}>{paint} tiles</div>
              </div>

              {isComplete && (
                <div style={{ textAlign: 'center', marginTop: '15px' }}>
                  <p style={{ fontSize: '1.2rem', color: '#fff' }}>You guessed: {guess}</p>
                  <p style={{ fontSize: '1.5rem', color: '#ffeb3b', margin: '10px 0' }}>{starMsg}</p>
                  
                  {shapeIdx < SHAPES.length - 1 ? (
                    <button onClick={() => setShapeIdx(idx => idx + 1)} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '1.1rem', marginTop: '10px' }}>
                      Try Next Shape ➔
                    </button>
                  ) : (
                    <button onClick={() => { if (voiceEnabled) narrate(simulateStation2Complete(), true); onComplete(); }} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '1.1rem', marginTop: '10px', background: '#e91e63', border: 'none' }}>
                      Finish Station ✨
                    </button>
                  )}
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}
