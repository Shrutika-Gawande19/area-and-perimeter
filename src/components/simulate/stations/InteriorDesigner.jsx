import { useState, useEffect } from 'react';
import { narrate, stopNarration } from '../../../utils/audio';
import { simulateStation3Intro, simulateStation3Complete, simulateStation3RoundCheer } from '../../../utils/narration';
import '../SimulatePhase.css';

const UNIT = 30; // pixels per unit
const MAX_DIM = 12;

const CLIENTS = [
  { 
    name: 'Mrs. Paws', 
    avatar: '🐱', 
    targetArea: 24, 
    targetPerimeter: 20,
    hintLength: 6,
    hintWidth: 4,
    altLength: 4,
    altWidth: 6
  },
  { 
    name: 'Mr. Whiskers', 
    avatar: '🐭', 
    targetArea: 16, 
    targetPerimeter: 16,
    hintLength: 4,
    hintWidth: 4
  },
];

export default function InteriorDesigner({ onComplete, voiceEnabled }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [length, setLength] = useState(3);
  const [width, setWidth] = useState(3);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    stopNarration();
    if (voiceEnabled) {
      narrate(simulateStation3Intro(), true);
    }
    return () => stopNarration();
  }, [voiceEnabled, levelIdx]);

  const client = CLIENTS[levelIdx];
  const area = length * width;
  const perimeter = 2 * (length + width);

  const isAreaMet = area === client.targetArea;
  const isPerimeterMet = perimeter === client.targetPerimeter;
  const isComplete = isAreaMet && isPerimeterMet;

  const handleSubmit = () => {
    if (isComplete) {
      setShowHint(false);
      stopNarration();
      if (levelIdx < CLIENTS.length - 1) {
        // Cheer for completing this client, then intro for next client
        if (voiceEnabled) {
          narrate(simulateStation3RoundCheer(), true).then(() => {
            narrate(simulateStation3Intro(), true);
          });
        }
        setLevelIdx(levelIdx + 1);
        setLength(3);
        setWidth(3);
      } else {
        if (voiceEnabled) narrate(simulateStation3Complete(), true);
        onComplete();
      }
    }
  };

  const roomW = length * UNIT;
  const roomH = width * UNIT;

  return (
    <div className="simulate-phase">
      <div className="sim-header" style={{ marginBottom: '10px' }}>
        <h2 className="sim-title" style={{ color: '#9c27b0' }}>🛋️ Tiny Interior Designer</h2>
        <p className="sim-instruction" style={{ margin: '5px 0' }}>
          <strong>{client.name}</strong> says: "I need exactly <strong>{client.targetArea} sq. units</strong> of carpet, and my trim budget is exactly <strong>{client.targetPerimeter} units</strong>!"
        </p>
      </div>

      <div className="sim-layout" style={{ gap: '20px', alignItems: 'center' }}>
        <div className="sim-canvas-area" style={{ background: '#f5f5f5', borderColor: '#9c27b0', padding: '20px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
            {/* Sliders */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', width: '100%' }}>
              <label style={{ width: '60px', fontWeight: 'bold', color: '#333' }}>Length</label>
              <input type="range" min="1" max={MAX_DIM} value={length} onChange={(e) => setLength(Number(e.target.value))} style={{ flex: 1, accentColor: '#9c27b0' }} />
              <span style={{ width: '30px', color: '#333' }}>{length}</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', width: '100%' }}>
              <label style={{ width: '60px', fontWeight: 'bold', color: '#333' }}>Width</label>
              <input type="range" min="1" max={MAX_DIM} value={width} onChange={(e) => setWidth(Number(e.target.value))} style={{ flex: 1, accentColor: '#2196f3' }} />
              <span style={{ width: '30px', color: '#333' }}>{width}</span>
            </div>
          </div>

          {/* Room Visualization */}
          <div style={{ width: MAX_DIM * UNIT, height: MAX_DIM * UNIT, display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#e0e0e0', borderRadius: '10px', overflow: 'hidden', border: '2px dashed #bdbdbd' }}>
            <div style={{ 
              width: roomW, height: roomH, 
              background: 'repeating-linear-gradient(45deg, #ffc107, #ffc107 10px, #ffca28 10px, #ffca28 20px)', // Carpet pattern
              border: '4px solid #795548', // Skirting board trim
              transition: 'all 0.2s ease',
              position: 'relative'
            }}>
              {/* Furniture representation (sofa) */}
              {length >= 3 && width >= 3 && (
                <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '60px', height: '30px', background: '#f44336', borderRadius: '5px' }}></div>
              )}
            </div>
          </div>
          
        </div>

        <div className="sim-panel" style={{ minWidth: '300px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px', background: 'rgba(255,255,255,0.1)', padding: '15px', borderRadius: '15px' }}>
            <span style={{ fontSize: '3rem' }}>{isComplete ? '😍' : client.avatar}</span>
            <div style={{ color: '#fff' }}>
              <h4 style={{ margin: 0 }}>{client.name}</h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: isComplete ? '#4caf50' : '#ccc' }}>
                {isComplete ? "It's perfect! Thank you!" : "I'm waiting..."}
              </p>
            </div>
          </div>

          {/* Hint Button located directly below Mrs. Paws box */}
          <button 
            onClick={() => setShowHint(true)}
            style={{ 
              width: '100%',
              marginBottom: '15px',
              background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.25), rgba(255, 152, 0, 0.25))', 
              border: '2px solid #ffc107', 
              color: '#ffc107', 
              padding: '10px 16px', 
              borderRadius: '12px', 
              cursor: 'pointer', 
              fontWeight: 'bold', 
              fontSize: '1rem',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 4px 12px rgba(255, 193, 7, 0.15)',
              transition: 'all 0.2s ease'
            }}
          >
            💡 Need a Hint? Click Here!
          </button>

          <div className="sim-card" style={{ background: 'rgba(255, 193, 7, 0.1)', borderColor: '#ffc107' }}>
            <h3 style={{ color: '#ffb300' }}>🧶 Carpet (Area)</h3>
            <div className="sim-card-val" style={{ color: isAreaMet ? '#4caf50' : '#fff' }}>
              {area} / {client.targetArea} sq. units
            </div>
          </div>

          <div className="sim-card" style={{ background: 'rgba(121, 85, 72, 0.1)', borderColor: '#795548' }}>
            <h3 style={{ color: '#a1887f' }}>📏 Trim (Perimeter)</h3>
            <div className="sim-card-val" style={{ color: isPerimeterMet ? '#4caf50' : '#fff' }}>
              {perimeter} / {client.targetPerimeter} units
            </div>
          </div>

          <button 
            className="btn btn-primary"
            style={{ width: '100%', padding: '15px', fontSize: '1.2rem', marginTop: '10px', background: isComplete ? '#4caf50' : '#555', cursor: isComplete ? 'pointer' : 'not-allowed' }}
            onClick={handleSubmit}
            disabled={!isComplete}
          >
            {isComplete ? (levelIdx < CLIENTS.length - 1 ? 'Next Client ➔' : 'Finish Station ✨') : 'Match Both Targets!'}
          </button>
        </div>
      </div>

      {/* Hint Modal Popup */}
      {showHint && (
        <div 
          className="sim-modal-overlay" 
          onClick={() => setShowHint(false)}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0, 0, 0, 0.75)', backdropFilter: 'blur(5px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '20px'
          }}
        >
          <div 
            className="sim-modal-content animate-scale-in" 
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#231942', border: '2px solid #9c27b0', borderRadius: '20px',
              padding: '30px', maxWidth: '450px', width: '100%', color: '#fff',
              boxShadow: '0 10px 30px rgba(156, 39, 176, 0.4)', textAlign: 'center',
              position: 'relative'
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '10px' }}>💡</div>
            <h3 style={{ color: '#e1bee7', fontSize: '1.5rem', marginBottom: '15px', fontFamily: 'var(--font-display, sans-serif)' }}>
              Hint for {client.name}
            </h3>
            <p style={{ fontSize: '1rem', color: '#e0e0e0', lineHeight: '1.6', marginBottom: '20px' }}>
              Adjust the <strong>Length</strong> and <strong>Width</strong> sliders to get an Area of <strong>{client.targetArea} sq. units</strong> and a Perimeter of <strong>{client.targetPerimeter} units</strong>!
            </p>
            
            <div style={{
              background: 'rgba(156, 39, 176, 0.2)', border: '1px solid rgba(156, 39, 176, 0.5)',
              borderRadius: '14px', padding: '16px', marginBottom: '25px', textAlign: 'left'
            }}>
              <div style={{ fontWeight: 'bold', color: '#ffc107', fontSize: '1.05rem', marginBottom: '10px' }}>
                🔑 Answer / Target Solution:
              </div>
              <div style={{ fontSize: '1rem', margin: '6px 0', color: '#fff' }}>
                📏 <strong>Length:</strong> <span style={{ color: '#e1bee7', fontWeight: 'bold' }}>{client.hintLength}</span> {client.altLength ? ` (or ${client.altLength})` : ''}
              </div>
              <div style={{ fontSize: '1rem', margin: '6px 0', color: '#fff' }}>
                📐 <strong>Width:</strong> <span style={{ color: '#64b5f6', fontWeight: 'bold' }}>{client.hintWidth}</span> {client.altWidth ? ` (or ${client.altWidth})` : ''}
              </div>
              <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.88rem', color: '#b388ff', lineHeight: '1.4' }}>
                • <strong>Area</strong> = Length × Width = {client.hintLength} × {client.hintWidth} = {client.targetArea}<br />
                • <strong>Perimeter</strong> = 2 × (Length + Width) = 2 × ({client.hintLength} + {client.hintWidth}) = {client.targetPerimeter}
              </div>
            </div>

            <button
              onClick={() => setShowHint(false)}
              className="btn btn-primary"
              style={{
                background: 'linear-gradient(135deg, #9c27b0, #7b1fa2)',
                border: 'none', padding: '12px 30px', fontSize: '1rem',
                borderRadius: '25px', color: '#fff', cursor: 'pointer', fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(156, 39, 176, 0.4)'
              }}
            >
              Got it! 👍
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
