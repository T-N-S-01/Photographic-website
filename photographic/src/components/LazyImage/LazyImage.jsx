import React, { useState, useEffect } from 'react';
import './LazyImage.scss';

const LazyImage = ({ src, alt, className, ...props }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.onload = () => setLoaded(true);
    img.onerror = () => setError(true);
  }, [src]);

  if (error) {
    return (
      <div className={`lazy-image error ${className}`}>
        <span>📷</span>
        <p>Image failed to load</p>
      </div>
    );
  }

  return (
    <div className={`lazy-image ${loaded ? 'loaded' : 'loading'} ${className}`}>
      {!loaded && (
        <div className="image-placeholder">
          <div className="spinner"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${loaded ? 'visible' : ''}`}
        loading="lazy"
        {...props}
      />
    </div>
  );
};

export default LazyImage;