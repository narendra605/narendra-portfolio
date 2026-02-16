import React from 'react';
import { Code } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__content">
          <div className="footer__logo">
            <div className="footer__logo-icon">
              <Code className="footer__icon" />
            </div>
            <span className="footer__logo-text">Portfolio</span>
          </div>
          <p className="footer__copyright">
            © 2026 . All rights reserved. Made with ❤️
          </p>
          <div className="footer__links">
            <a href="#" className="footer__link">Privacy</a>
            <a href="#" className="footer__link">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
