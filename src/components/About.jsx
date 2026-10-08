import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About = () => {
  const features = [
    "Bridal beauty expertise",
    "Groom makeup and grooming",
    "Personalized hairstyles",
    "Beauty and skincare services",
    "Professional beauty training"
  ];

  return (
    <section id="about" className="bg-white">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/vj00.png"
              alt="VJ Make Over Studio"
              className="about-image"
              loading="lazy"
              width="600"
              height="800"
            />
            <div className="about-badge">
              <span className="badge-title">Passion</span>
              <span className="badge-subtitle">for Beauty</span>
            </div>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title">Your Beauty, Our Passion</h2>
            <p className="about-text">
              Welcome to VJ Make Over, a premium beauty studio and academy dedicated to enhancing your natural beauty.
              We specialize in creating flawless looks for your most special days and offering professional beauty education
              for aspiring artists.
            </p>

            <ul className="feature-list">
              {features.map((feature, idx) => (
                <li key={idx}>
                  <CheckCircle className="feature-icon" size={20} />
                  {feature}
                </li>
              ))}
            </ul>

            <a href="#services" className="btn btn-primary mt-4">Discover More</a>
          </motion.div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .about-image-wrapper {
          position: relative;
        }
        .about-image {
          width: 100%;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }
        .about-badge {
          position: absolute;
          bottom: -20px;
          right: -20px;
          background: var(--white);
          padding: 2rem;
          border-radius: 50%;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          text-align: center;
          width: 150px;
          height: 150px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          border: 4px solid var(--primary-light);
        }
        .badge-title {
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 1.2rem;
          color: var(--primary-dark);
        }
        .badge-subtitle {
          font-size: 0.9rem;
          color: var(--text-light);
        }
        .about-text {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          color: var(--text-light);
        }
        .feature-list {
          list-style: none;
          margin-bottom: 2rem;
        }
        .feature-list li {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          font-weight: 500;
        }
        .feature-icon {
          color: var(--primary);
        }
        .mt-4 { margin-top: 1.5rem; }
        
        @media (max-width: 992px) {
          .about-grid { grid-template-columns: 1fr; gap: 3rem; }
          .about-badge { bottom: -10px; right: 10px; }
        }
      `}</style>
    </section>
  );
};

export default About;
