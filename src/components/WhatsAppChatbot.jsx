import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import { CONFIG } from '../config';

const WhatsAppChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  const quickReplies = [
    "Bridal Makeup Booking",
    "Groom Makeup Booking",
    "Hairstyling Services",
    "Other Beauty Services",
    "Beauty Course Enquiry",
    "Course Application",
    "Ask About Pricing",
    "Talk to Our Team"
  ];

  const handleReply = (msg) => {
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="chatbot-wrapper">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="chat-panel"
          >
            <div className="chat-header">
              <div className="chat-title">
                <span className="online-dot"></span>
                Viju's Make Over
              </div>
              <button className="chat-close" onClick={() => setIsOpen(false)}>
                <X size={20} />
              </button>
            </div>
            
            <div className="chat-body">
              <div className="chat-bubble bot-bubble">
                Hello! Welcome to Viju's Make Over. How can we help you look beautiful today?
              </div>
              
              <div className="quick-replies">
                {quickReplies.map((reply, idx) => (
                  <button 
                    key={idx} 
                    className="reply-btn"
                    onClick={() => handleReply(reply)}
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button className="chat-trigger" onClick={() => setIsOpen(!isOpen)}>
        <MessageCircle size={28} />
      </button>

      <style>{`
        .chatbot-wrapper {
          position: fixed;
          bottom: 5.5rem;
          right: 2rem;
          z-index: 2000;
        }
        .chat-trigger {
          width: 60px; height: 60px;
          border-radius: 50%;
          background: #25D366; /* WhatsApp Green */
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(37, 211, 102, 0.4);
          transition: transform 0.3s;
        }
        .chat-trigger:hover {
          transform: scale(1.1);
        }
        .chat-panel {
          position: absolute;
          bottom: 80px;
          right: 0;
          width: 320px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.15);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .chat-header {
          background: var(--primary);
          color: white;
          padding: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .chat-title {
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .online-dot {
          width: 8px; height: 8px;
          background: #4ade80;
          border-radius: 50%;
        }
        .chat-close {
          background: none;
          color: white;
          opacity: 0.8;
          transition: opacity 0.3s;
        }
        .chat-close:hover { opacity: 1; }
        
        .chat-body {
          padding: 1.5rem;
          background: #f0f2f5; /* Light gray background like WhatsApp */
          max-height: 400px;
          overflow-y: auto;
        }
        .bot-bubble {
          background: white;
          padding: 1rem;
          border-radius: 0 12px 12px 12px;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
          color: #333;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }
        .quick-replies {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .reply-btn {
          background: var(--primary-light);
          color: var(--primary-dark);
          border: 1px solid var(--primary);
          padding: 0.75rem 1rem;
          border-radius: 20px;
          text-align: left;
          font-size: 0.9rem;
          transition: all 0.2s;
        }
        .reply-btn:hover {
          background: var(--primary);
          color: white;
        }
        
        @media (max-width: 576px) {
          .chatbot-wrapper { bottom: 6rem; right: 1rem; }
          .chat-panel { width: 300px; }
        }
      `}</style>
    </div>
  );
};

export default WhatsAppChatbot;
