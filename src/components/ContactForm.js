'use client';

import React, { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject_title: '',
    message: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ message: '', type: '', visible: false });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showAlert = (message, type) => {
    setAlert({ message, type, visible: true });
    
    // Auto-hide success messages after 8 seconds
    if (type === 'success') {
      setTimeout(() => {
        setAlert((prev) => ({ ...prev, visible: false }));
      }, 8000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const accessKeyInput = document.getElementById('web3forms-key');
    const accessKey = accessKeyInput ? accessKeyInput.value : 'YOUR_ACCESS_KEY_HERE';

    // 1. Simulation Mode Check
    if (accessKey === 'YOUR_ACCESS_KEY_HERE') {
      setTimeout(() => {
        showAlert('Form Submitted (Simulation Mode)! To make this active and receive emails at sk21438@gmail.com, please generate a free access key at web3forms.com and paste it in index.html/layout.js.', 'success');
        setFormData({ name: '', email: '', subject_title: '', message: '' });
        setLoading(false);
      }, 1200);
      return;
    }

    // 2. Real API AJAX Submission
    const data = new FormData();
    data.append('access_key', accessKey);
    data.append('subject', 'New Portfolio Message from Shubham\'s Website');
    data.append('from_name', 'Shubham Portfolio Guest');
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('subject_title', formData.subject_title);
    data.append('message', formData.message);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data
      });
      const result = await response.json();
      
      if (result.success) {
        showAlert('Thank you! Your message has been sent successfully. Shubham will get back to you soon.', 'success');
        setFormData({ name: '', email: '', subject_title: '', message: '' });
      } else {
        showAlert(result.message || 'Something went wrong. Please try again.', 'error');
      }
    } catch (err) {
      console.error('Email API error:', err);
      showAlert('Failed to connect to email server. Please direct message sk21438@gmail.com.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-form-wrapper reveal-3d">
      <form onSubmit={handleSubmit} className="contact-form">
        {/* Web3Forms Access Key */}
        <input type="hidden" name="access_key" id="web3forms-key" value="YOUR_ACCESS_KEY_HERE" />
        <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Your Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              required 
              value={formData.name}
              onChange={handleChange}
              className="form-control" 
              placeholder="Enter your name" 
            />
          </div>
          <div className="form-group">
            <label htmlFor="email" className="form-label">Your Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              value={formData.email}
              onChange={handleChange}
              className="form-control" 
              placeholder="Enter your email" 
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="subject-field" className="form-label">Subject</label>
          <input 
            type="text" 
            id="subject-field" 
            name="subject_title" 
            required 
            value={formData.subject_title}
            onChange={handleChange}
            className="form-control" 
            placeholder="Project or inquiry subject" 
          />
        </div>
        <div className="form-group">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea 
            id="message" 
            name="message" 
            rows="6" 
            required 
            value={formData.message}
            onChange={handleChange}
            className="form-control" 
            placeholder="Describe your project or message details..."
          ></textarea>
        </div>
        
        <button type="submit" disabled={loading} className="btn btn-primary btn-full-width">
          {loading ? (
            <>Sending Message... <i className="fa-solid fa-spinner fa-spin icon-right"></i></>
          ) : (
            <>Send Message <i className="fa-solid fa-paper-plane icon-right"></i></>
          )}
        </button>
        
        {/* Form alerts */}
        {alert.visible && (
          <div className={`form-alert ${alert.type}`}>
            {alert.message}
          </div>
        )}
      </form>
    </div>
  );
}
