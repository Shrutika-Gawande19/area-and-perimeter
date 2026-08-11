import { useState, useEffect } from 'react';
import PhaseTopNav from '../layout/PhaseTopNav';
import { narrate, stopNarration } from '../../utils/audio';
import { simulateIntroNarration, simulateCompleteNarration } from '../../utils/narration';
import FenceTheFarm from './stations/FenceTheFarm';
import PerimeterPup from './stations/PerimeterPup';
import InteriorDesigner from './stations/InteriorDesigner';
import './SimulatePhase.css';

export default function SimulatePhase({ onContinue, onHome, voiceEnabled, setVoiceEnabled }) {
  const [activeStation, setActiveStation] = useState(0);
  const [completed, setCompleted] = useState([false, false, false]);
  const [allDoneNarrated, setAllDoneNarrated] = useState(false);

  const allDone = completed.every(Boolean);

  useEffect(() => {
    stopNarration();
    if (voiceEnabled) {
      if (allDone && !allDoneNarrated) {
        narrate(simulateCompleteNarration(), true);
        setAllDoneNarrated(true);
      } else if (!allDone) {
        narrate(simulateIntroNarration(), true);
      }
    }
    return () => stopNarration();
  }, [voiceEnabled, allDone]);

  const handleStationComplete = (index) => {
    stopNarration();
    const nextCompleted = [...completed];
    nextCompleted[index] = true;
    setCompleted(nextCompleted);

    if (index < 2) {
      setTimeout(() => setActiveStation(index + 1), 600);
    } else {
      setTimeout(() => onContinue(), 800);
    }
  };

  const handleStationSelect = (i) => {
    stopNarration();
    if (completed[i] || i <= activeStation) {
      setActiveStation(i);
    }
  };

  return (
    <div className="simulate-phase-wrapper">
      {/* Top Nav: Home & Voice side-by-side on left */}
      <PhaseTopNav onHome={onHome} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />

      {/* Station Navigation Dots */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', zIndex: 10 }}>
        {[0, 1, 2].map(i => (
          <button 
            key={i}
            onClick={() => handleStationSelect(i)}
            style={{ 
              width: '12px', height: '12px', borderRadius: '50%', 
              background: activeStation === i ? '#ffc107' : completed[i] ? '#4caf50' : 'rgba(255,255,255,0.2)',
              border: 'none', cursor: (completed[i] || i <= activeStation) ? 'pointer' : 'not-allowed',
              transform: activeStation === i ? 'scale(1.3)' : 'scale(1)',
              transition: 'all 0.3s ease'
            }}
            aria-label={`Station ${i + 1}`}
          />
        ))}
      </div>

      {/* Active Station Content */}
      <div className="active-station-content" role="tabpanel" style={{ width: '100%', maxWidth: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {activeStation === 0 && (
          <FenceTheFarm onComplete={() => handleStationComplete(0)} voiceEnabled={voiceEnabled} />
        )}
        {activeStation === 1 && (
          <PerimeterPup onComplete={() => handleStationComplete(1)} voiceEnabled={voiceEnabled} />
        )}
        {activeStation === 2 && (
          <InteriorDesigner onComplete={() => handleStationComplete(2)} voiceEnabled={voiceEnabled} />
        )}
      </div>

      {/* All Done Banner */}
      {allDone && (
        <div className="all-stations-done-banner animate-scale-in" style={{ marginTop: '20px', background: 'rgba(76, 175, 80, 0.15)', padding: '20px', borderRadius: '15px', border: '1px solid rgba(76, 175, 80, 0.4)', textAlign: 'center' }}>
          <div className="celebration-emojis" style={{ fontSize: '2rem' }}>🎉 🏆 🎊</div>
          <h3 style={{ color: '#81c784', margin: '10px 0' }}>All Stations Complete!</h3>
          <p style={{ color: '#ccc', marginBottom: '15px' }}>You've mastered all the simulation challenges. Ready for the Practice phase?</p>
          <button className="btn btn-primary" onClick={onContinue} style={{ padding: '10px 20px', fontSize: '1.1rem', background: 'linear-gradient(135deg, #ffc107, #f9a825)', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold' }}>
            🏋️ Go to Practice Phase
          </button>
        </div>
      )}
    </div>
  );
}
