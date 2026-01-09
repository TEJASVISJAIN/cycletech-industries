import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './Header.css';

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      // Get current scroll position
      const scrollY = window.scrollY;
      
      // Lock body scroll
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
    } else {
      // Get the scroll position from the body top value
      const scrollY = document.body.style.top;
      
      // Restore body scroll
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      
      // Restore scroll position
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo" onClick={closeMobileMenu}>
          <span className="material-symbols-outlined">pedal_bike</span>
          <h2>CycleTech Industries</h2>
        </Link>
        <div className="nav-section">
          <nav className="nav-links">
            <Link to="/catalog">Products</Link>
            <Link to="/manufacturing">Capabilities</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <Link to="/contact" className="quote-button">
            Get a Quote
          </Link>
        </div>
        <button className="mobile-menu-icon" onClick={toggleMobileMenu} aria-label="Toggle mobile menu">
          <span className="material-symbols-outlined">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav-links">
          <Link to="/" onClick={closeMobileMenu}>Home</Link>
          <Link to="/catalog" onClick={closeMobileMenu}>Products</Link>
          <Link to="/manufacturing" onClick={closeMobileMenu}>Capabilities</Link>
          <Link to="/about" onClick={closeMobileMenu}>About Us</Link>
          <Link to="/contact" onClick={closeMobileMenu}>Contact</Link>
        </nav>
        <Link to="/contact" className="mobile-quote-button" onClick={closeMobileMenu}>
          Get a Quote
        </Link>
      </div>
      
      {/* Backdrop Overlay - rendered via portal to document.body */}
      {mobileMenuOpen && createPortal(
        <div className="mobile-menu-backdrop" onClick={closeMobileMenu}></div>,
        document.body
      )}
    </header>
  );
}

export default Header;
