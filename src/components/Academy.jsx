import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Award, X } from 'lucide-react';
import { CONFIG } from '../config';

const Academy = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');

  const courses = [
    { title: "Basic to Advanced Makeup", level: "Beginner", desc: "Comprehensive training from fundamentals to advanced techniques." },
    { title: "Saree Preplatting And Drapping", level: "Advanced", desc: "Learn professional saree draping and pre-pleating techniques, including perfect pleat setting." },
    { title: "Hair Styling", level: "Beginner", desc: "Learn professional hair styling techniques, including curls hairstyles for weddings, parties, and special occasions." },
    { title: "Bouquet Designing", level: "All Levels", desc: "Learn creative bouquet designing techniques elegant bouquets for weddings, gifts, and special occasions." },
    { title: "Skin And Hair", level: "Beginner", desc: "Learn skin analysis, prep, and various facial treatments." },
    { title: "Nail Art Course", level: "Beginner", desc: "Learn trendy nail art techniques, including creative designs, patterns and special occasions." }
  ];

  const handleApply = (courseTitle) => {
    setSelectedCourse(courseTitle);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // Basic validation handled by HTML5 required attributes

    let msg = `*New Course Application*\n`;
    msg += `Name: ${data.name}\n`;
    msg += `Mobile: ${data.mobile}\n`;
    msg += `Course: ${data.course}\n`;
    if (data.email) msg += `Email: ${data.email}\n`;
    if (data.age) msg += `Age: ${data.age}\n`;
    msg += `Experience: ${data.experience}\n`;
    if (data.batch) msg += `Preferred Batch: ${data.batch}\n`;
    if (data.message) msg += `Message: ${data.message}`;

    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    setIsModalOpen(false);
  };

  return (
    <section id="academy" className="bg-cream">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Learn. Create. Shine.</h2>
          <p className="section-subtitle">
            Turn your passion for beauty into practical skills with our beauty courses. Contact us for course details.
          </p>
        </div>

        <div className="courses-scroll-container">
          <p className="courses-scroll-hint">Scroll down to explore all courses</p>
          <div className="courses-grid">
            {courses.map((course, idx) => (
              <motion.div
                key={idx}
                className="card course-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div className="course-header">
                  <BookOpen size={20} className="course-icon" />
                  <span className="course-level">{course.level}</span>
                </div>
                <h3 className="course-title">{course.title}</h3>
                <p className="course-desc">{course.desc}</p>
                <button
                  onClick={() => handleApply(course.title)}
                  className="btn btn-outline w-full mt-4 btn-sm"
                >
                  Apply Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Application Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="modal-backdrop">
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
              <h3 className="modal-title">Course Application</h3>
              <form onSubmit={handleFormSubmit} className="application-form">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="name" className="form-control" required />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input type="tel" name="mobile" pattern="[0-9]{10}" title="10 digit mobile number" className="form-control" required />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" className="form-control" />
                  </div>
                  <div className="form-group">
                    <label>Age</label>
                    <input type="number" name="age" className="form-control" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Course Interested In *</label>
                  <select name="course" className="form-control" defaultValue={selectedCourse} required>
                    {courses.map(c => <option key={c.title} value={c.title}>{c.title}</option>)}
                    <option value="Complete Beautician Course">Complete Beautician Course</option>
                  </select>
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Preferred Batch</label>
                    <select name="batch" className="form-control">
                      <option value="">Select...</option>
                      <option value="Weekday Morning">Weekday Morning</option>
                      <option value="Weekday Afternoon">Weekday Afternoon</option>
                      <option value="Weekend">Weekend</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Previous Experience</label>
                    <select name="experience" className="form-control">
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Professional">Professional</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Message (Optional)</label>
                  <textarea name="message" className="form-control" rows="2"></textarea>
                </div>
                <div className="form-group checkbox-group">
                  <input type="checkbox" id="consent" required />
                  <label htmlFor="consent">I consent to being contacted regarding this course application.</label>
                </div>
                <button type="submit" className="btn btn-primary w-full">Submit Application</button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .courses-scroll-container {
          max-height: 60vh;
          overflow-y: auto;
          padding: 0.5rem;
          scrollbar-width: thin;
          scrollbar-color: var(--primary) #f0f0f0;
        }
        .courses-scroll-container::-webkit-scrollbar {
          width: 6px;
        }
        .courses-scroll-container::-webkit-scrollbar-track {
          background: #f0f0f0;
          border-radius: 10px;
        }
        .courses-scroll-container::-webkit-scrollbar-thumb {
          background-color: var(--primary);
          border-radius: 10px;
        }
        .courses-scroll-hint {
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-light);
          margin-bottom: 1rem;
          font-style: italic;
        }
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .course-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
        }
        .course-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }
        .course-icon {
          color: var(--primary);
        }
        .course-level {
          background: var(--primary-light);
          color: var(--primary-dark);
          padding: 0.2rem 0.6rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 500;
        }
        .course-title {
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }
        .course-desc {
          color: var(--text-light);
          font-size: 0.85rem;
          flex-grow: 1;
        }
        .w-full { width: 100%; justify-content: center; }
        .mt-4 { margin-top: auto; padding-top: 1rem; }
        .btn-sm { padding: 0.4rem 0.8rem; font-size: 0.8rem; }
        
        @media (max-width: 992px) {
          .courses-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .courses-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
          .course-card { padding: 1rem; }
          .course-title { font-size: 1rem; }
          .course-desc { font-size: 0.8rem; }
          .course-header { margin-bottom: 0.5rem; }
        }

        /* Modal Styles */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          backdrop-filter: blur(5px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .modal-content {
          background: var(--white);
          border-radius: 20px;
          padding: 2.5rem;
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }
        .modal-close {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: none;
          color: var(--text-light);
        }
        .modal-title {
          font-size: 1.8rem;
          margin-bottom: 2rem;
          text-align: center;
        }
        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        .checkbox-group {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
        }
        .checkbox-group label {
          font-size: 0.9rem;
          font-weight: 400;
          margin-top: -2px;
        }
        
        @media (max-width: 576px) {
          .form-grid { grid-template-columns: 1fr; gap: 0; }
        }
      `}</style>
    </section>
  );
};

export default Academy;
