import React from 'react';
import '../Global.css';
import garageimg1 from '../Asserts/garageimg1.png';
import garageimg2 from '../Asserts/garageimg2.png';
import garageimg3 from '../Asserts/garageimg3.png';

const garages = [
  {
    badge: "Premium Showroom",
    img: garageimg1,
    title: "Apex Motors Garage",
    rating: "4.9",
    location: "Indiranagar, Bengaluru"
  },
  {
    badge: "Authorised Service",
    img: garageimg2,
    title: "Throttle Workshop",
    rating: "4.8",
    location: "Andheri West, Mumbai"
  },
  {
    badge: "Heritage Garage",
    img: garageimg3,
    title: "Iron Horse Motors",
    rating: "4.9",
    location: "Sector 29, Gurgaon"
  }
];

const Garage = () => {
  return (
    <section id="garage-partners" className="garage-section">
      <div className="garage-header">
        <h2 className="garage-heading">Partner garages & showrooms.</h2>
        <p className="garage-subheading">
          A curated network of authorised workshops and premium showrooms — vetted for
          <br />
          quality, equipment, and craftsmanship.
        </p>
      </div>

      <div className="garage-grid">
        {garages.map((garage, index) => (
          <div key={index} className="garage-card">
            <div className="garage-img-wrapper">
              <span className="garage-badge">{garage.badge}</span>
              <img src={garage.img} alt={garage.title} className="garage-img" />
            </div>
            <div className="garage-info">
              <div className="garage-title-row">
                <h3 className="garage-title">{garage.title}</h3>
                <div className="garage-rating">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="star-icon">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                  <span>{garage.rating}</span>
                </div>
              </div>
              <div className="garage-location">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pin-icon">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{garage.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Garage;
