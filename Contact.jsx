import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', type: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.type) newErrors.type = 'Please select a project type';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', type: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Start Your Immersive <span className="text-gradient">Web Experience</span></h2>
          <p className="contact-desc">Initialize a secure connection to our mainframe. Transmit your coordinates and objective parameters to begin the sequence.</p>
          <div className="status-label">STATUS: {status === 'success' ? 'CONNECTED' : 'STANDBY'}</div>
        </motion.div>

        <motion.div 
          className="contact-form-wrapper glass-panel"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit} className="contact-form" noValidate>
            
            <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
              <label htmlFor="name">Identifier</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange}
                placeholder="Enter designation"
              />
              {errors.name && <span className="error-msg">{errors.name}</span>}
            </div>

            <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
              <label htmlFor="email">Comm-Link (Email)</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange}
                placeholder="Enter routing address"
              />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>

            <div className={`form-group ${errors.type ? 'has-error' : ''}`}>
              <label htmlFor="type">Project Parameter</label>
              <select 
                id="type" 
                name="type" 
                value={formData.type} 
                onChange={handleChange}
              >
                <option value="" disabled>Select project type</option>
                <option value="3d-landing">3D Landing Page</option>
                <option value="parallax-site">Parallax Website</option>
                <option value="cyberpunk-ui">Cyberpunk UI</option>
                <option value="interactive-portfolio">Interactive Portfolio</option>
              </select>
              {errors.type && <span className="error-msg">{errors.type}</span>}
            </div>

            <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
              <label htmlFor="message">Data Payload</label>
              <textarea 
                id="message" 
                name="message" 
                value={formData.message} 
                onChange={handleChange}
                placeholder="Input transmission data..."
              />
              {errors.message && <span className="error-msg">{errors.message}</span>}
            </div>

            <button 
              type="submit" 
              className="btn btn-primary submit-btn"
              disabled={status === 'submitting' || status === 'success'}
            >
              {status === 'submitting' ? 'Transmitting...' : status === 'success' ? 'Payload Delivered' : 'Transmit Data'}
            </button>
            
            {status === 'success' && (
              <motion.div 
                className="success-msg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Connection established. We will respond shortly.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
