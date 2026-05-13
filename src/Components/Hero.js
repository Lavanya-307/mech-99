import React from 'react';
import '../Global.css';
import heroicon1 from '../Asserts/heroicon1.png';
import heroicon2 from '../Asserts/heroicon2.png';
import heroicon3 from '../Asserts/heroicon3.png';
import heroicon4 from '../Asserts/heroicon4.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Professional Bike Service.<br />
          <span className="hero-title-highlight">Right From Your Home.</span>
        </h1>
        <p className="hero-subtitle">
          Trusted mechanics, doorstep repair, garage partnerships, and<br />
          premium servicing — all managed through MECH99.
        </p>
        <div className="hero-buttons">
          <button className="hero-btn hero-btn-primary">Book Service &rarr;</button>
          <button className="hero-btn hero-btn-secondary">Explore Garage Partners</button>
        </div>
      </div>
      
      <div className="hero-tags">
        <span className="hero-tag"><img src={heroicon1} alt="Verified Mechanics icon" className="hero-tag-icon" /> Verified Mechanics</span>
        <span className="hero-tag"><img src={heroicon2} alt="Pickup & Drop icon" className="hero-tag-icon" /> Pickup & Drop</span>
        <span className="hero-tag"><img src={heroicon3} alt="Genuine Parts icon" className="hero-tag-icon" /> Genuine Parts</span>
        <span className="hero-tag"><img src={heroicon4} alt="Live Tracking icon" className="hero-tag-icon" /> Live Tracking</span>
      </div>
    </section>
  );
};

export default Hero;
