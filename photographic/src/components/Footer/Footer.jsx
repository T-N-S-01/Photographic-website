import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { path: '/', label: 'Home' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
    { path: '/services', label: 'Services' },
    { path: '/pricing', label: 'Pricing' }
  ];

  const services = [
    'Wedding Photography',
    'Portrait Sessions',
    'Family Photography',
    'Corporate Events',
    'Maternity & Newborn',
    'Commercial Photography',
    'Event Coverage',
    'Photo Editing'
  ];

  const contactInfo = [
    { icon: '📍', text: '123 Photography Street, Creative District, City' },
    { icon: '📞', text: '+1 (123) 456-7890' },
    { icon: '✉️', text: 'info@capturestudio.com' },
    { icon: '⏰', text: 'Mon-Fri: 9am-6pm | Sat: 10am-4pm' }
  ];

  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: '#' },
    { icon: '📸', name: 'Instagram', url: '#' },
    { icon: '🐦', name: 'Twitter', url: '#' },
    { icon: '📷', name: 'Pinterest', url: '#' },
    { icon: '🎬', name: 'YouTube', url: '#' }
  ];

  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="row g-4">
            {/* Studio Info Card */}
            <div className="col-lg-4 col-md-6">
              <div className="footer-card" data-aos="fade-up">
                <div className="footer-card-header">
                  <div className="studio-logo">
                    <span className="logo-icon">📸</span>
                    <span className="logo-text">Capture Studio</span>
                  </div>
                </div>
                <div className="footer-card-body">
                  <p className="studio-description">
                    Professional photography studio specializing in capturing 
                    your most precious moments with artistic excellence and 
                    attention to detail.
                  </p>
                  <div className="contact-info">
                    {contactInfo.map((item, index) => (
                      <div key={index} className="contact-item">
                        <span className="contact-icon">{item.icon}</span>
                        <span className="contact-text">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Links Card */}
            <div className="col-lg-2 col-md-6">
              <div className="footer-card" data-aos="fade-up" data-aos-delay="100">
                <div className="footer-card-header">
                  <h3 className="card-title">Quick Links</h3>
                </div>
                <div className="footer-card-body">
                  <ul className="footer-links">
                    {quickLinks.map((link) => (
                      <li key={link.path}>
                        <Link to={link.path} className="footer-link">
                          <span className="link-icon">→</span>
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Services Card */}
            <div className="col-lg-3 col-md-6">
              <div className="footer-card" data-aos="fade-up" data-aos-delay="200">
                <div className="footer-card-header">
                  <h3 className="card-title">Our Services</h3>
                </div>
                <div className="footer-card-body">
                  <ul className="footer-links">
                    {services.map((service, index) => (
                      <li key={index}>
                        <span className="footer-link">
                          <span className="link-icon">★</span>
                          {service}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Newsletter & Social Card */}
            <div className="col-lg-3 col-md-6">
              <div className="footer-card" data-aos="fade-up" data-aos-delay="300">
                <div className="footer-card-header">
                  <h3 className="card-title">Stay Updated</h3>
                </div>
                <div className="footer-card-body">
                  <p className="newsletter-text">
                    Subscribe to our newsletter for tips, offers, and updates.
                  </p>
                  
                  <div className="newsletter-form">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="newsletter-input"
                    />
                    <button className="newsletter-btn">
                      <span className="btn-icon">✉️</span>
                      Subscribe
                    </button>
                  </div>

                  <div className="social-section">
                    <h4 className="social-title">Follow Us</h4>
                    <div className="social-links">
                      {socialLinks.map((social, index) => (
                        <a
                          key={index}
                          href={social.url}
                          className="social-link"
                          aria-label={social.name}
                        >
                          <span className="social-icon">{social.icon}</span>
                          <span className="social-tooltip">{social.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              © {currentYear} Capture Studio. All rights reserved.
            </div>
            <div className="footer-bottom-links">
              <Link to="/privacy" className="bottom-link">Privacy Policy</Link>
              <span className="separator">•</span>
              <Link to="/terms" className="bottom-link">Terms of Service</Link>
              <span className="separator">•</span>
              <Link to="/cookies" className="bottom-link">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Button in Footer */}
      <button 
        className="footer-back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <span className="arrow-icon">↑</span>
        <span className="back-text">Back to Top</span>
      </button>
    </footer>
  );
};

export default Footer;