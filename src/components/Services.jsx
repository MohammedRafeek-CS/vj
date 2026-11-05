import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Scissors, Droplets, Heart, Star, Crown, Smile, Sun } from 'lucide-react';
import { CONFIG } from '../config';

const Services = () => {
  const services = [
    {
      icon: <Crown />,
      title: "Bridal Makeup",
      desc: "Traditional, HD, reception, and wedding-day looks.",
      img: "/images/vj25.png",
      position: "center 25%"
    },
    {
      icon: <Star />,
      title: "Groom Makeup",
      desc: "Natural-looking makeup, grooming, and hairstyling.",
      img: "/images/gm1.jpeg",
      position: "center 15%"
    },
    {
      icon: <Scissors />,
      title: "Hair Styling",
      desc: "Bridal hairstyles, curls, buns, braids, and party hairstyles.",
      img: "/images/har8.jpeg",
      position: "center 20%"
    },
    {
      icon: <Sparkles />,
      title: "Party Makeup",
      desc: "Engagement, reception, and special-occasion makeup.",
      img: "/images/fas1.jpeg",
      position: "center 20%"
    },
    {
      icon: <Smile />,
      title: "Facial & Skincare",
      desc: "Facials, skin care, and glow treatments.",
      img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80",
      position: "center center"
    },
    {
      icon: <Droplets />,
      title: "Hair Care",
      desc: "Hair spa, conditioning, and hair treatments.",
      img: "/images/hr1.jpg",
      position: "center center"
    },
    {
      icon: <Heart />,
      title: "Beauty Treatments",
      desc: "Threading, waxing, manicure, and pedicure.",
      img: "/images/loreal.jpg",
      position: "center 25%"
    },
    {
      icon: <Sun />,
      title: "Complete Packages",
      desc: "Makeup, hairstyle, and saree draping.",
      img: "https://images.unsplash.com/photo-1542042161784-26ab9e041e89?auto=format&fit=crop&q=80",
      position: "center center"
    },
  ];

  const handleEnquire = (serviceName) => {
    const msg = encodeURIComponent(`Hi Viju's Make Over, I would like to enquire about ${serviceName}.`);
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`, '_blank');
  };

  return (
    <section id="services" className="bg-cream">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Our Beauty Services</h2>
          <p className="section-subtitle">Experience luxury and perfection with our wide range of personalized beauty services.</p>
        </div>

        <div className="services-scroll-container">
          <p className="services-scroll-hint">Scroll down to explore more services</p>
          <div className="services-grid">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                className="card service-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="service-img-wrap">
                  <img
                    src={service.img.includes('unsplash') ? `${service.img}&w=400` : service.img}
                    alt={service.title}
                    className="service-img"
                    style={{ objectPosition: service.position || 'center center' }}
                    loading="lazy"
                    width="400"
                    height="300"
                  />
                  <div className="service-icon">{service.icon}</div>
                </div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <button
                    onClick={() => handleEnquire(service.title)}
                    className="btn btn-outline btn-sm mt-3"
                  >
                    Enquire on WhatsApp
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .services-scroll-container {
          max-height: 70vh;
          overflow-y: auto;
          padding: 0.5rem;
          /* Custom scrollbar for a clean look */
          scrollbar-width: thin;
          scrollbar-color: var(--primary) #f0f0f0;
        }
        .services-scroll-container::-webkit-scrollbar {
          width: 6px;
        }
        .services-scroll-container::-webkit-scrollbar-track {
          background: #f0f0f0;
          border-radius: 10px;
        }
        .services-scroll-container::-webkit-scrollbar-thumb {
          background-color: var(--primary);
          border-radius: 10px;
        }
        .services-scroll-hint {
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-light);
          margin-bottom: 1rem;
          font-style: italic;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .service-card {
          display: flex;
          flex-direction: column;
        }
        .service-img-wrap {
          position: relative;
          width: 100%;
          height: 175px;
          overflow: hidden;
          border-top-left-radius: 16px;
          border-top-right-radius: 16px;
        }
        .service-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          transition: transform 0.5s ease;
          display: block;
        }
        .service-card:hover .service-img {
          transform: scale(1.08);
        }
        .service-icon {
          position: absolute;
          bottom: 10px;
          right: 12px;
          background: var(--white);
          color: var(--primary);
          width: 35px;
          height: 35px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
          z-index: 2;
        }
        .service-icon svg {
          width: 18px;
          height: 18px;
        }
        .service-content {
          padding: 1.25rem 1rem 1rem;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
        .service-content h3 {
          margin-bottom: 0.3rem;
          font-size: 1.1rem;
        }
        .service-content p {
          color: var(--text-light);
          font-size: 0.85rem;
          flex-grow: 1;
          margin-bottom: 0.5rem;
        }
        .btn-sm {
          padding: 0.4rem 0.8rem;
          font-size: 0.8rem;
        }
        .mt-3 { margin-top: auto; }
        
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(3, 1fr); }
          .service-img-wrap { height: 175px; }
        }
        @media (max-width: 768px) {
          .services-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
          .service-img-wrap { height: 175px; }
          .service-content { padding: 1rem 0.75rem 0.75rem; }
          .service-content h3 { font-size: 1rem; }
          .service-content p { font-size: 0.8rem; }
        }
        @media (max-width: 480px) {
          .services-grid { grid-template-columns: 1fr; }
          .service-img-wrap { height: 190px; }
        }
      `}</style>
    </section>
  );
};

export default Services;
