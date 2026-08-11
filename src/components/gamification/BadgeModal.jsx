import { useEffect } from 'react';
import { getBadgeDef } from '../../engine/scoring';
import './BadgeModal.css';

export default function BadgeModal({ badgeId, onClose }) {
  const badge = getBadgeDef(badgeId);

  useEffect(() => {
    // Auto-focus the close button for accessibility
    const btn = document.getElementById('badge-close-btn');
    if (btn) btn.focus();
  }, []);

  if (!badge) return null;

  return (
    <div className="badge-modal-overlay">
      <div className="badge-modal-content glass-card animate-scale-in" role="dialog" aria-modal="true" aria-labelledby="badge-title">
        <div className="badge-modal-rays" aria-hidden="true" />
        
        <div className="badge-modal-icon-container">
          <div className="badge-modal-icon" style={{ background: badge.color }}>
            {badge.icon}
          </div>
        </div>

        <h3 id="badge-title" className="badge-modal-title">New Badge Unlocked!</h3>
        <div className="badge-modal-name">{badge.name}</div>
        <p className="badge-modal-desc">{badge.description}</p>

        <button id="badge-close-btn" className="btn btn-primary" onClick={onClose}>
          Awesome! 🚀
        </button>
      </div>
    </div>
  );
}
