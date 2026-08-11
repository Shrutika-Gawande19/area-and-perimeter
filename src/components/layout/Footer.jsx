import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-breadcrumb">
          <a href="https://intelliasg.com" className="footer-link">Intellia SG</a>
          <span className="footer-sep">›</span>
          <a href="https://intelliasg.com/courses/grade-4-math" className="footer-link">Grade 4 Math</a>
          <span className="footer-sep">›</span>
          <span className="footer-current">Area &amp; Perimeter</span>
        </div>

        <div className="footer-related">
          <span className="footer-related-label">Related Lessons:</span>
          <a href="#" className="footer-related-link">Equal Groups (Grade 1)</a>
          <a href="#" className="footer-related-link">Fractions (Grade 4)</a>
          <a href="#" className="footer-related-link">Geometry (Grade 5)</a>
        </div>

        <div className="footer-meta">
          <div className="footer-lesson-info">
            <span className="chip chip-blue">G4-MEAS-4.1</span>
            <span className="footer-syllabus">
              Covers: Common Core 4.MD.A.3 · Singapore MOE P4 · UK KS2 · Cambridge Primary Stage 4
            </span>
          </div>
        </div>

        <p className="footer-copy">
          © 2024 Intellia SG · Built for Grade 4 learners around the world 🌍
        </p>
      </div>
    </footer>
  );
}
