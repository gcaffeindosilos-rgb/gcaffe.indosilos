import { useEffect, useState } from 'react';
const links=[['Home','#home'],['About Us','#about'],['Solutions','#solutions'],['Manufacturing','#manufacturing'],['Lbr Group','#lbr-group']];
export default function Header({ isHome = false }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => {
      setScrolled(isHome && window.scrollY > 80);
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, [isHome]);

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
      <header className={`header ${isHome ? 'home-header' : ''} ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav">
          <a className="logo" href="#home" aria-label="Indo Silos home">
            <img
              src="/Indo-Silos-Logo.png"
              alt="Indo Silos — Complete Storage Solutions"
            />
          </a>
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
              <a key={path} href={path} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact Us
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
