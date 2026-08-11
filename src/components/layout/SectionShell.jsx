import './SectionShell.css';

/**
 * SectionShell — reusable section wrapper
 * @param {string} id - Unique section ID for anchor links
 * @param {string} title - Section heading
 * @param {string} subtitle - Section subheading
 * @param {'default'|'accent'|'dark'} variant - Background variant
 * @param {string} emoji - Optional emoji prefix for title
 */
export default function SectionShell({ id, title, subtitle, variant = 'default', emoji, children, className = '' }) {
  return (
    <section id={id} className={`section-shell section-shell--${variant} ${className}`}>
      <div className="section-shell-inner">
        {(title || subtitle) && (
          <header className="section-shell-header">
            {title && (
              <h2 className="section-title">
                {emoji && <span className="section-emoji" aria-hidden="true">{emoji}</span>}
                {title}
              </h2>
            )}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
