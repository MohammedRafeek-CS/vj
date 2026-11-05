import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Instagram } from './Icons';
import { CONFIG } from '../config';

const Contact = () => {
  const [submitStatus, setSubmitStatus] = useState('');

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    let msg = `*New Appointment Enquiry*\n`;
    msg += `Name: ${data.name}\n`;
    msg += `Mobile: ${data.mobile}\n`;
    msg += `Service: ${data.service}\n`;
    msg += `Date: ${data.date}\n`;
    msg += `Time: ${data.time}\n`;
    if (data.location) msg += `Location: ${data.location}\n`;
    if (data.requirements) msg += `Notes: ${data.requirements}`;

    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    setSubmitStatus('Booking request prepared! Please send the message on WhatsApp to confirm.');
  };

  return (
    <section id="contact" className="bg-white">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">Book your appointment or reach out for any queries.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card card">
              <a href={`tel:${CONFIG.phone.replace(/[^0-9+]/g, '')}`} className="info-item">
                <div className="icon-circle"><Phone size={20} /></div>
                <div>
                  <h4>Call Us</h4>
                  <p>{CONFIG.phone}</p>
                </div>
              </a>
              <div className="info-item">
                <div className="icon-circle"><Mail size={20} /></div>
                <div>
                  <h4>Email</h4>
                  <p>{CONFIG.email}</p>
                </div>
              </div>
              <a href={CONFIG.mapUrl} target="_blank" rel="noreferrer" className="info-item">
                <div className="icon-circle"><MapPin size={20} /></div>
                <div>
                  <h4>Location</h4>
                  <p>{CONFIG.address}</p>
                </div>
              </a>
              <div className="info-item">
                <div className="icon-circle"><Clock size={20} /></div>
                <div>
                  <h4>Working Hours</h4>
                  <p>{CONFIG.hours}</p>
                </div>
              </div>

              <div className="contact-actions mt-4">
                <a href={`https://wa.me/${CONFIG.whatsappNumber}`} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
                  Chat on WhatsApp
                </a>
                <a href={CONFIG.instagram} target="_blank" rel="noreferrer" className="btn btn-outline w-full mt-3">
                  <Instagram size={20} className="mr-2" /> Follow on Instagram
                </a>
              </div>
            </div>

            <div className="map-container card mt-4">
              <iframe
                src={CONFIG.mapEmbedUrl}
                width="100%"
                height="250"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                title="Google Maps"
              ></iframe>
              <div style={{ padding: '1rem' }}>
                <a
                  href={CONFIG.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary w-full"
                >
                  <MapPin size={18} className="mr-2" /> View Location on Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-card card">
            <h3>Book an Appointment</h3>
            <p className="form-desc">Fill out the form below and we will confirm your appointment via WhatsApp.</p>

            <form onSubmit={handleBookingSubmit} className="booking-form">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Mobile Number *</label>
                <input type="tel" name="mobile" pattern="[0-9]{10}" title="10 digit mobile number" className="form-control" required />
              </div>
              <div className="form-group">
                <label>Service Required *</label>
                <select name="service" className="form-control" required>
                  <option value="">Select Service...</option>
                  <option value="Bridal Makeup">Bridal Makeup</option>
                  <option value="Groom Makeup">Groom Makeup</option>
                  <option value="Party Makeup">Party Makeup</option>
                  <option value="Hair Styling">Hair Styling</option>
                  <option value="Beauty Services">Beauty Services</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Event Date *</label>
                  <input type="date" name="date" className="form-control" required />
                </div>
                <div className="form-group">
                  <label>Preferred Time *</label>
                  <input type="time" name="time" className="form-control" required />
                </div>
              </div>
              <div className="form-group">
                <label>Event Location (Optional)</label>
                <input type="text" name="location" className="form-control" placeholder="Venue or City" />
              </div>
              <div className="form-group">
                <label>Additional Requirements (Optional)</label>
                <textarea name="requirements" className="form-control" rows="3"></textarea>
              </div>

              {submitStatus && <div className="status-msg">{submitStatus}</div>}

              <button type="submit" className="btn btn-primary w-full">Request Appointment</button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
        }
        .info-card {
          padding: 2.5rem;
        }
        .info-item {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .icon-circle {
          background: var(--primary-light);
          color: var(--primary);
          width: 50px; height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .info-item h4 {
          margin-bottom: 0.25rem;
          font-size: 1.1rem;
        }
        .info-item p {
          color: var(--text-light);
          font-size: 0.95rem;
        }
        .map-container {
          overflow: hidden;
          padding: 0;
        }
        .contact-form-card {
          padding: 2rem;
        }
        .contact-form-card h3 {
          font-size: 1.6rem;
          margin-bottom: 0.5rem;
        }
        .form-desc {
          color: var(--text-light);
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .status-msg {
          background: var(--primary-light);
          color: var(--primary-dark);
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .w-full { width: 100%; justify-content: center; }
        .mt-4 { margin-top: 1.5rem; }
        .mt-3 { margin-top: 1rem; }
        .mr-2 { margin-right: 0.5rem; }
        
        @media (max-width: 992px) {
          .contact-grid { grid-template-columns: 1fr; gap: 2rem; }
          .contact-form-card, .info-card { padding: 1.5rem 1rem; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
