import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.scss';


import PhotoCollage from '../../components/PhotoCollage/PhotoCollage';
import PhotoRing from '../../components/PhotoRing/PhotoRing';
import HomePromoGrid from '../../components/homepromogrid/HomePromoGrid';
import hero1 from '../../assets/images/hero1.jpg';
import hero2 from '../../assets/images/hero2.jpg';
import hero4 from '../../assets/images/hero4.jpg';
import hero6 from '../../assets/images/hero6.jpg';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);
  const carouselRef = useRef(null);

  const slides = [
    {
      id: 1,
      image: hero1,
      title: 'Capture Your Special Moments',
      subtitle: 'Professional photography for weddings, portraits, and events',
      overlay: 'rgba(0, 0, 0, 0.3)'
    },
    {
      id: 2,
      image: hero2,
      title: 'Artistic',
      subtitle: 'Bringing out your unique personality and beauty',
      overlay: 'rgba(74, 144, 226, 0.3)'
    },
    // {
    //   id: 3,
    //   image: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    //   title: 'Wedding Photography',
    //   subtitle: 'Capturing the magic of your special day',
    //   overlay: 'rgba(80, 200, 120, 0.3)'
    // },
    // {
    //   id: 4,
    //   image: 'https://images.unsplash.com/photo-1530785602389-07594beb8b73?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    //   title: 'Family Memories',
    //   subtitle: 'Timeless photographs for generations to cherish',
    //   overlay: 'rgba(200, 80, 120, 0.3)'
    // },
    {
      id: 3,
      image: hero4,
      title: 'Portraits',
      subtitle: 'capturing your unique personality and beauty',
      overlay: 'rgba(120, 80, 200, 0.3)'
    },
    {
      id: 4,
      image: hero6,
      title: 'Wild Life ',
      subtitle: 'Natural light and beautiful locations',
      overlay: 'rgba(80, 160, 200, 0.3)'
    }
  ];

  // Auto-scroll functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % slides.length;
        setProgress(0);
        return next;
      });
    }, 5000); // Change slide every 5 seconds

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 100 / 5000 * 100; // Update every 100ms
      });
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [slides.length]);

  // Manual slide navigation
  const goToSlide = (index) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => {
      const next = (prev + 1) % slides.length;
      setProgress(0);
      return next;
    });
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => {
      const prevIndex = prev === 0 ? slides.length - 1 : prev - 1;
      setProgress(0);
      return prevIndex;
    });
  };

  return (
    <div className="hero-carousel">
      {/* Main Carousel */}
      <div 
        className="carousel-container"
        ref={carouselRef}
      >
        {/* Slides */}
        <div 
          className="slides-wrapper"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`slide ${index === currentSlide ? 'active' : ''}`}
              style={{
                backgroundImage: `linear-gradient(${slide.overlay}, ${slide.overlay}), url(${slide.image})`
              }}
            >
              {/* Zoom container */}
              <div className="zoom-container">
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="zoom-image"
                  loading="lazy"
                />
              </div>

              {/* Content Overlay */}
              <div className="slide-content" data-aos="fade-up">
                <div className="content-wrapper">
                  {/* <div className="slide-indicator">
                    <span className="slide-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="slide-total">/{String(slides.length).padStart(2, '0')}</span>
                  </div> */}
                  
                  <h1 className="slide-title">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i} className="title-word" style={{ '--i': i }}>
                        {word}
                      </span>
                    ))}
                  </h1>
                  
                  <p className="slide-subtitle">{slide.subtitle}</p>
                  
                  <div className="slide-buttons">
                    <button className="btn-primary-glass">
                      <span className="btn-icon">📸</span>
                      Book Now
                    </button>
                    {/* <button className="btn-glass">
                      <span className="btn-icon">🎨</span>
                      View Gallery
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button className="nav-button prev" onClick={prevSlide}>
          <span className="nav-icon">←</span>
        </button>
        <button className="nav-button next" onClick={nextSlide}>
          <span className="nav-icon">→</span>
        </button>

        <div className="hero-marquee" aria-hidden="true">
          <div className="hero-marquee-track">
            <span className="hero-marquee-text">
              Capture Studio • Weddings • Portraits • Events • Outdoor •
            </span>
            <span className="hero-marquee-text" aria-hidden="true">
              Capture Studio • Weddings • Portraits • Events • Outdoor •
            </span>
          </div>
        </div>

        {/* Play/Pause Button */}
        {/* <button 
          className="play-pause-button"
          onClick={() => setIsPaused(!isPaused)}
        >
          <span className="play-pause-icon">
            {isPaused ? '▶' : '⏸'}
          </span>
        </button> */}

        {/* Progress Indicator */}
        {/* <div className="progress-container">
          {slides.map((_, index) => (
            <div 
              key={index}
              className={`progress-bar ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
            >
              <div 
                className="progress-fill"
                style={{ 
                  width: index === currentSlide ? `${progress}%` : '0%' 
                }}
              ></div>
              <span className="progress-label">0{index + 1}</span>
            </div>
          ))}
        </div> */}

        {/* Slide Dots */}
        {/* <div className="slide-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            >
              <div className="dot-progress"></div>
            </button>
          ))}
        </div> */}
      </div>

      {/* Additional Stats Overlay
      <div className="stats-overlay" data-aos="fade-up" data-aos-delay="300">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-icon">📸</div>
            <div className="stat-content">
              <h3 className="stat-number">5000+</h3>
              <p className="stat-label">Photos Captured</p>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">😊</div>
            <div className="stat-content">
              <h3 className="stat-number">1500+</h3>
              <p className="stat-label">Happy Clients</p>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">🏆</div>
            <div className="stat-content">
              <h3 className="stat-number">50+</h3>
              <p className="stat-label">Awards Won</p>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <h3 className="stat-number">12+</h3>
              <p className="stat-label">Years Experience</p>
            </div>
          </div>
        </div>
      </div> */}

      {/* Scroll Indicator */}
      {/* <div className="scroll-indicator">
        <div className="scroll-text">Scroll</div>
        <div className="scroll-line"></div>
      </div> */}
    </div>
  );
};

const Home = () => {
  return (
    <div className="home-page">
      <HeroCarousel />

      <section className="home-intro static-section">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6" data-aos="fade-right">
              <h2 className="section-title">Photography that feels real</h2>
              <p className="section-subtitle">
                Weddings, portraits, events, and studio sessions — crafted with a clean,
                modern look and delivered fast.
              </p>
              <div className="home-intro-actions">
                <Link to="/contact" className="btn-primary-glass">
                  Book a Session
                </Link>
                <Link to="/about" className="btn-glass">
                  About Us
                </Link>
                <Link to="/gallery" className="btn-glass">
                  View Gallery
                </Link>
              </div>
            </div>

            <div className="col-lg-6" data-aos="fade-left">
              <div className="home-intro-card card-glass card-glass--hover">
                <h3 className="home-intro-card-title">What you get</h3>
                <ul className="home-intro-list">
                  <li>Creative direction and posing guidance</li>
                  <li>High-res edits + web-ready exports</li>
                  <li>On-time delivery and transparent pricing</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-featured static-section">
        <div className="container">
          <h2 className="section-title section-title--xl section-title--outline text-center" data-aos="fade-up">
            Featured <span className="section-title__fill">Work</span>
          </h2>
          <p className="section-subtitle text-center" data-aos="fade-up" data-aos-delay="150">
            A quick look at our most-loved styles.
          </p>
          <PhotoCollage />
        </div>
      </section>

      <section className="home-interactive static-section">
        <div className="container">
          <PhotoRing />
        </div>
      </section>

      <HomePromoGrid />

      <section className="home-cta">
        <div className="container">
          <div className="home-cta-card card-glass" data-aos="zoom-in">
            <div className="home-cta-content">
              <h2 className="home-cta-title">Ready to book your shoot?</h2>
              <p className="home-cta-subtitle">
                Tell us what you’re planning — we’ll reply within 24 hours.
              </p>
            </div>
            <div className="home-cta-actions">
              <Link to="/contact" className="btn-primary-glass">
                Contact Us
              </Link>
              <Link to="/about" className="btn-glass">
                Meet the Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;