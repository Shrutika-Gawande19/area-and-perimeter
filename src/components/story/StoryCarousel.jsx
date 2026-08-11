import { useState, useEffect } from 'react';
import scenes from '../../content/storyScenes.json';
import PhaseTopNav from '../layout/PhaseTopNav';
import { narrate, stopNarration } from '../../utils/audio';
import { storySceneNarration } from '../../utils/narration';
import './StoryCarousel.css';

export default function StoryCarousel({ onComplete, onBack, onHome, voiceEnabled, setVoiceEnabled }) {
  const [current, setCurrent]     = useState(0);
  const [animating, setAnimating] = useState(false);
  const total    = scenes.length;

  /* ── Audio ── */
  useEffect(() => {
    stopNarration();
    if (voiceEnabled) {
      narrate(storySceneNarration(current), true);
    }
    return () => stopNarration();
  }, [current, voiceEnabled]);

  /* ── Navigation helper ── */
  function navigate(fn) {
    stopNarration();
    if (animating) return;
    setAnimating(true);
    setTimeout(() => setAnimating(false), 380);
    fn();
  }

  /* Next: advance scene or complete the phase */
  const goNext = () => navigate(() => {
    if (current < total - 1) setCurrent(c => c + 1);
    else onComplete?.();
  });

  /* Back: go to previous scene, or exit to Wonder phase if on scene 0 */
  const goBack = () => navigate(() => {
    if (current > 0) setCurrent(c => c - 1);
    else onBack?.();          // ← goes back to the Wonder phase
  });

  const scene = scenes[current];

  return (
    <div className="sc-screen">
      <PhaseTopNav onHome={onHome} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />

      {/* Subtle floating glyphs */}
      <div className="sc-floating-bg" aria-hidden="true">
        <span className="sc-float-sym" style={{ left: '6%',  top: '18%', animationDuration: '30s' }}>📐</span>
        <span className="sc-float-sym" style={{ left: '88%', top: '12%', animationDuration: '24s' }}>📏</span>
        <span className="sc-float-sym" style={{ left: '91%', top: '74%', animationDuration: '20s' }}>✦</span>
        <span className="sc-float-sym" style={{ left: '4%',  top: '78%', animationDuration: '26s' }}>✦</span>
      </div>

      {/* ═══════════════ MAIN CARD ═══════════════ */}
      <div className="sc-card-wrapper">
        <div className={`sc-card ${animating ? 'sc-card-fade' : ''}`}>

          {/* ── LEFT — image panel ── */}
          <div className="sc-left">

            {/* Chapter badge */}
            <div className="sc-chapter-badge">
              <span className="sc-badge-icon">📖</span>
              Chapter {current + 1} / {total}
            </div>

            {/* Progress stripe at bottom of image */}
            <div className="sc-img-progress">
              <div
                className="sc-img-progress-fill"
                style={{ width: `${((current + 1) / total) * 100}%` }}
              />
            </div>

            {/* Scene image — fills entire left side */}
            <div className="sc-img-fallback">{scene.title}</div>
            <img
              key={scene.id}
              src={scene.image}
              alt={scene.title}
              className="sc-img"
              onError={e => { e.target.style.display = 'none'; }}
            />

            {/* Replay button */}
            <button
              className="sc-replay-btn"
              onClick={() => {
                if (voiceEnabled) {
                  narrate(storySceneNarration(current), true);
                }
              }}
            >
              ▶ Replay
            </button>

          </div>{/* end sc-left */}

          {/* ── RIGHT — story content ── */}
          <div className="sc-right">

            {/* Title with star emoji */}
            <h2 className="sc-title">
              {scene.title}
              <span className="sc-title-emoji">🌟</span>
            </h2>

            {/* Story paragraph */}
            <p className="sc-text">{scene.text}</p>

            {/* Amber highlight box */}
            <div className="sc-highlight-box">
              <span className="sc-sparkle">✨</span>
              <span className="sc-highlight-text">{scene.highlight}</span>
            </div>

            {/* Mascot + white speech bubble */}
            <div className="sc-mascot-row">
              <div className="sc-mascot">🤖</div>
              <div className="sc-bubble">
                {scene.mascotText}
                <span className="sc-bubble-emoji">💡</span>
              </div>
            </div>

            {/* Bottom nav — Back | dots | Next */}
            <div className="sc-bottom-nav">

              {/* ← Back button */}
              <button
                className="sc-btn-back"
                onClick={goBack}
                aria-label={current === 0 ? 'Back to Wonder phase' : 'Previous scene'}
              >
                ← Back
              </button>

              {/* Dot indicators */}
              <div className="sc-dots">
                {scenes.map((_, i) => (
                  <button
                    key={i}
                    className={`sc-dot${i === current ? ' active' : ''}${i < current ? ' done' : ''}`}
                    onClick={() => navigate(() => setCurrent(i))}
                    aria-label={`Scene ${i + 1}`}
                  />
                ))}
              </div>

              {/* Next → button */}
              <button className="sc-btn-next" onClick={goNext}>
                {current < total - 1 ? 'Next →' : "Let's Explore! 🚀"}
              </button>

            </div>

          </div>{/* end sc-right */}

        </div>{/* end sc-card */}
      </div>{/* end sc-card-wrapper */}

    </div>
  );
}
