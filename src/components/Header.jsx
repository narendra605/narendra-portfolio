import React from 'react';
import { Menu, X, Code, Download } from 'lucide-react';
import './Header.css';

export default function Header({ scrolled, mobileMenuOpen, setMobileMenuOpen, activeSection, scrollToSection }) {
  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="header__container">
        <div className="header__content">
          {/* Logo */}
          <div className="header__logo" onClick={() => scrollToSection('home')}>
            <div className="header__logo-icon">
              <Code className="header__icon" />
            </div>
            <span className="header__logo-text">Portfolio</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="header__nav">
            {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`header__nav-link ${activeSection === section ? 'header__nav-link--active' : ''}`}
              >
                {section}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="header__actions">
            <a
              href="/resume.pdf"
              className="header__btn-resume"
              download
            >
              <Download className="header__btn-icon" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="header__menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="header__toggle-icon" /> : <Menu className="header__toggle-icon" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="header__mobile-menu">
            <nav className="header__mobile-nav">
              {['home', 'about', 'skills', 'projects', 'experience', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="header__mobile-link"
                >
                  {section}
                </button>
              ))}
              <a
                href="/resume.pdf"
                className="header__mobile-btn"
                download
              >
                <Download className="header__btn-icon" />
                <span>Resume</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
