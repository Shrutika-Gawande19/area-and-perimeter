import { stopNarration } from '../../utils/audio';

export default function PhaseTopNav({ onHome, voiceEnabled, setVoiceEnabled, extraContent }) {
  const handleHomeClick = () => {
    stopNarration();
    if (onHome) onHome();
  };

  const handleVoiceToggle = () => {
    stopNarration();
    if (setVoiceEnabled) setVoiceEnabled(v => !v);
  };

  return (
    <div 
      className="phase-top-left-nav" 
      style={{ 
        position: 'absolute', 
        top: '16px', 
        left: '20px', 
        display: 'flex', 
        alignItems: 'center', 
        gap: '10px', 
        zIndex: 1000 
      }}
    >
      {onHome && (
        <button 
          className="phase-home-btn" 
          onClick={handleHomeClick}
          style={{ 
            background: 'rgba(255, 255, 255, 0.12)', 
            border: '1px solid rgba(255, 255, 255, 0.25)', 
            padding: '8px 16px', 
            borderRadius: '20px', 
            color: '#fff', 
            cursor: 'pointer', 
            fontWeight: 'bold', 
            fontSize: '0.9rem',
            backdropFilter: 'blur(8px)',
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
          }}
        >
          🏠 Home
        </button>
      )}

      {setVoiceEnabled && (
        <button
          className={`phase-voice-btn ${voiceEnabled ? 'active' : ''}`}
          onClick={handleVoiceToggle}
          style={{ 
            background: voiceEnabled ? 'rgba(76, 175, 80, 0.25)' : 'rgba(255, 255, 255, 0.12)', 
            border: voiceEnabled ? '1px solid rgba(76, 175, 80, 0.6)' : '1px solid rgba(255, 255, 255, 0.25)', 
            color: voiceEnabled ? '#81c784' : '#fff', 
            padding: '8px 16px', 
            borderRadius: '20px', 
            cursor: 'pointer', 
            fontWeight: 'bold', 
            fontSize: '0.9rem',
            backdropFilter: 'blur(8px)',
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px',
            transition: 'all 0.2s ease',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)'
          }}
        >
          {voiceEnabled ? '🔊 Voice On' : '🔇 Voice Off'}
        </button>
      )}

      {extraContent}
    </div>
  );
}
