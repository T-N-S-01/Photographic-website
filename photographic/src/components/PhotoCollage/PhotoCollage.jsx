import React from 'react';
import { useNavigate } from 'react-router-dom';
import './PhotoCollage.scss';
import g1 from '../../assets/images/g1.jpg';
import g2 from '../../assets/images/g2.jpg';
import g3 from '../../assets/images/g3.jpg';
import g4 from '../../assets/images/g4.jpg';
import g5 from '../../assets/images/g5.jpg';
import g6 from '../../assets/images/g6.jpg';




const PhotoCollage = () => {
  const navigate = useNavigate();

  const photos = [
    {
      id: 1,
      url: g1,
      category: 'Portrait',
      title: 'Elegant Portrait',
      description: 'Studio-style portraits with clean composition and natural skin tones.'
    },
    {
      id: 2,
      url: g4,
      category: 'Wedding',
      title: 'Wedding Bliss',
      description: 'Timeless wedding moments captured with a cinematic, storytelling feel.'
    },
    {
      id: 3,
      url: g2,
      category: 'Fashion',
      title: 'Fashion Editorial',
      description: 'Editorial frames with confident styling, texture, and controlled light.'
    },
    {
      id: 4,
      url: g6,
      category: 'Portrait',
      title: 'Natural Beauty',
      description: 'Soft, flattering portraits designed for authenticity and elegance.'
    },
    {
      id: 5,
      url: g5,
      category: 'Wedding',
      title: 'First Dance',
      description: 'Emotive highlights of your day—movement, atmosphere, and real reactions.'
    },
    {
      id: 6,
      url: g3,
      category: 'Wild',
      title: 'Wild',
      description: 'Wild, editorial frames with confident styling, texture, and controlled light.'
    }
  ];

  return (
    <div className="photo-collage">
      <div className="collage-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            className="collage-item"
            type="button"
            onClick={() => navigate(`/gallery?category=${encodeURIComponent(photo.category.toLowerCase())}`)}
            data-aos="zoom-in"
            data-aos-delay={index * 100}
          >
            <span className="image-container">
              <img src={photo.url} alt={photo.title} loading="lazy" />
              <span className="overlay">
                <span className="photo-info">
                  <span className="category">{photo.category}</span>
                  <span className="title">{photo.title}</span>
                  <span className="desc">{photo.description}</span>
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="collage-controls">
        <button className="btn-glass" onClick={() => (window.location.href = '/gallery')}>
          View Full Gallery
        </button>
      </div>
    </div>
  );
};

export default PhotoCollage;
