import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, Settings } from 'lucide-react';
import ClinicLogoMark from '../assets/icons/ClinicLogoMark';
import Button from './Button';
import { useSiteData } from '../context/SiteDataContext';
import '../styles/navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { website, clinics } = useSiteData();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="container top-strip__inner">
          <span className="top-strip__tag">
            <span className="top-strip__dot" aria-hidden="true" />
            {website.brand.name} — {website.brand.doctorTagline} (MS, MCh Orthopaedics)
          </span>
          <div className="top-strip__right">
            <span>
              {website.brand.sinceText} • {clinics.length} Clinic Locations
            </span>
            <Link to="/admin" className="top-strip__admin-pill">
              <Settings size={13} />
              Admin Panel
            </Link>
          </div>
        </div>
      </div>

      <div className="container navbar">
        <Link to="/" className="navbar__logo" aria-label="Mahavir Clinic Home">
          <ClinicLogoMark size={42} />
          <div className="navbar__logo-text">
            <span className="navbar__brand-en">{website.brand.name}</span>
            <span className="navbar__brand-hi">{website.brand.hindiName}</span>
          </div>
        </Link>

        <nav className="navbar__menu" aria-label="Primary Navigation">
          {website.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__desktop-cta">
            <Button to="/contact" variant="primary" size="sm">
              <PhoneCall size={16} />
              Contact Us
            </Button>
          </div>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`navbar__mobile-drawer ${menuOpen ? 'navbar__mobile-drawer--open' : ''}`}
      >
        <nav className="navbar__mobile-links" aria-label="Mobile Navigation">
          {website.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'navbar__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Admin Panel
          </NavLink>
        </nav>

        <Button to="/contact" variant="primary" style={{ width: '100%' }}>
          <PhoneCall size={16} />
          Contact Us
        </Button>
      </div>
    </header>
  );
}
