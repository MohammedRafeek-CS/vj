import React from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config';

const BridalSection = () => {
  const handleBooking = (type) => {
    const msg = encodeURIComponent(`Hi Viju's Make Over, I would like to book a ${type} makeup service.`);
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <section id="bridal" className="bg-white bridal-section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Every Wedding Deserves a Beautiful Beginning</h2>
          <p className="section-subtitle">
            From traditional South Indian bridal looks to modern transformations, we ensure you look stunning on your big day.
          </p>
        </div>

        <div className="bridal-grid">
          <motion.div
            className="bridal-card large-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img src="/images/vj16.png" alt="South Indian Bridal Makeup" loading="lazy" width="600" height="800" />
            <div className="bridal-overlay">
              <h3>South Indian Bridal Makeup</h3>
              <button onClick={() => handleBooking("Bridal")} className="btn btn-primary mt-3">Book Bridal Makeup</button>
            </div>
          </motion.div>

          <div className="bridal-subgrid">
            <motion.div
              className="bridal-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img src="/images/21.png" alt="Modern Bridal Looks" loading="lazy" width="600" height="400" />
              <div className="bridal-overlay small-overlay">
                <h4>Modern Bridal</h4>
              </div>
            </motion.div>

            <motion.div
              className="bridal-card"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <img src="/images/groom.jpg" alt="Groom Makeup" loading="lazy" width="600" height="400" />
              <div className="bridal-overlay small-overlay">
                <h4>Groom Styling</h4>
                <button onClick={() => handleBooking("Groom")} className="btn btn-outline bg-white btn-sm mt-2">Book Groom Makeup</button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .bridal-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .bridal-subgrid {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 1.5rem;
        }
        .bridal-card {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .bridal-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }
        .bridal-card:hover img {
          transform: scale(1.05);
        }
        .large-card {
          min-height: 500px;
        }
        .bridal-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2.5rem;
          color: white;
        }
        .small-overlay {
          padding: 1.5rem;
        }
        .bridal-overlay h3 {
          color: white;
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        .bridal-overlay h4 {
          color: white;
          font-size: 1.5rem;
        }
        .mt-3 { margin-top: 1rem; }
        .mt-2 { margin-top: 0.5rem; }
        .bg-white { background-color: var(--white); }
        
        @media (max-width: 992px) {
          .bridal-grid { grid-template-columns: 1fr; }
          .large-card { min-height: 400px; }
          .bridal-subgrid { grid-template-columns: 1fr 1fr; grid-template-rows: 1fr; }
        }
        @media (max-width: 576px) {
          .bridal-subgrid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};

export default BridalSection;
