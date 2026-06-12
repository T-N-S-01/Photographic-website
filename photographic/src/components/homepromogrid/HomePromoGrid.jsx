import React from 'react';
import { Link } from 'react-router-dom';
import './HomePromoGrid.scss';

import hero1 from '../../assets/images/hero1.jpg';
import hero2 from '../../assets/images/hero2.jpg';
import hero3 from '../../assets/images/hero3.jpg';
import hero4 from '../../assets/images/hero4.jpg';
import hero5 from '../../assets/images/hero5.jpg';
import hero6 from '../../assets/images/hero6.jpg';

const HomePromoGrid = () => {
  const collageItems = [
    { src: hero3, alt: 'Featured' },
    { src: hero5, alt: 'Scene' },
    { src: hero6, alt: 'Detail' },
    { src: hero2, alt: 'Portrait' },
    { src: hero4, alt: 'Moment' },
    { src: hero1, alt: 'Story' },
    { src: hero6, alt: 'Studio' },
    { src: hero2, alt: 'Session' }
  ];

  return (
    <section className="home-promo-grid">
      <div className="promo-grid">
        <div className="promo-tile promo-tile--text" data-aos="fade-right">
          <span className="promo-corner promo-corner--tl" aria-hidden="true" />
          <span className="promo-corner promo-corner--tr" aria-hidden="true" />
          <span className="promo-corner promo-corner--bl" aria-hidden="true" />
          <span className="promo-corner promo-corner--br" aria-hidden="true" />

          <div className="promo-content">
            <h2 className="promo-title">Masterclass</h2>
            <p className="promo-body">
              You’re invited into the creative world of fine‑art photography.
              A complete, step‑by‑step masterclass that takes you from idea to a
              fully edited image that tells a story.
            </p>
            <Link to="/contact" className="promo-btn">
              Enroll Now →
            </Link>
          </div>
        </div>

        <div className="promo-tile promo-tile--image" data-aos="fade-left">
          <span className="promo-corner promo-corner--tl" aria-hidden="true" />
          <span className="promo-corner promo-corner--tr" aria-hidden="true" />
          <span className="promo-corner promo-corner--bl" aria-hidden="true" />
          <span className="promo-corner promo-corner--br" aria-hidden="true" />

          <img src={hero2} alt="Masterclass" loading="lazy" />
        </div>

        <div className="promo-tile promo-tile--image" data-aos="fade-right" data-aos-delay="100">
          <span className="promo-corner promo-corner--tl" aria-hidden="true" />
          <span className="promo-corner promo-corner--tr" aria-hidden="true" />
          <span className="promo-corner promo-corner--bl" aria-hidden="true" />
          <span className="promo-corner promo-corner--br" aria-hidden="true" />

          <img src={hero4} alt="Photo tour" loading="lazy" />
        </div>

        <div className="promo-tile promo-tile--text" data-aos="fade-left" data-aos-delay="100">
          <span className="promo-corner promo-corner--tl" aria-hidden="true" />
          <span className="promo-corner promo-corner--tr" aria-hidden="true" />
          <span className="promo-corner promo-corner--bl" aria-hidden="true" />
          <span className="promo-corner promo-corner--br" aria-hidden="true" />

          <div className="promo-content">
            <h2 className="promo-title">Photo Tours</h2>
            <p className="promo-kicker">
              Photo tour for creative souls — intensive trips with guided shoots,
              styling ideas, and hands‑on feedback.
            </p>
          </div>
        </div>
      </div>

      <div className="promo-mosaic" data-aos="fade-up">
        <div className="collage-stage" aria-label="Image collage">
          <div className="collage-card collage-card--center">
            <img src={collageItems[0].src} alt={collageItems[0].alt} loading="lazy" />
          </div>

          <div className="collage-card collage-card--leftTop" aria-hidden="true">
            <img src={collageItems[1].src} alt="" loading="lazy" />
          </div>

          <div className="collage-card collage-card--rightTop" aria-hidden="true">
            <img src={collageItems[2].src} alt="" loading="lazy" />
          </div>

          <div className="collage-card collage-card--rightMid" aria-hidden="true">
            <img src={collageItems[3].src} alt="" loading="lazy" />
          </div>

          <div className="collage-card collage-card--leftBottom" aria-hidden="true">
            <img src={collageItems[4].src} alt="" loading="lazy" />
          </div>

          <div className="collage-card collage-card--midBottom" aria-hidden="true">
            <img src={collageItems[5].src} alt="" loading="lazy" />
          </div>

          <div className="collage-card collage-card--midLeft" aria-hidden="true">
            <img src={collageItems[6].src} alt="" loading="lazy" />
          </div>

          <div className="collage-card collage-card--rightBottom" aria-hidden="true">
            <img src={collageItems[7].src} alt="" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePromoGrid;
