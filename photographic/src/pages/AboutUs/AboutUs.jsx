import React from 'react';
import './AboutUs.scss';
import heroVideo from '../../assets/images/ab.mp4';

const AboutUs = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Alex Morgan',
      role: 'Lead Photographer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: '10+ years of experience in photography'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'Studio Director',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b786d4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Specializes in fashion and editorial photography'
    },
    {
      id: 3,
      name: 'Michael Rodriguez',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      bio: 'Expert in landscape and commercial photography'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero static-section">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6" data-aos="fade-right">
              <h1 className="hero-title">Our Story</h1>
              <p className="hero-subtitle">
                Capturing moments, creating memories since 2010
              </p>
              <p className="hero-description">
                At Capture Studio, we believe every moment tells a story. 
                Our passion for photography goes beyond just taking pictures - 
                we create visual narratives that last a lifetime.
              </p>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              {/* <div className="hero-image">
                <img 
                  src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Our Studio" 
                />
              </div> */}
            </div>
          </div>
        </div>
      </section>

      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Every frame we chase is a pledge to light and feeling •</span>
          <span>Capture Studio keeps the story rolling through the lens nonstop •</span>
        </div>
      </div>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-4" data-aos="fade-up">
              <div className="mission-card">
                <div className="mission-icon">🎯</div>
                <h3>Our Mission</h3>
                <p>
                  To capture authentic moments with artistic excellence, 
                  creating photographs that tell unique stories and 
                  preserve memories for generations.
                </p>
              </div>
            </div>
            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <div className="mission-card">
                <div className="mission-icon">💎</div>
                <h3>Our Values</h3>
                <p>
                  Creativity, integrity, and attention to detail drive 
                  everything we do. We believe in building lasting 
                  relationships through exceptional service.
                </p>
              </div>
            </div>
            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
              <div className="mission-card">
                <div className="mission-icon">🌟</div>
                <h3>Our Promise</h3>
                <p>
                  Quality you can trust. From the first consultation to 
                  the final delivery, we ensure every detail exceeds 
                  your expectations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section static-section">
        <div className="container">
          <h2 className="section-title text-center" data-aos="fade-up">
            Meet Our Team
          </h2>
          <p className="section-subtitle text-center" data-aos="fade-up" data-aos-delay="200">
            Passionate professionals dedicated to capturing your story
          </p>
          
          <div className="row">
            {teamMembers.map((member, index) => (
              <div className="col-lg-4 col-md-6" key={member.id} data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="team-card">
                  <div className="team-image">
                    <img src={member.image} alt={member.name} />
                    <div className="social-links">
                      <a href="#" className="social-link">📷</a>
                      <a href="#" className="social-link">📘</a>
                      <a href="#" className="social-link">📸</a>
                    </div>
                  </div>
                  <div className="team-info">
                    <h3>{member.name}</h3>
                    <p className="role">{member.role}</p>
                    <p className="bio">{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="row">
            <div className="col-md-3 col-6" data-aos="fade-up">
              <div className="stat-card">
                <h3 className="stat-number">12+</h3>
                <p className="stat-label">Years Experience</p>
              </div>
            </div>
            <div className="col-md-3 col-6" data-aos="fade-up" data-aos-delay="100">
              <div className="stat-card">
                <h3 className="stat-number">1500+</h3>
                <p className="stat-label">Happy Clients</p>
              </div>
            </div>
            <div className="col-md-3 col-6" data-aos="fade-up" data-aos-delay="200">
              <div className="stat-card">
                <h3 className="stat-number">5000+</h3>
                <p className="stat-label">Photos Captured</p>
              </div>
            </div>
            <div className="col-md-3 col-6" data-aos="fade-up" data-aos-delay="300">
              <div className="stat-card">
                <h3 className="stat-number">50+</h3>
                <p className="stat-label">Awards Won</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;