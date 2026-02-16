import React, { useState, useEffect, useRef } from 'react';
import './Header.css';
import divineLogo from '../assets/divine.png'; // adjust path if needed

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const toggleRef = useRef(null);

  // Toggle mobile menu
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        mobileMenuRef.current && 
        !mobileMenuRef.current.contains(e.target) && 
        toggleRef.current && 
        !toggleRef.current.contains(e.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    
    // Cleanup event listener
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="site-header">
        <nav className="nav-container">
          {/* Toggle button appears on RIGHT in mobile */}
          <button 
            className="menu-toggle" 
            id="toggle"
            ref={toggleRef}
            onClick={toggleMobileMenu}
          >
            <i className="fas fa-bars"></i>
          </button>

          {/* Desktop navigation left */}
          <div className="nav-left">
            <a href="/menu" className="active">MENU</a>
            <a href="/drink">DRINKS</a>
            <a href="/specials">SPECIALS</a>
          </div>

          {/* Logo stays centered in desktop, left in mobile */}
          <div className="nav-logo">
            <a href="/">
            <img 
  src={divineLogo}
  alt="Divine Wolf Logo"
/>
            </a>
          </div>

          {/* Desktop navigation right */}
          <div className="nav-right">
            <a href="/catering">CATERING</a>
            <a href="/hookah">HOOKAH</a>
            <a href="/about">ABOUT</a>
            <div className="nav-social">
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-google"></i>
            </div>
          </div>
        </nav>
      </header>

      {/* ================= MOBILE MENU ================= */}
      <div 
        className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`} 
        id="mobileMenu"
        ref={mobileMenuRef}
      >
        <button 
          className="close-menu" 
          id="closeMenu"
          onClick={closeMobileMenu}
        >
          <i className="fas fa-times"></i>
        </button>
        <a href="/menu" onClick={closeMobileMenu}>MENU</a>
        <a href="/drink" onClick={closeMobileMenu}>DRINKS</a>
        <a href="/specials" onClick={closeMobileMenu}>SPECIALS</a>
        <a href="/catering" onClick={closeMobileMenu}>CATERING</a>
        <a href="/hookah" onClick={closeMobileMenu}>HOOKAH</a>
        <a href="/about" onClick={closeMobileMenu}>ABOUT</a>
      </div>
    </>
  );
};

export default Header;