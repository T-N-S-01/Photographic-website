import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './Gallery.scss';
import heroVideo from '../../assets/images/gallery.mp4';
import r1 from '../../assets/images/r1.jpg';
import r2 from '../../assets/images/r2.jpg';
import r3 from '../../assets/images/r3.jpg';
import r4 from '../../assets/images/r4.jpg';
import r5 from '../../assets/images/r5.png';
import r6 from '../../assets/images/r6.jpg';
import r7 from '../../assets/images/r7.jpg';
import r8 from '../../assets/images/r8.jpg';
import g1 from '../../assets/images/g1.jpg';
import g2 from '../../assets/images/g2.jpg';
import g3 from '../../assets/images/g3.jpg';
import g4 from '../../assets/images/g4.jpg';
import g5 from '../../assets/images/g5.jpg';
import g6 from '../../assets/images/g6.jpg';
const Gallery = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const allowedFilters = useMemo(
    () => new Set(['all', 'wedding', 'portrait', 'family', 'corporate', 'fashion', 'wild']),
    []
  );

  const getFilterFromSearch = () => {
    const category = new URLSearchParams(location.search).get('category');
    const normalized = (category ?? 'all').trim().toLowerCase();
    return allowedFilters.has(normalized) ? normalized : 'all';
  };

  const [filter, setFilter] = useState(getFilterFromSearch);

  const galleryItems = [
    
    ,{ id: 14, category: 'wedding', url: r1 }
    ,{ id: 15, category: 'fashion', url: r2 }
    ,{ id: 16, category: 'portrait', url: r3 }
    ,{ id: 17, category: 'family', url: r4 }
    ,{ id: 18, category: 'corporate', url: r5 }
    ,{ id: 19, category: 'wedding', url: r6 }
    ,{ id: 20, category: 'fashion', url: r7 }
    ,{ id: 21, category: 'portrait', url: r8 }
    ,{ id: 22, category: 'family', url: g1 }
    ,{ id: 23, category: 'wild', url: g2 }
    ,{ id: 24, category: 'corporate', url: g3 }
    ,{ id: 25, category: 'fashion', url: g4 }
    ,{ id: 26, category: 'wedding', url: g5 }
    ,{ id: 27, category: 'family', url: g6 }
  ];

  useEffect(() => {
    setFilter(getFilterFromSearch());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="container">
          <div className="hero-content text-center">
            <h1 className="hero-title section-title section-title--outline">Our Gallery</h1>
            <p className="hero-subtitle">
              Explore our collection of stunning photographs
            </p>
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">
          <div className="filter-buttons">
            {['all', 'wedding', 'portrait', 'family', 'corporate', 'fashion', 'wild'].map(category => (
              <button
                key={category}
                className={`filter-btn ${filter === category ? 'active' : ''}`}
                onClick={() => {
                  setFilter(category);
                  if (category === 'all') {
                    navigate('/gallery', { replace: true });
                  } else {
                    navigate(`/gallery?category=${encodeURIComponent(category)}`, { replace: true });
                  }
                }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="gallery-item"
                data-aos="fade-up"
                data-category={item.category}
              >
                <div className="gallery-image">
                  <img src={item.url} alt={`Gallery ${item.id}`} />
                  <div className="image-overlay">
                    <div className="overlay-content">
                      <span className="category-badge">
                        {item.category}
                      </span>
                      <button className="view-btn">
                        <span className="icon">👁️</span>
                        View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="load-more text-center mt-5">
            <button className="btn-primary-glass">
              Load More Photos
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;