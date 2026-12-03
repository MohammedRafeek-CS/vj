import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Instagram } from './Icons';
import { CONFIG } from '../config';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['All', 'Bridal', 'Groom', 'Hair', 'Party', 'Fashion', 'Bridal Bouquet'];

  // Gallery images with 2 additional photos per category
  const images = [
    { id: 1, category: 'Bridal', src: '/images/vj1.png', alt: 'Bridal Makeup 1' },
    { id: 2, category: 'Bridal', src: '/images/vj14.png', alt: 'Bridal Makeup 2' },
    { id: 3, category: 'Bridal', src: '/images/vj6.png', alt: 'Bridal Makeup 3' },
    { id: 4, category: 'Bridal', src: '/images/brd2.jpeg', alt: 'Bridal Makeup 4' },
    { id: 13, category: 'Bridal', src: '/images/brd1.jpeg', alt: 'Bridal Makeup 5' },
    { id: 14, category: 'Bridal', src: '/images/vj8.png', alt: 'Bridal Makeup 6' },
    { id: 60, category: 'Bridal', src: '/images/vj4.png', alt: 'Bridal Makeup 7' },

    { id: 5, category: 'Groom', src: '/images/vj17.png', alt: 'Groom Makeup 1' },
    { id: 6, category: 'Groom', src: '/images/gr12.jpeg', alt: 'Groom Makeup 2' },
    { id: 15, category: 'Groom', src: '/images/grm1.jpeg', alt: 'Groom Makeup 3' },
    { id: 16, category: 'Groom', src: '/images/grm4.jpeg', alt: 'Groom Makeup 4' },
    { id: 57, category: 'Groom', src: '/images/vj40.png', alt: 'Groom Makeup 5' },
    { id: 58, category: 'Groom', src: '/images/gm1.jpeg', alt: 'Groom Makeup 6' },
    { id: 59, category: 'Groom', src: '/images/groom.jpg', alt: 'Groom Makeup 7' },


    { id: 7, category: 'Hair', src: '/images/har1.jpeg', alt: 'Bridal Hairstyle 1' },
    { id: 8, category: 'Hair', src: '/images/har3.jpeg', alt: 'Bridal Hairstyle 2' },
    { id: 17, category: 'Hair', src: '/images/har4.jpeg', alt: 'Bridal Hairstyle 3' },
    { id: 18, category: 'Hair', src: '/images/har6.jpeg', alt: 'Bridal Hairstyle 4' },
    { id: 48, category: 'Hair', src: '/images/h1.jpeg', alt: 'Bridal Hairstyle 4' },
    { id: 49, category: 'Hair', src: '/images/h2.jpeg', alt: 'Bridal Hairstyle 4' },
    { id: 50, category: 'Hair', src: '/images/h4.jpeg', alt: 'Bridal Hairstyle 4' },
    { id: 51, category: 'Hair', src: '/images/h5.jpeg', alt: 'Bridal Hairstyle 4' },
    { id: 52, category: 'Hair', src: '/images/har8.jpeg', alt: 'Bridal Hairstyle 4' },

    { id: 9, category: 'Party', src: '/images/vj12.png', alt: 'Party Makeup 1' },
    { id: 10, category: 'Party', src: '/images/vj13.png', alt: 'Party Makeup 2' },
    { id: 19, category: 'Party', src: '/images/pt1.jpeg', alt: 'Party Makeup 3' },
    { id: 20, category: 'Party', src: '/images/pt2.jpeg', alt: 'Party Makeup 4' },

    { id: 11, category: 'Fashion', src: '/images/vj67.jpeg', alt: 'Fashion 1' },
    { id: 12, category: 'Fashion', src: '/images/vj15.png', alt: 'Fashion 2' },
    { id: 21, category: 'Fashion', src: '/images/vj16.png', alt: 'Fashion 3' },
    { id: 22, category: 'Fashion', src: '/images/fas1.jpeg', alt: 'Fashion 4' },
    { id: 40, category: 'Fashion', src: '/images/fa13.jpeg', alt: 'Fashion 5' },
    { id: 53, category: 'Fashion', src: '/images/23.png', alt: 'Fashion 6' },
    { id: 61, category: 'Fashion', src: '/images/fa7.jpeg', alt: 'Fashion 7' },
    { id: 62, category: 'Fashion', src: '/images/fa2.jpeg', alt: 'Fashion 8' },
    { id: 63, category: 'Fashion', src: '/images/fa3.jpeg', alt: 'Fashion 9' },
    { id: 64, category: 'Fashion', src: '/images/fa5.jpeg', alt: 'Fashion 10' },
    { id: 65, category: 'Fashion', src: '/images/fa8.jpeg', alt: 'Fashion 11' },
    { id: 66, category: 'Fashion', src: '/images/fa9.jpeg', alt: 'Fashion 12' },

    { id: 23, category: 'Bridal', src: '/images/brd6.jpeg', alt: 'Bridal Makeup 7' },
    { id: 24, category: 'Bridal', src: '/images/brd3.jpeg', alt: 'Bridal Makeup 8' },
    { id: 25, category: 'Bridal', src: '/images/brd7.jpeg', alt: 'Bridal Makeup 9' },
    { id: 26, category: 'Bridal', src: '/images/brd13.jpeg', alt: 'Bridal Makeup 10' },
    { id: 41, category: 'Bridal', src: '/images/brd4.jpeg', alt: 'Bridal Makeup 11' },
    { id: 42, category: 'Bridal', src: '/images/brd8.jpeg', alt: 'Bridal Makeup 12' },
    { id: 43, category: 'Bridal', src: '/images/brd9.jpeg', alt: 'Bridal Makeup 13' },
    { id: 44, category: 'Bridal', src: '/images/brd5.jpeg', alt: 'Bridal Makeup 14' },
    { id: 45, category: 'Bridal', src: '/images/brd12.jpeg', alt: 'Bridal Makeup 15' },
    { id: 46, category: 'Bridal', src: '/images/brd14.jpeg', alt: 'Bridal Makeup 16' },
    { id: 47, category: 'Bridal', src: '/images/brd15.jpeg', alt: 'Bridal Makeup 17' },
    { id: 54, category: 'Bridal', src: '/images/24.png', alt: 'Bridal Makeup 18' },
    { id: 27, category: 'Bridal Bouquet', src: '/images/bb1.jpeg', alt: 'Bridal Bouquet 1' },
    { id: 28, category: 'Bridal Bouquet', src: '/images/bb2.jpeg', alt: 'Bridal Bouquet 2' },
    { id: 29, category: 'Bridal Bouquet', src: '/images/bb3.jpeg', alt: 'Bridal Bouquet 3' },
    { id: 30, category: 'Bridal Bouquet', src: '/images/bb4.jpeg', alt: 'Bridal Bouquet 4' },
    { id: 31, category: 'Bridal Bouquet', src: '/images/bb5.jpeg', alt: 'Bridal Bouquet 5' },
    { id: 32, category: 'Bridal Bouquet', src: '/images/bb6.jpeg', alt: 'Bridal Bouquet 6' },
    { id: 33, category: 'Bridal Bouquet', src: '/images/bb7.jpeg', alt: 'Bridal Bouquet 7' },
    { id: 34, category: 'Bridal Bouquet', src: '/images/bb8.jpeg', alt: 'Bridal Bouquet 8' },
    { id: 35, category: 'Bridal Bouquet', src: '/images/bb9.jpeg', alt: 'Bridal Bouquet 9' },
    { id: 36, category: 'Bridal Bouquet', src: '/images/bb10.jpeg', alt: 'Bridal Bouquet 10' },
    { id: 37, category: 'Bridal Bouquet', src: '/images/bb11.jpeg', alt: 'Bridal Bouquet 11' },
    { id: 38, category: 'Bridal Bouquet', src: '/images/bb12.jpeg', alt: 'Bridal Bouquet 12' },
    { id: 39, category: 'Bridal Bouquet', src: '/images/bb13.jpeg', alt: 'Bridal Bouquet 13' },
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
        <div className={`gallery-layout-wrapper ${lightboxIndex !== null ? 'preview-open' : ''}`}>

          {/* Left Column: Large Image */}
          <div className="layout-left">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="featured-image-wrapper"
            >
              <img src="/images/fashion-award.jpg" alt="ing bouquet" className="featured-image" loading="lazy" />
            </motion.div>
          </div>

          {/* Right Column: Text, Filters, Grid */}
          <div className="layout-right">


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

            <div className="gallery-grid-wrapper">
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
                      <div className="gallery-item-overlay"></div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>

          </div>
          <AnimatePresence>
            {lightboxIndex !== null && (
              <motion.div
                initial={{ opacity: 0, x: 100, width: 0 }}
                animate={{ opacity: 1, x: 0, width: '45%' }}
                exit={{ opacity: 0, x: 100, width: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="side-preview-panel"
              >
                <button className="preview-close" onClick={() => setLightboxIndex(null)}><X size={24} /></button>
                <div className="preview-image-container">
                  <motion.img
                    key={lightboxIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    src={filteredImages[lightboxIndex].src}
                    alt={filteredImages[lightboxIndex].alt}
                    className="preview-img"
                  />
                </div>
                <div className="preview-info">
                  <h3>{filteredImages[lightboxIndex].alt}</h3>
                  <p>Category: {filteredImages[lightboxIndex].category}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      <style>{`
        .gallery-layout-wrapper {
          display: flex;
          align-items: stretch;
          gap: 2rem;
          position: relative;
        }
        .layout-left {
          width: 40%;
          flex-shrink: 0;
          display: flex;
        }
        .featured-image-wrapper {
          width: 100%;
          position: sticky;
          top: 80px;
          height: calc(100vh - 120px);
          max-height: 500px;
        }
        .featured-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          border-radius: 16px;
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
        }
        .layout-right {
          flex: 1;
          min-width: 0;
        }
        .gallery-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .filter-btn {
          background: transparent;
          border: 1px solid var(--primary-light);
          padding: 0.3rem 1rem;
          border-radius: 50px;
          color: var(--text-light);
          font-weight: 500;
          font-size: 0.85rem;
          transition: all 0.3s;
        }
        .filter-btn.active, .filter-btn:hover {
          background: var(--primary);
          color: var(--white);
          border-color: var(--primary);
        }
        .gallery-grid-wrapper {
          max-height: calc(100vh - 120px);
          max-height: 500px; /* Aligns with featured image max-height */
          overflow-y: auto;
          overflow-x: hidden;
          padding-right: 5px; /* Prevent scrollbar clipping */
          scrollbar-width: thin;
          scrollbar-color: var(--primary-light) transparent;
        }
        
        .gallery-grid-wrapper::-webkit-scrollbar {
          width: 4px;
        }
        .gallery-grid-wrapper::-webkit-scrollbar-track {
          background: transparent;
        }
        .gallery-grid-wrapper::-webkit-scrollbar-thumb {
          background: var(--primary-light);
          border-radius: 10px;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: 220px;
          gap: 1.5rem;
          padding-bottom: 2rem;
          grid-auto-flow: dense;
        }
        .preview-open .layout-left {
          display: none;
        }
        .preview-open .gallery-grid {
          grid-template-columns: repeat(2, 1fr);
        }
        @media (max-width: 1200px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 992px) {
          .gallery-layout-wrapper { flex-direction: column; gap: 1.5rem; }
          .layout-left { width: 100%; height: 300px; }
          .featured-image-wrapper { position: static; height: 100%; max-height: 300px; }
          .gallery-grid-wrapper { max-height: 600px; }
          .gallery-grid { grid-template-columns: repeat(3, 1fr); }
          .preview-open .gallery-grid { grid-template-columns: repeat(2, 1fr); }
          .preview-open .layout-left { display: flex; }
        }
        @media (max-width: 768px) {
          .gallery-grid-wrapper { max-height: 450px; }
          .gallery-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 180px; gap: 12px; }
          .preview-open .gallery-grid { grid-template-columns: repeat(1, 1fr); }
          .layout-left { height: 200px; }
          .featured-image-wrapper { max-height: 200px; }
        }
        @media (max-width: 480px) {
          .gallery-grid { gap: 10px; }
        }
        
        /* Masonry-style Item container */
        .gallery-item {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          width: 100%;
          height: 100%;
          background-color: var(--bg-cream); /* Prevents harsh empty spaces */
          display: block;
        }
        
        /* Grid Spans for repeating pattern (1 large, 2 small) */
        /* Desktop: 3 columns */
        .gallery-item:nth-child(3n+1) {
          grid-column: span 2;
          grid-row: span 2;
        }
        .gallery-item:nth-child(3n+2),
        .gallery-item:nth-child(3n+3) {
          grid-column: span 1;
          grid-row: span 1;
        }

        /* Mobile/Tablet: 2 columns */
        @media (max-width: 1200px) {
          .gallery-item:nth-child(3n+1) {
            grid-column: span 2;
            grid-row: span 2;
          }
          .gallery-item:nth-child(3n+2),
          .gallery-item:nth-child(3n+3) {
            grid-column: span 1;
            grid-row: span 1;
          }
        }
        
        .gallery-item img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.5s ease;
        }
        .gallery-item:hover img {
          transform: scale(1.05);
        }
        .gallery-item-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.2); /* Softened slightly since there's no text to read */
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none; /* Let clicks pass through cleanly */
        }
        .gallery-item:hover .gallery-item-overlay {
          opacity: 1;
        }
        .mr-2 { margin-right: 0.5rem; }
        .mt-5 { margin-top: 3rem; }
        
        /* Side Preview Panel */
        .side-preview-panel {
          width: 45%;
          position: sticky;
          top: 100px;
          height: calc(100vh - 120px);
          background: var(--white);
          border-radius: 12px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 25px rgba(0,0,0,0.08);
          border: 1px solid rgba(0,0,0,0.05);
          overflow-y: auto;
          flex-shrink: 0;
        }
        .preview-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: var(--white);
          color: var(--primary-dark);
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: 50%;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          z-index: 10;
          transition: all 0.2s;
        }
        .preview-close:hover {
          background: var(--primary-light);
          color: var(--primary-dark);
        }
        .preview-image-container {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8f9fa;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 1.5rem;
          margin-top: 2rem;
          min-height: 300px;
        }
        .preview-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .preview-info {
          text-align: left;
          padding: 0 0.5rem;
        }
        .preview-info h3 {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          color: var(--primary-dark);
          margin-bottom: 0.5rem;
        }
        .preview-info p {
          color: var(--text-light);
          font-size: 1rem;
          margin: 0;
        }
        
        @media (max-width: 992px) {
          .side-preview-panel {
            position: fixed;
            top: auto;
            bottom: 0;
            left: 0;
            right: 0;
            width: 100% !important;
            height: 80vh;
            z-index: 2000;
            border-radius: 24px 24px 0 0;
            box-shadow: 0 -10px 40px rgba(0,0,0,0.15);
          }
          .gallery-wrapper.preview-open {
            padding-bottom: 80vh; /* Prevent content from being hidden */
          }
        }
      `}</style>
    </section>
  );
};

export default Gallery;
