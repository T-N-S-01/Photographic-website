import React, { useState } from 'react';
import './Contact.scss';
import contactVideo from '../../assets/images/contact.mp4';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      message: ''
    });
  };

  const services = [
    'Wedding Photography',
    'Portrait Session',
    'Family Photography',
    'Corporate Events',
    'Maternity & Newborn',
    'Commercial Photography',
    'Event Coverage',
    'Other'
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero static-section">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src={contactVideo} type="video/mp4" />
        </video>
        <div className="container">
          <div className="hero-content text-center">
            <h1 className="hero-title">Get In Touch</h1>
            <p className="hero-subtitle">
              Ready to capture your special moments? Contact us today!
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="row">
            {/* Contact Form */}
            <div className="col-lg-8" data-aos="fade-right">
              <div className="contact-form-container">
                <h2 className="form-title">Book Your Session</h2>
                <p className="form-subtitle">
                  Fill out the form below and we'll get back to you within 24 hours
                </p>
                
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="name">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="form-control-glass"
                          placeholder="Your name"
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="form-control-glass"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="form-control-glass"
                          placeholder="+1 (123) 456-7890"
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="service">Service Interested In *</label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="form-control-glass"
                        >
                          <option value="">Select a service</option>
                          {services.map((service, index) => (
                            <option key={index} value={service}>
                              {service}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="date">Preferred Date</label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className="form-control-glass"
                        />
                      </div>
                    </div>
                    
                    <div className="col-12">
                      <div className="form-group">
                        <label htmlFor="message">Message *</label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          className="form-control-glass"
                          rows="5"
                          placeholder="Tell us about your photography needs..."
                        />
                      </div>
                    </div>
                    
                    <div className="col-12">
                      <button type="submit" className="btn-primary-glass submit-btn">
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            
            {/* Contact Info */}
            <div className="col-lg-4" data-aos="fade-left">
              <div className="contact-info-container">
                <div className="info-card">
                  <div className="info-icon">📍</div>
                  <h3>Visit Our Studio</h3>
                  <p>123 Photography Street</p>
                  <p>Creative District, City 10001</p>
                  <p>Country</p>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">📞</div>
                  <h3>Call Us</h3>
                  <p>+1 (123) 456-7890</p>
                  <p>Mon-Fri: 9am-6pm</p>
                  <p>Sat: 10am-4pm</p>
                </div>
                
                <div className="info-card">
                  <div className="info-icon">✉️</div>
                  <h3>Email Us</h3>
                  <p>info@capturestudio.com</p>
                  <p>bookings@capturestudio.com</p>
                  <p>support@capturestudio.com</p>
                </div>
                
                <div className="social-links">
                  <a href="#" className="social-link">📘</a>
                  <a href="#" className="social-link">📸</a>
                  <a href="#" className="social-link">📷</a>
                  <a href="#" className="social-link">🎥</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default Contact;