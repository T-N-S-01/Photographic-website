import React from 'react';
import './PhotoRing.scss';
import r1 from '../../assets/images/r1.jpg';
import r2 from '../../assets/images/r2.jpg';
import r3 from '../../assets/images/r3.jpg';
import r4 from '../../assets/images/r4.jpg';
import r5 from '../../assets/images/r5.png';
import r6 from '../../assets/images/r6.jpg';
import r7 from '../../assets/images/r7.jpg';
import r8 from '../../assets/images/r8.jpg';

const PhotoRing = () => {
  const photos = [
    r1,
    r2,
    r3,
    r4,
    r5,
    // r6,
    // r7,
    // r8
  ];

  return (
    <div className="photo-ring-container">
      <div className="ring-content">
        <h2 className="ring-title section-title section-title--xl section-title--outline" data-aos="fade-up">
          Explore <span className="section-title__fill">Gallery</span>
        </h2>
        <p className="ring-subtitle" data-aos="fade-up" data-aos-delay="400">
          Scroll to rotate through highlights from weddings, portraits, events, and studio sessions.
          Join us to capture your special moments with clean edits, natural colors, and timeless framing.
        </p>
      </div>
      
      <div className="photo-ring-wrapper">
        <div className="photo-ring">
          {photos.map((photo, index, arr) => (
            <div
              key={index}
              className="ring-item"
              style={{ '--position': index + 1, '--quantity': arr.length }}
            >
              <div className="ring-photo">
                <img src={photo} alt={`Gallery ${index + 1}`} />
              </div>
            </div>
          ))}
        </div>
        {/* <div className="ring-center">
          <div className="center-content">
            <span className="center-icon">🌟</span>
            <h3>Featured Work</h3>
            <p>Scroll to explore</p>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default PhotoRing;