import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Instagram } from './Icons';
import { CONFIG } from '../config';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['All', 'Bridal', 'Groom', 'Hair', 'Party', 'Beauty'];

  // 12 specific images as requested
  const images = [
    { id: 1, category: 'Bridal', src: '/images/vj1.png', alt: 'Bridal Makeup 1' },
    { id: 2, category: 'Bridal', src: '/images/vj14.png', alt: 'Bridal Makeup 2' },
    { id: 3, category: 'Bridal', src: '/images/vj6.png', alt: 'Bridal Makeup 3' },
    { id: 4, category: 'Bridal', src: '/images/vj4.png', alt: 'Bridal Makeup 4' },

    { id: 5, category: 'Groom', src: '/images/vj17.png', alt: 'Groom Makeup 1' },
    { id: 6, category: 'Groom', src: '/images/vj9.png', alt: 'Groom Makeup 2' },

    { id: 7, category: 'Hair', src: '/images/vj10.png', alt: 'Bridal Hairstyle 1' },
    { id: 8, category: 'Hair', src: '/images/vj11.png', alt: 'Bridal Hairstyle 2' },

    { id: 9, category: 'Party', src: '/images/vj12.png', alt: 'Party Makeup 1' },
    { id: 10, category: 'Party', src: '/images/vj13.png', alt: 'Party Makeup 2' },

    { id: 11, category: 'Beauty', src: '/images/vj5.png', alt: 'Facial Treatment' },
    { id: 12, category: 'Beauty', src: '/images/vj15.png', alt: 'Nail Art' },
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section id="gallery" className="bg-white">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Client Portfolio</h2>
          <p className="section-subtitle">A glimpse into our beautiful transformations.</p>
        </div>

        <div className="gallery-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="gallery-grid">
          <AnimatePresence>
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={img.id}
                className="gallery-item"
                onClick={() => setLightboxIndex(idx)}
              >
                <img src={img.src.includes('unsplash') ? `${img.src}&w=600` : img.src} alt={img.alt} loading="lazy" width="300" height="400" />
                <div className="gallery-item-overlay">
                  <span>{img.category}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="text-center mt-5">
          <a href={CONFIG.instagram} target="_blank" rel="noreferrer" className="btn btn-outline">
            <Instagram size={20} className="mr-2" />
            View More on Instagram
          </a>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="lightbox" onClick={() => setLightboxIndex(null)}>
            <button className="lightbox-close"><X size={30} /></button>
            <button className="lightbox-prev" onClick={prevImage}><ChevronLeft size={40} /></button>

            <motion.img
              key={lightboxIndex}
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].alt}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />

            <button className="lightbox-next" onClick={nextImage}><ChevronRight size={40} /></button>
            <div className="lightbox-caption">{filteredImages[lightboxIndex].alt}</div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .gallery-filters {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        .filter-btn {
          background: transparent;
          border: 1px solid var(--primary-light);
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          color: var(--text-light);
          font-weight: 500;
          transition: all 0.3s;
        }
        .filter-btn.active, .filter-btn:hover {
          background: var(--primary);
          color: var(--white);
          border-color: var(--primary);
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .gallery-item {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          aspect-ratio: 4/5;
        }
        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .gallery-item:hover img {
          transform: scale(1.1);
        }
        .gallery-item-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.4);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .gallery-item:hover .gallery-item-overlay {
          opacity: 1;
        }
        .gallery-item-overlay span {
          color: white;
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 600;
          transform: translateY(20px);
          transition: transform 0.3s;
        }
        .gallery-item:hover .gallery-item-overlay span {
          transform: translateY(0);
        }
        .mr-2 { margin-right: 0.5rem; }
        .mt-5 { margin-top: 3rem; }
        
        /* Lightbox */
        .lightbox {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.9);
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
        }
        .lightbox-img {
          max-width: 90vw;
          max-height: 80vh;
          object-fit: contain;
          border-radius: 8px;
        }
        .lightbox-close {
          position: absolute;
          top: 2rem;
          right: 2rem;
          color: white;
          background: none;
        }
        .lightbox-prev, .lightbox-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          color: white;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          width: 50px; height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s;
        }
        .lightbox-prev:hover, .lightbox-next:hover {
          background: rgba(255,255,255,0.3);
        }
        .lightbox-prev { left: 2rem; }
        .lightbox-next { right: 2rem; }
        .lightbox-caption {
          color: white;
          margin-top: 1rem;
          font-size: 1.2rem;
        }
        
        @media (max-width: 768px) {
          .lightbox-prev { left: 0.5rem; }
          .lightbox-next { right: 0.5rem; }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
