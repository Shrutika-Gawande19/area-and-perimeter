import { useProgress } from '../../state/ProgressContext';
import './Hero.css';

const META_CHIPS = [
  { icon: '🎓', label: 'Grade 4' },
  { icon: '📏', label: 'Measurement' },
  { icon: '⏱️', label: '~20 min' },
  { icon: '⭐', label: 'XP Available' }
];

// Floating background symbols (matches reference site aesthetic)
const SYMBOLS = ['📐', '📏', '🔷', '🔲', '✏️', '=', '²', '×', '+', 'A', 'P', 'cm'];

export default function Hero({ onStart }) {
  const { state } = useProgress();

  return (
    <section className="hero-section" aria-label="Lesson Hero">
      {/* Floating background symbols */}
      <div className="floating-bg" aria-hidden="true">
        {SYMBOLS.map((sym, i) => (
          <span
            key={i}
            className="floating-symbol"
            style={{
              left: `${(i * 8.5) % 100}%`,
              top: `${(i * 13.7) % 100}%`,
              animationDelay: `${i * 1.7}s`,
              animationDuration: `${18 + (i % 4) * 4}s`,
              fontSize: `${2 + (i % 3)}rem`
            }}
          >
            {sym}
          </span>
        ))}
      </div>

      <div className="hero-inner animate-fade-up">
        {/* Lesson breadcrumb */}
        <div className="hero-breadcrumb">
          <span>Intellia SG</span>
          <span className="hero-breadcrumb-sep">›</span>
          <span>Grade 4 Math</span>
          <span className="hero-breadcrumb-sep">›</span>
          <span className="hero-breadcrumb-current">Area &amp; Perimeter</span>
        </div>

        {/* Lesson code chip */}
        <div className="hero-lesson-code">G4-MEAS-4.1</div>

        {/* Title */}
        <h1 className="hero-title">
          <span className="hero-title-line1">Blueprint Builders</span>
          <br />
          <span className="hero-title-line2">Area <span className="hero-amp">&amp;</span> Perimeter</span>
        </h1>

        <p className="hero-tagline">
          Measure the space around and inside shapes through interactive stories,<br />
          simulations, and hands-on challenges!
        </p>

        {/* Meta chips */}
        <div className="hero-chips" role="list" aria-label="Lesson details">
          {META_CHIPS.map(chip => (
            <div key={chip.label} className="chip chip-gold hero-chip" role="listitem">
              <span aria-hidden="true">{chip.icon}</span>
              {chip.label}
            </div>
          ))}
        </div>

        {/* Hero illustration */}
        <div className="hero-illustration" aria-hidden="true">
          <div className="hero-grid-bg">
            <svg className="hero-svg" viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg">
              {/* Grid pattern */}
              <defs>
                <pattern id="heroGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,229,255,0.2)" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="340" height="200" fill="url(#heroGrid)"/>

              {/* Main rectangle (area demonstration) */}
              <rect x="40" y="40" width="160" height="100"
                fill="rgba(76,175,80,0.2)" stroke="#4caf50" strokeWidth="2" strokeDasharray="none"/>

              {/* Area fill tiles animation */}
              {Array.from({ length: 8 }, (_, row) =>
                Array.from({ length: 8 }, (_, col) => (
                  <rect
                    key={`${row}-${col}`}
                    x={41 + col * 20} y={41 + row * 12.5}
                    width="19" height="11.5"
                    fill="rgba(76,175,80,0.15)"
                    stroke="rgba(76,175,80,0.3)"
                    strokeWidth="0.3"
                  />
                ))
              )}

              {/* Area label */}
              <rect x="88" y="80" width="64" height="24" rx="4"
                fill="rgba(76,175,80,0.3)" stroke="#4caf50" strokeWidth="1"/>
              <text x="120" y="96" textAnchor="middle" fontFamily="Fredoka" fontSize="11"
                fontWeight="600" fill="#81c784">Area = l × w</text>

              {/* Perimeter walking indicator */}
              <rect x="40" y="40" width="160" height="100"
                fill="none" stroke="#ffc107" strokeWidth="3"
                strokeDasharray="8 4">
                <animate attributeName="strokeDashoffset" values="0;24" dur="1.5s" repeatCount="indefinite"/>
              </rect>

              {/* Dimension labels */}
              <text x="120" y="32" textAnchor="middle" fontFamily="Nunito" fontSize="10"
                fontWeight="700" fill="#ffd54f">8 units</text>
              <text x="215" y="95" textAnchor="start" fontFamily="Nunito" fontSize="10"
                fontWeight="700" fill="#ffd54f">5 units</text>
              <line x1="40" y1="25" x2="200" y2="25" stroke="#ffd54f" strokeWidth="1.5"
                markerEnd="url(#arrowRight)" markerStart="url(#arrowLeft)"/>

              {/* Perimeter badge */}
              <rect x="220" y="40" width="100" height="44" rx="8"
                fill="rgba(255,193,7,0.15)" stroke="#ffc107" strokeWidth="1.5"/>
              <text x="270" y="58" textAnchor="middle" fontFamily="Fredoka" fontSize="10"
                fontWeight="600" fill="#ffd54f">P = 2(l+w)</text>
              <text x="270" y="75" textAnchor="middle" fontFamily="Nunito" fontSize="13"
                fontWeight="800" fill="#ffc107">= 26 units</text>

              {/* Area badge */}
              <rect x="220" y="100" width="100" height="44" rx="8"
                fill="rgba(76,175,80,0.15)" stroke="#4caf50" strokeWidth="1.5"/>
              <text x="270" y="118" textAnchor="middle" fontFamily="Fredoka" fontSize="10"
                fontWeight="600" fill="#81c784">A = l × w</text>
              <text x="270" y="135" textAnchor="middle" fontFamily="Nunito" fontSize="13"
                fontWeight="800" fill="#4caf50">= 40 sq units</text>

              {/* Character walking figure */}
              <g transform="translate(195, 130)">
                <circle cx="0" cy="-12" r="5" fill="#ffc107"/>
                <line x1="0" y1="-7" x2="0" y2="5" stroke="#ffc107" strokeWidth="2"/>
                <line x1="0" y1="0" x2="-6" y2="6" stroke="#ffc107" strokeWidth="1.5"/>
                <line x1="0" y1="0" x2="6" y2="6" stroke="#ffc107" strokeWidth="1.5"/>
                <line x1="-3" y1="-2" x2="3" y2="-2" stroke="#ffc107" strokeWidth="1.5"/>
              </g>
            </svg>
          </div>
        </div>

        {/* CTA */}
        <div className="hero-cta">
          <button
            id="hero-start-btn"
            className="btn btn-primary btn-lg animate-fade-up delay-300"
            onClick={onStart}
            aria-label="Start learning Area and Perimeter"
          >
            🚀 Start Learning
          </button>
          {state.stagesCompleted.length > 0 && (
            <p className="hero-resume-hint animate-fade-in delay-500">
              ✅ Progress saved — you can continue where you left off!
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
