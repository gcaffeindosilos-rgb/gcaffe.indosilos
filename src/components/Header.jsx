import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
const links=[['Home','/'],['About Us','/about'],['Solutions','/solutions'],['Manufacturing','/manufacturing'],['Lbr Group','/lbr-group']];
export default function Header({ isHome = false }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!isHome && (
        <div className="topbar">
          <div className="container">
            <span>INDO SILOS · AN LBR GROUP COMPANY</span>
            <span>MODERN ENGINEERING · PRECISION MANUFACTURING</span>
          </div>
        </div>
      )}
      <header className={`header ${isHome ? 'home-header' : ''}`}>
        <div className="container nav">
          <Link className="logo" to="/" aria-label="Indo Silos home">
            <img
              src="/Indo-Silos-Logo.png"
              alt="Indo Silos — Complete Storage Solutions"
            />
          </Link>
          <button
            className="menu"
            aria-label="Open navigation"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
          <nav className={`navlinks ${open ? 'open' : ''}`}>
            {links.map(([label, path]) => (
              <NavLink
                end={path === '/'}
                key={path}
                to={path}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              className="navcta"
              to="/contact"
              onClick={() => setOpen(false)}
            >
              Contact Us
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}
