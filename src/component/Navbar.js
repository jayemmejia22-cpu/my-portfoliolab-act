// src/components/Navbar.js
import React, { useState, useEffect } from 'react';

const links = [
  { id: 'home',    label: 'Home',    icon: '🏠' },
  { id: 'about',   label: 'About',   icon: '👤' },
  { id: 'skills',  label: 'Skills',  icon: '⚡' },
  { id: 'contact', label: 'Contact', icon: '✉️' },
];

function Navbar({ currentPage, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id) => {
    navigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav className={`navbar-custom ${scrolled ? 'scrolled' : ''}`}>
        <a className="nav-logo" href="#" onClick={(e) => { e.preventDefault(); handleNav('home'); }}>
          <div className="logo-icon">P</div>
          Portfolio
        </a>
        <ul className="nav-links-desktop">
          {links.map(l => (
            <li key={l.id}>
              <a
                href="#"
                className={currentPage === l.id ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); handleNav(l.id); }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="mobile-dropdown">
          {links.map(l => (
            <a key={l.id} href="#" className={currentPage === l.id ? 'active' : ''}
              onClick={(e) => { e.preventDefault(); handleNav(l.id); }}>
              {l.icon} {l.label}
            </a>
          ))}
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav">
        {links.map(l => (
          <a key={l.id} href="#"
            className={currentPage === l.id ? 'active' : ''}
            onClick={(e) => { e.preventDefault(); handleNav(l.id); }}>
            <span className="mb-icon">{l.icon}</span>
            {l.label}
          </a>
        ))}
      </nav>
    </>
  );
}

export default Navbar;