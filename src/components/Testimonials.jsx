import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const getAvatarColor = (name) => {
    const colors = ['#9c27b0', '#e91e63', '#2196f3', '#4caf50', '#ff9800', '#f44336'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const testimonials = [
    {
      id: 1,
      name: "Surya A1",
      service: "Makeup Course",
      rating: 5,
      review: "Completed my 2-month makeup course here. Great training, budget-friendly fees, and a wonderful learning experience. Highly recommended!",
      img: "https://randomuser.me/api/portraits/women/12.jpg"
    },
    {
      id: 2,
      name: "Remshya Shya",
      service: "Beauty Services",
      rating: 5,
      review: "I had a wonderful experience. The beautician understood exactly what I wanted and delivered it perfectly. Very clean setup, friendly approach, and great attention to detail. Highly recommended!❤",
      img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      id: 2,
      name: "Anjali",
      service: "Party Makeup & Hair",
      rating: 5,
      review: "I got so many compliments at my sister's reception. The team understood exactly what I wanted and delivered a look that matched my outfit perfectly.",
      img: "https://randomuser.me/api/portraits/women/68.jpg"
    },
    {
      id: 3,
      name: "Rahul",
      service: "Groom Styling",
      rating: 5,
      review: "Very professional team. They gave me a clean, sharp look for my wedding without overdoing it. Great experience overall.",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="bg-cream">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Love from Our Beautiful Clients</h2>
        </div>

        <div className="testimonial-carousel">
          <button className="carousel-btn" onClick={prev}><ChevronLeft size={24} /></button>

          <div className="testimonial-wrapper">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="testimonial-card card"
            >
              <Quote className="quote-icon" size={40} />
              <div className="stars">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <p className="review-text">"{testimonials[currentIndex].review}"</p>

              <div className="client-info">
                <div
                  className="client-initial"
                  style={{ backgroundColor: getAvatarColor(testimonials[currentIndex].name) }}
                >
                  {testimonials[currentIndex].name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="client-name">{testimonials[currentIndex].name}</h4>
                  <span className="client-service">{testimonials[currentIndex].service}</span>
                </div>
              </div>
            </motion.div>
          </div>

          <button className="carousel-btn" onClick={next}><ChevronRight size={24} /></button>
        </div>
      </div>

      <style>{`
        .testimonial-carousel {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          max-width: 800px;
          margin: 0 auto;
        }
        .carousel-btn {
          background: var(--white);
          border: 1px solid var(--primary-light);
          width: 40px; height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
          box-shadow: 0 4px 10px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }
        .carousel-btn:hover {
          background: var(--primary);
          color: var(--white);
        }
        .testimonial-wrapper {
          flex-grow: 1;
          overflow: hidden;
        }
        .testimonial-card {
          padding: 3rem;
          text-align: center;
          position: relative;
        }
        .quote-icon {
          color: var(--primary-light);
          margin: 0 auto 1rem;
        }
        .stars {
          color: #fbbf24;
          display: flex;
          justify-content: center;
          gap: 0.2rem;
          margin-bottom: 1.5rem;
        }
        .review-text {
          font-size: 1.1rem;
          font-style: italic;
          margin-bottom: 2rem;
          color: var(--text-dark);
          line-height: 1.8;
        }
        .client-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }
        .client-initial {
          width: 60px; height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.8rem;
          font-weight: 500;
        }
        .client-name {
          font-size: 1.1rem;
          margin-bottom: 0.2rem;
        }
        .client-service {
          font-size: 0.85rem;
          color: var(--text-light);
        }
        
        @media (max-width: 768px) {
          .testimonial-carousel { position: relative; }
          .carousel-btn { position: absolute; top: 50%; transform: translateY(-50%); z-index: 10; }
          .carousel-btn:first-child { left: -10px; }
          .carousel-btn:last-child { right: -10px; }
          .testimonial-card { padding: 1.5rem 1rem; }
          .review-text { font-size: 0.95rem; line-height: 1.5; margin-bottom: 1.5rem; }
          .client-initial { width: 45px; height: 45px; font-size: 1.2rem; }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
