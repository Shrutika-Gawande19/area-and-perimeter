import { useEffect, useState } from 'react';
import PhaseTopNav from '../layout/PhaseTopNav';
import { narrate, stopNarration } from '../../utils/audio';
import { introNarration } from '../../utils/narration';
import './IntroPhase.css';

const JOURNEY_PHASES = [
  { icon: '🤔', label: 'Wonder', desc: 'A shapes mystery!' },
  { icon: '📖', label: 'Story', desc: 'See area & perimeter in action' },
  { icon: '🧪', label: 'Simulate', desc: 'Build and measure shapes' },
  { icon: '🎮', label: 'Practice', desc: 'Gamified challenges' },
  { icon: '📓', label: 'Reflect', desc: 'What did you learn?' },
];

const FLOATING_SYMBOLS = [
  '📐', '📏', '4²', '2×4', 'cm²', 'P=', 'A=', '12', '16', '8', '×', '+', '□', '▭', '△'
];

export default function IntroPhase({ onStart, voiceEnabled, setVoiceEnabled }) {
  const [symbols, setSymbols] = useState([]);
  const [audioStarted, setAudioStarted] = useState(false);

  useEffect(() => {
    const generated = FLOATING_SYMBOLS.map((sym, i) => ({
      id: i,
      sym,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: `${15 + Math.random() * 15}s`,
      delay: `${Math.random() * 10}s`,
      size: `${2 + Math.random() * 2}rem`,
    }));
    setSymbols(generated);
  }, []);

  useEffect(() => {
    // Stop any previous narration on mount / unmount; audio now starts only on user click.
    stopNarration();
    return () => stopNarration();
  }, []);

  const handlePlayAudio = () => {
    stopNarration();
    if (voiceEnabled) {
      narrate(introNarration(), true);
    }
    setAudioStarted(true);
  };

  const handleStart = () => {
    stopNarration();
    onStart();
  };

  return (
    <div className="intro-screen">
      <PhaseTopNav voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
      {/* Floating background symbols */}
      <div className="floating-numbers" aria-hidden="true">
        {symbols.map(s => (
          <span
            key={s.id}
            className="floating-number"
            style={{
              left: s.left,
              top: s.top,
              animationDuration: s.duration,
              animationDelay: s.delay,
              fontSize: s.size,
            }}
          >
            {s.sym}
          </span>
        ))}
      </div>

      {/* Curriculum badge */}
      <div className="intro-badge">
        ✨ &nbsp;Grade 4 Maths
      </div>

      {/* Title */}
      <h1 className="intro-title">
        <span className="intro-title-yellow">Blueprint Builders</span>
        {' — '}
        <span className="intro-title-coral">Area &amp; Perimeter</span>
      </h1>

      <p className="intro-lesson-code">Lesson 4.1 · Introduction to area and perimeter</p>

      {/* Mascot + speech bubble */}
      <div className="intro-mascot-row">
        <div className="intro-mascot">
          <span className="intro-mascot-emoji">🤖</span>
        </div>
        <div className="intro-speech-bubble">
          Let's explore shapes! 📐
        </div>
      </div>

      {/* Description */}
      <p className="intro-description">
        Learn to measure the <span className="highlight-gold">space inside</span> shapes, walk along their <span className="highlight-coral">boundaries</span>, discover area &amp; perimeter, and solve real-world design challenges!
      </p>

      {/* Journey card */}
      <div className="intro-journey-card">
        <div className="intro-journey-title">YOUR LEARNING JOURNEY</div>
        <div className="intro-journey-grid">
          {JOURNEY_PHASES.map((phase, i) => (
            <div key={phase.label} className="intro-journey-item">
              <div className="intro-journey-icon">{phase.icon}</div>
              <div className="intro-journey-info">
                <div className="intro-journey-label">{phase.label}</div>
                <div className="intro-journey-desc">{phase.desc}</div>
              </div>
              {i < JOURNEY_PHASES.length - 1 && (
                <div className="intro-journey-arrow">→</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="intro-cta-row">
        {!audioStarted && (
          <button
            id="intro-start-btn"
            className="intro-begin-btn intro-start-btn"
            onClick={handlePlayAudio}
          >
            ▶ &nbsp;Start
          </button>
        )}
        {audioStarted && (
          <button
            id="intro-begin-btn"
            className="intro-begin-btn intro-journey-btn"
            onClick={handleStart}
          >
            🚀 &nbsp;Begin Your Journey!
          </button>
        )}
      </div>

      {/* Feature cards */}
      <div className="intro-feature-cards">
        <div className="intro-feature-card">
          <div className="intro-feature-icon">🎯</div>
          <div className="intro-feature-name">50+ Challenges</div>
        </div>
        <div className="intro-feature-card">
          <div className="intro-feature-icon">📐</div>
          <div className="intro-feature-name">Area &amp; Perimeter</div>
        </div>
        <div className="intro-feature-card">
          <div className="intro-feature-icon">✨</div>
          <div className="intro-feature-name">Badges &amp; XP</div>
        </div>
      </div>
    </div>
  );
}
