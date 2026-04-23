// src/components/Footer.jsx
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>BILL^RY x K3NTR3LL3</h3>
          <p>Timeless luxury. Modern minimalism.</p>
        </div>
        <div className="footer-links">
          <span>© 2026 — Atelier Collection</span>
          <a href="/">Privacy</a>
          <a href="/">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;