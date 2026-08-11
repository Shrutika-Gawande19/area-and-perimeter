import './BuildARectangleSim.css';

/**
 * CompositeSplitterSim — STUB for v1
 * The L-shaped composite splitter is reserved for v2 per implementation plan.
 */
export default function CompositeSplitterSim({ onComplete }) {
  return (
    <div className="sim-panel" style={{ textAlign: 'center', gap: 'var(--space-6)' }}>
      <div className="sim-header">
        <div className="sim-title">🔷 Composite Shape Splitter</div>
        <p className="sim-instruction">
          ⭐ <strong>Stretch Challenge</strong> — Coming Soon!
        </p>
      </div>
      <div style={{
        padding: 'var(--space-10)',
        background: 'rgba(255,255,255,0.04)',
        borderRadius: 'var(--radius-md)',
        border: '2px dashed rgba(255,255,255,0.15)'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>🔷</div>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
          The Composite Shape Splitter lets you draw a line to split an L-shaped room
          into two rectangles and calculate the total area.
        </p>
        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-muted)' }}>
          Available in v2 — keep practising and come back to master it! 🚀
        </p>
      </div>
      <button className="btn btn-outline" onClick={() => onComplete?.()}>
        Continue to Practice →
      </button>
    </div>
  );
}
