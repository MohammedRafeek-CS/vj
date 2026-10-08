import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Instagram } from './Icons';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Bridal & Groom', href: '#bridal' },
    { name: 'Beauty Courses', href: '#academy' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="logo">
          <img src="/images/logo.jpg" alt="Logo" className="nav-logo-img" />
          VJ Make Over
        </a>

        {/* Desktop Nav */}
        <div className="desktop-nav">
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <a href="https://www.instagram.com/vijusmakeover/" target="_blank" rel="noreferrer" className="social-icon">
              <Instagram size={20} />
            </a>
            <a href="#contact" className="btn btn-primary btn-sm">
              Book Appointment
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-nav"
          >
            <ul className="mobile-nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={() => setIsMobileMenuOpen(false)}>{link.name}</a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn btn-primary w-full" onClick={() => setIsMobileMenuOpen(false)}>
              Book Appointment
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          padding: 1.5rem 0;
          background: transparent;
        }
        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary-dark);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .nav-logo-img {
          height: 40px;
          width: 40px;
          border-radius: 50%;
          object-fit: cover;
        }
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2rem;
        }
        .nav-links {
          display: flex;
          list-style: none;
          gap: 1.5rem;
        }
        .nav-links a {
          font-weight: 500;
          font-size: 0.95rem;
          transition: color 0.3s;
        }
        .nav-links a:hover {
          color: var(--primary);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .social-icon {
          color: var(--primary-dark);
          transition: transform 0.3s;
        }
        .social-icon:hover {
          transform: scale(1.1);
        }
        .btn-sm {
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
        }
        .mobile-toggle {
          display: none;
          background: none;
          color: var(--primary-dark);
        }
        .mobile-nav {
          position: absolute;
          top: 100%; left: 0; right: 0;
          background: var(--white);
          padding: 1rem 20px 2rem;
          box-shadow: 0 10px 20px rgba(0,0,0,0.05);
          display: none;
        }
        .mobile-nav-links {
          list-style: none;
          margin-bottom: 1.5rem;
        }
        .mobile-nav-links a {
          display: block;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--primary-light);
          font-weight: 500;
        }
        .w-full { width: 100%; }
        
        @media (max-width: 992px) {
          .desktop-nav { display: none; }
          .mobile-toggle { display: block; }
          .mobile-nav { display: block; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
