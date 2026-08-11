import { useState, useEffect } from 'react';
import PhaseTopNav from '../layout/PhaseTopNav';
import { narrate, stopNarration } from '../../utils/audio';
import { wonderInitialNarration, wonderRevealNarration } from '../../utils/narration';
import './WonderPhase.css';

/* ── Topic data ── */
const WONDER_DATA = {
  question: "A classroom floor is 6 tiles long and 4 tiles wide. How many tiles cover the floor?",
  highlight: "Counting tiles inside a shape — that's called",
  highlightWord: "area!",
  topEmojis: ['🔲', '📐', '?'],
  examples: [
    { emoji: '🔲', label: 'TILES' },
    { emoji: '🌸', label: 'GARDEN' },
    { emoji: '📏', label: 'MEASURE' },
    { emoji: '🏠', label: 'FLOOR' },
    { emoji: '🗺️', label: 'MAP' },
  ],
  ctaLabel: 'Explore Area & Perimeter Stories →',
};

const FLOATING_SYMBOLS = ['📐', '📏', '4²', 'cm²', 'P=', 'A=', '×', '+', '□', '▭', '12', '8'];

export default function WonderPhase({ onContinue, onHome, voiceEnabled, setVoiceEnabled }) {
  const [revealed, setRevealed]         = useState(false);
  const [symbols, setSymbols]           = useState([]);

  /* Generate floating symbols once on mount */
  useEffect(() => {
    setSymbols(
      FLOATING_SYMBOLS.map((sym, i) => ({
        id: i, sym,
        left:     `${5 + Math.random() * 90}%`,
        top:      `${5 + Math.random() * 90}%`,
        duration: `${16 + Math.random() * 14}s`,
        delay:    `${Math.random() * 8}s`,
        size:     `${1.8 + Math.random() * 1.8}rem`,
      }))
    );
  }, []);

  /* Narration */
  useEffect(() => {
    stopNarration();
    if (voiceEnabled && !revealed) narrate(wonderInitialNarration(), true);
    return () => stopNarration();
  }, [voiceEnabled, revealed]);

  function handleDiscover() {
    setRevealed(true);
    stopNarration();
    if (voiceEnabled) narrate(wonderRevealNarration(), true);
    setTimeout(() => onContinue(), 1600);
  }

  return (
    <div className="wp-screen">

      {/* ── Floating background symbols ── */}
      <div className="wp-float-bg" aria-hidden="true">
        {symbols.map(s => (
          <span key={s.id} className="wp-float-sym"
            style={{ left: s.left, top: s.top, fontSize: s.size,
                     animationDuration: s.duration, animationDelay: s.delay }}>
            {s.sym}
          </span>
        ))}
      </div>

      {/* ── Top controls: Home & Voice side-by-side on left ── */}
      <PhaseTopNav onHome={onHome} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />

      {/* ══════════════ MAIN CONTENT ══════════════ */}
      <div className={`wp-main ${revealed ? 'wp-revealed' : ''}`}>

        {/* Big purple question-mark orb */}
        <div className="wp-orb">
          <span className="wp-orb-icon">{revealed ? '💡' : '?'}</span>
        </div>

        {/* Gold mascot coin */}
        <div className="wp-mascot-coin">🔖</div>

        {/* Glass question card */}
        <div className={`wp-card ${revealed ? 'wp-card-glow' : ''}`}>

          {/* Three emojis at top of card */}
          <div className="wp-card-icons">
            {WONDER_DATA.topEmojis.map((em, i) => (
              <span key={i} className="wp-card-icon">{em}</span>
            ))}
          </div>

          {/* Question text — large & bold */}
          <p className="wp-card-question">
            <strong>{WONDER_DATA.question.split('How')[0]}</strong>
            {WONDER_DATA.question.includes('How') && (
              <span className="wp-card-question-highlight">
                How{WONDER_DATA.question.split('How')[1]}
              </span>
            )}
          </p>

          {/* Example items row */}
          <div className="wp-examples">
            {WONDER_DATA.examples.map((ex, i) => (
              <div key={i} className="wp-example-item">
                <span className="wp-example-emoji">{ex.emoji}</span>
                <span className="wp-example-label">{ex.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA — big wide purple button */}
        {!revealed ? (
          <button
            id="wonder-explore-btn"
            className="wp-cta-btn"
            onClick={handleDiscover}
          >
            <span className="wp-cta-icon">▶</span>
            {WONDER_DATA.ctaLabel}
          </button>
        ) : (
          <div className="wp-reveal-msg">
            <span>🎉</span>
            <p>Amazing! Let's explore Area &amp; Perimeter!</p>
          </div>
        )}

      </div>
    </div>
  );
}
