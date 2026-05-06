import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const images = [
    { id: 1, src: '/hero-bg.png', title: 'Bridal Silk' },
    { id: 2, src: '/hero-bg.png', title: 'Party Wear' },
    { id: 3, src: '/hero-bg.png', title: 'Traditional Cotton' },
    { id: 4, src: '/hero-bg.png', title: 'Designer Crepe' }
  ];

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <p className="section-subtitle">Portfolio</p>
        <h2 className="section-title">Our Work</h2>
        
        <div className="gallery-grid">
          {images.map(image => (
            <div key={image.id} className="gallery-item">
              <img src={image.src} alt={image.title} />
              <div className="gallery-overlay">
                <span>{image.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
