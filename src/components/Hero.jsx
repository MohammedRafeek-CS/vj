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
          <h1 className="hero-title">VJ Make Over</h1>
          <p className="hero-description">
            Your beauty, our passion. Discover flawless bridal makeovers, elegant groom styling, 
            gorgeous hairstyles, personalized beauty treatments, and professional beauty courses.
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
          background-image: url('https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&q=80&w=1600');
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
          .hero-title { font-size: 3rem; }
          .hero-description { font-size: 1rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
