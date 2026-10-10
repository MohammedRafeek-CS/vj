import React from 'react';
import { Instagram } from './Icons';
import { CONFIG } from '../config';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">
              <img src="/images/logo.jpg" alt="Logo" className="footer-logo-img" />
              Viju's Make Over
            </h2>
            <p className="footer-desc">
              Welcome to Viju's Make Over, a premium beauty studio and academy dedicated to enhancing your natural beauty. We specialize in creating flawless looks for your most special days and offering professional beauty education for aspiring artists.
            </p>
            <div className="footer-social">
              <a href={CONFIG.instagram} target="_blank" rel="noreferrer" className="social-link">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Beauty Services</h3>
            <ul>
              <li><a href="#services">Hair Styling</a></li>
              <li><a href="#services">Party Makeup</a></li>
              <li><a href="#services">Skin Care</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>Beauty Academy</h3>
            <ul>
              <li><a href="#academy">Bridal Course</a></li>
              <li><a href="#academy">Self-Makeup Course</a></li>
              <li><a href="#academy">Hairstyling Course</a></li>
              <li><a href="#academy">Beautician Course</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Viju's Make Over. All Rights Reserved.</p>
        </div>
      </div>

      <style>{`
        .footer {
          background: #2a2a2a;
          color: #f1f1f1;
          padding: 5rem 0 2rem;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }
        .footer-logo {
          font-family: var(--font-serif);
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: var(--primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer-logo-img {
          height: 40px;
          width: 40px;
          border-radius: 50%;
          object-fit: cover;
        }
        .footer-desc {
          color: #b0b0b0;
          margin-bottom: 1.5rem;
          line-height: 1.8;
          max-width: 450px;
        }
        .footer-social {
          display: flex;
          gap: 1rem;
        }
        .social-link {
          background: rgba(255,255,255,0.1);
          width: 40px; height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }
        .social-link:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-3px);
        }
        .footer-links h3 {
          color: white;
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          position: relative;
          padding-bottom: 0.5rem;
        }
        .footer-links h3::after {
          content: '';
          position: absolute;
          left: 0; bottom: 0;
          width: 30px;
          height: 2px;
          background: var(--primary);
        }
        .footer-links ul {
          list-style: none;
        }
        .footer-links li {
          margin-bottom: 0.75rem;
        }
        .footer-links a {
          color: #b0b0b0;
          transition: color 0.3s;
        }
        .footer-links a:hover {
          color: var(--primary);
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.1);
          padding-top: 2rem;
          text-align: center;
          color: #b0b0b0;
          font-size: 0.9rem;
        }
        
        @media (max-width: 992px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 576px) {
          .footer-grid { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
