import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="tagline">Unleash Your True Beauty</span>
          <h1 className="hero-title">Viju's Make Over</h1>
          <p className="hero-description">
            Welcome to Viju's Make Over, a premium beauty studio and academy dedicated to enhancing your natural beauty.
            We specialize in creating flawless looks for your most special days and offering professional beauty education for aspiring artists.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Book an Appointment</a>
            <a href="#services" className="btn btn-outline hero-btn-outline">Explore Our Services</a>
            <a href="#academy" className="btn btn-outline hero-btn-outline">Join Beauty Courses</a>
          </div>
        </motion.div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background-image: url('/images/hero-bg.jpg');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          padding-top: 80px;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(255,245,242,0.8), rgba(212,154,137,0.6));
        }
        .hero-content {
          position: relative;
          z-index: 10;
          max-width: 800px;
        }
        .tagline {
          display: block;
          font-family: var(--font-sans);
          text-transform: uppercase;
          letter-spacing: 3px;
          color: var(--primary-dark);
          font-weight: 600;
          margin-bottom: 1rem;
        }
        .hero-title {
          font-size: 5rem;
          color: var(--text-dark);
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }
        .hero-description {
          font-size: 1.2rem;
          color: var(--text-dark);
          margin-bottom: 2.5rem;
          font-weight: 500;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .hero-btn-outline {
          border-color: var(--text-dark);
          color: var(--text-dark);
        }
        .hero-btn-outline:hover {
          background-color: var(--text-dark);
          color: var(--white);
        }
        
        @media (max-width: 768px) {
          .hero {
            padding-top: 60px;
            min-height: 85vh;
            background-size: 100% auto; /* Makes the image fully visible across the width */
            background-repeat: no-repeat;
            background-position: top center;
            background-color: #dfb2a4; /* Smooth fallback color to blend with the image */
            background-attachment: scroll;
          }
          .hero-overlay {
            /* Create a gradient that blends the bottom of the image smoothly */
            background: linear-gradient(to bottom, rgba(255,245,242,0.6) 0%, rgba(223,178,164,0.95) 40%, rgba(212,154,137,1) 100%);
          }
          .hero-content {
            padding: 1rem;
            margin-top: 2rem; /* Push text down slightly to let the image show at the top */
          }
          .hero-title { font-size: 2.8rem; margin-bottom: 1rem; }
          .hero-description { font-size: 1rem; margin-bottom: 2rem; color: var(--text-dark); font-weight: 500; }
          .hero-buttons { gap: 0.8rem; }
          .hero-buttons .btn { font-size: 0.9rem; padding: 0.7rem 1.2rem; width: 100%; margin-bottom: 0.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
