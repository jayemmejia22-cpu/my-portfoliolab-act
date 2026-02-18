// src/components/Contact.js
import React, { useState } from 'react';

function Contact({ onSubmit }) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim())    newErrors.name = 'Name is required.';
    if (!formData.email.trim())   newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) { setErrors(validation); return; }
    onSubmit({ ...formData, subject: formData.subject || '(No subject)' });
  };

  return (
    <div className="page">
      <div className="section-inner">
        <div className="section-header">
          <div className="section-tag">Get In Touch</div>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-sub">I'd love to hear about your project or opportunity.</p>
        </div>

        <div className="contact-grid">
          {/* Info column */}
          <div className="contact-info">
            <div className="contact-info-card">
              <h3>Let's Work Together</h3>
              <p>Whether you have a project in mind, a question, or just want to say hi — my inbox is always open!</p>
              <div className="contact-links">
                {[
                  { icon: '📧', text: 'designer@example.com' },
                  { icon: '📱', text: '+1 (555) 123-4567' },
                  { icon: '📍', text: 'San Francisco, CA' },
                  { icon: '🔗', text: 'linkedin.com/in/myprofile' },
                ].map((item, i) => (
                  <div key={i} className="c-link">
                    <div className="cl-icon">{item.icon}</div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="response-card">
              <div className="response-title">⏰ Response Time</div>
              <p>I typically respond within 24–48 hours. For urgent inquiries, feel free to reach out via LinkedIn or phone.</p>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-card">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" placeholder="Jane Doe"
                    value={formData.name} onChange={handleChange}
                    className={errors.name ? 'input-error' : ''} />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" placeholder="jane@example.com"
                    value={formData.email} onChange={handleChange}
                    className={errors.email ? 'input-error' : ''} />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" name="subject" placeholder="Project Inquiry"
                  value={formData.subject} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" placeholder="Tell me about your project or idea..."
                  value={formData.message} onChange={handleChange}
                  className={errors.message ? 'input-error' : ''} />
                {errors.message && <span className="error-msg">{errors.message}</span>}
              </div>
              <button type="submit" className="btn-primary btn-full">🚀 Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;