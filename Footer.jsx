import { navLinks } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer-section glass-panel">
      <div className="container footer-container">
        <div className="footer-brand">
          <a href="#hero" className="logo font-display">
            CYBER<span style={{ color: 'var(--neon-cyan)' }}>PARALLAX</span>
          </a>
          <p className="footer-tagline">Engineered for immersive digital motion.</p>
        </div>
        
        <div className="footer-links">
          {navLinks.map(link => (
            <a key={link.id} href={`#${link.id}`}>{link.label}</a>
          ))}
        </div>
        
        <div className="footer-social">
          <a href="#github">GITHUB</a>
          <a href="#twitter">TWITTER</a>
          <a href="#linkedin">LINKEDIN</a>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 CYBER PARALLAX. Built for immersive digital motion.</p>
      </div>
    </footer>
  );
}
