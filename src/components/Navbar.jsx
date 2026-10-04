import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes, FaDownload, FaChevronRight } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';
import { profile } from '../data/portfolioData';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Drawer khula ho to page scroll band, Escape se band ho jaye
  useEffect(() => {
    document.body.classList.toggle('no-scroll', mobileOpen);
    if (!mobileOpen) return;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [mobileOpen]);

  const close = () => setMobileOpen(false);

  return (
    <header className={mobileOpen ? 'nav-open' : ''}>
      <nav className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={close}>
            <img src="/favicon.svg" alt="" className="brand-mark" />
            {profile.name}
          </Link>

          <div className="nav-links">
            {LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className="nav-link">
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            <a href={profile.resume} download className="btn btn-primary btn-sm nav-resume-btn">
              <FaDownload /> Resume
            </a>
            <button
              className="icon-btn nav-burger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </nav>

      <div className="mobile-overlay" onClick={close} aria-hidden="true" />
      <aside className="mobile-menu" aria-hidden={!mobileOpen}>
        <div className="mobile-menu-head">
          <Link to="/" className="brand" onClick={close}>
            <img src="/favicon.svg" alt="" className="brand-mark" />
            {profile.name}
          </Link>
          <button className="icon-btn" onClick={close} aria-label="Close menu">
            <FaTimes />
          </button>
        </div>

        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/'} className="mobile-link" onClick={close}>
            {link.label} <FaChevronRight size={11} />
          </NavLink>
        ))}

        <a href={profile.resume} download className="btn btn-primary btn-block">
          <FaDownload /> Download Resume
        </a>
      </aside>
    </header>
  );
}
