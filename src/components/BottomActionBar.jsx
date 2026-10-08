import React from 'react';
import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { CONFIG } from '../config';

const BottomActionBar = () => {
  const handleCall = () => {
    window.open(`tel:${CONFIG.phone.replace(/[^0-9+]/g, '')}`, '_self');
  };

  const handleDirections = () => {
    // The current config mapUrl is an embed link.
    // If they have a regular maps link, it would be better. We'll use the embed link for now, but extract the URL if possible, or just open a generic search.
    // Assuming they will replace mapUrl with a regular Google Maps link eventually.
    window.open(CONFIG.mapUrl, '_blank');
  };

  const handleEnquire = () => {
    const msg = encodeURIComponent("Hello! I would like to enquire about your services.");
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <div className="bottom-action-bar">
      <div className="action-buttons-container">
        <button className="action-btn" onClick={handleCall}>
          <Phone size={20} />
          <span>Call</span>
        </button>
        <button className="action-btn" onClick={handleDirections}>
          <MapPin size={20} />
          <span>Directions</span>
        </button>
        <button className="action-btn enquire-btn" onClick={handleEnquire}>
          <MessageCircle size={20} />
          <span>Enquire</span>
        </button>
      </div>

      <style>{`
        .bottom-action-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);
          padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
          display: flex;
          justify-content: center;
        }

        .action-buttons-container {
          display: flex;
          width: 100%;
          max-width: 600px;
          gap: 0.75rem;
          justify-content: space-between;
        }

        .action-btn {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.25rem;
          padding: 0.6rem 0.25rem;
          border-radius: 12px;
          background: var(--white);
          color: var(--primary-dark);
          border: 1px solid var(--primary-light);
          font-weight: 500;
          font-size: 0.8rem;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.02);
        }

        .action-btn:hover, .action-btn:active, .action-btn:focus-visible {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(212, 154, 137, 0.2);
          background: var(--primary-light);
          outline: none;
        }

        .enquire-btn {
          background: var(--primary);
          color: var(--white);
          border-color: var(--primary);
        }

        .enquire-btn:hover, .enquire-btn:active, .enquire-btn:focus-visible {
          background: var(--primary-dark);
          color: var(--white);
        }

        @media (min-width: 769px) {
          .action-btn {
            flex-direction: row;
            gap: 0.5rem;
            padding: 0.75rem 1rem;
            font-size: 0.95rem;
            border-radius: 50px;
          }
          .bottom-action-bar {
             padding-bottom: 0.75rem;
          }
        }
      `}</style>
    </div>
  );
};

export default BottomActionBar;
