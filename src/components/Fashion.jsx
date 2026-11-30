import React from 'react';

const Fashion = () => {
  const images = [
    { src: "/images/vj2.png", alt: "Fashion Award Ceremony" },
    { src: "/images/fashion-1.jpg", alt: "Fashion Style 1" },
    { src: "/images/fashion-2.jpg", alt: "Fashion Style 2" },
    { src: "/images/fashion-3.jpg", alt: "Fashion Style 3" },
    { src: "/images/fashion-4.jpg", alt: "Fashion Style 4" },
    { src: "/images/fashion-5.jpg", alt: "Fashion Style 5" },
    { src: "/images/fashion-6.jpg", alt: "Fashion Style 6" },
    { src: "/images/fashion-7.jpg", alt: "Fashion Style 7" },
    { src: "/images/fashion-8.jpg", alt: "Fashion Style 8" },
    { src: "/images/fashion-9.png", alt: "Fashion Style 9" },
  ];

  return (
    <section id="fashion" className="bg-white">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Fashion & Awards</h2>
          <p className="section-subtitle">Celebrating our latest achievements and styling events.</p>
        </div>

        <div className="fashion-scroll-indicator">
          <span>Scroll to explore</span>
          <div className="scroll-arrow">↓</div>
        </div>

        <div className="fashion-scroll-container">
          <div className="fashion-grid">
            {images.map((img, idx) => (
              <div key={idx} className={`fashion-item item-${idx + 1}`}>
                <img src={img.src} alt={img.alt} className="fashion-image" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .fashion-scroll-indicator {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          margin-top: 1.5rem;
          color: var(--text-light);
          font-size: 0.85rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 2px;
          opacity: 0.8;
        }
        
        .scroll-arrow {
          animation: bounce 2s infinite;
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(4px); }
          60% { transform: translateY(2px); }
        }

        .fashion-scroll-container {
          max-height: 600px;
          overflow-y: auto;
          overflow-x: hidden;
          padding-right: 10px;
          margin-top: 1rem;
          scrollbar-width: thin;
          scrollbar-color: var(--primary-light) rgba(0,0,0,0.03);
          padding-bottom: 1rem; /* Extra padding so the bottom shadow isn't cut off */
        }

        /* WebKit Scrollbar Styling */
        .fashion-scroll-container::-webkit-scrollbar {
          width: 6px;
        }
        .fashion-scroll-container::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.03);
          border-radius: 10px;
        }
        .fashion-scroll-container::-webkit-scrollbar-thumb {
          background: var(--primary-light);
          border-radius: 10px;
        }
        .fashion-scroll-container::-webkit-scrollbar-thumb:hover {
          background: var(--primary);
        }

        .fashion-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 200px;
          gap: 16px;
          width: 100%;
          grid-auto-flow: dense;
        }

        .fashion-item {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          background: var(--bg-cream);
          display: block;
        }

        .fashion-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: top center;
          transition: transform 0.5s ease;
        }
        
        .fashion-item:hover .fashion-image {
          transform: scale(1.05);
        }

        /* Desktop Spans (4 columns) - mathematically calculated for 0 holes */
        .item-1 { grid-column: span 2; grid-row: span 2; }
        .item-2 { grid-column: span 1; grid-row: span 2; }
        .item-3 { grid-column: span 1; grid-row: span 2; }
        .item-4 { grid-column: span 2; grid-row: span 2; }
        .item-5 { grid-column: span 1; grid-row: span 2; }
        .item-6 { grid-column: span 1; grid-row: span 1; }
        .item-7 { grid-column: span 1; grid-row: span 1; }
        .item-8 { grid-column: span 2; grid-row: span 1; }
        .item-8 .fashion-image { object-position: center center; }
        .item-9 { grid-column: span 1; grid-row: span 1; }
        .item-10 { grid-column: span 1; grid-row: span 1; }

        /* Tablet Spans (3 columns) - mathematically recalculated for 0 holes */
        @media (max-width: 992px) {
          .fashion-grid { grid-template-columns: repeat(3, 1fr); grid-auto-rows: 180px; }
          .item-1 { grid-column: span 2; grid-row: span 2; }
          .item-2 { grid-column: span 1; grid-row: span 1; }
          .item-3 { grid-column: span 1; grid-row: span 1; }
          .item-4 { grid-column: span 2; grid-row: span 2; }
          .item-5 { grid-column: span 1; grid-row: span 2; }
          .item-6 { grid-column: span 1; grid-row: span 1; }
          .item-7 { grid-column: span 1; grid-row: span 1; }
          .item-8 { grid-column: span 1; grid-row: span 1; }
          .item-9 { grid-column: span 1; grid-row: span 1; }
          .item-10 { grid-column: span 2; grid-row: span 1; }
        }

        /* Mobile Spans (2 columns) - mathematically recalculated for 0 holes */
        @media (max-width: 768px) {
          .fashion-scroll-container { max-height: 450px; }
          .fashion-grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 150px; gap: 12px; }
          .item-1 { grid-column: span 2; grid-row: span 3; }
          .item-2 { grid-column: span 1; grid-row: span 2; }
          .item-3 { grid-column: span 1; grid-row: span 2; }
          .item-4 { grid-column: span 2; grid-row: span 2; }
          .item-5 { grid-column: span 1; grid-row: span 2; }
          .item-6 { grid-column: span 1; grid-row: span 1; }
          .item-7 { grid-column: span 1; grid-row: span 1; }
          .item-8 { grid-column: span 2; grid-row: span 1; }
          .item-9 { grid-column: span 1; grid-row: span 1; }
          .item-10 { grid-column: span 1; grid-row: span 1; }
        }
      `}</style>
    </section>
  );
};

export default Fashion;
