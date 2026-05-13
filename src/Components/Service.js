import React from 'react';
import '../Global.css';
import serviceicon1 from '../Asserts/serviceicon1.png';
import serviceicon2 from '../Asserts/serviceicon2.png';
import serviceicon3 from '../Asserts/serviceicon3.png';
import serviceicon4 from '../Asserts/serviceicon4.png';
import serviceicon5 from '../Asserts/serviceicon5.png';
import serviceicon6 from '../Asserts/serviceicon6.png';

const servicesData = [
  {
    title: "Doorstep Bike Service",
    desc: "A certified mechanic at your address, with a fully equipped toolkit.",
    icon: <img src={serviceicon1} alt="Doorstep Bike Service icon" />
  },
  {
    title: "Emergency Breakdown",
    desc: "Stuck on the road? Roadside support reaches you in 30 minutes.",
    icon: <img src={serviceicon2} alt="Emergency Breakdown icon" />
  },
  {
    title: "Pickup & Garage Repair",
    desc: "We pick up your bike, repair at a partner garage, and drop it back.",
    icon: <img src={serviceicon3} alt="Pickup & Garage Repair icon" />
  },
  {
    title: "Annual Maintenance",
    desc: "Scheduled servicing plans that keep your bike road-ready year long.",
    icon: <img src={serviceicon4} alt="Annual Maintenance icon" />
  },
  {
    title: "Genuine Spare Parts",
    desc: "OEM and verified spares with warranty — no compromises.",
    icon: <img src={serviceicon5} alt="Genuine Spare Parts icon" />
  },
  {
    title: "Insurance Assistance",
    desc: "Cashless claim help and renewals from our in-app advisors.",
    icon: <img src={serviceicon6} alt="Insurance Assistance icon" />
  }
];

const Service = () => {
  return (
    <section id="services" className="service-section">
      <div className="service-header">
        <h2 className="service-heading">Servicing built around your ride.</h2>
        <p className="service-subheading">
          From quick tune-ups to full rebuilds — every service is
          <br />
          delivered by trained mechanics and tracked in real time.
        </p>
      </div>

      <div className="service-grid">
        {servicesData.map((service, index) => (
          <div key={index} className="service-card-item">
            <div className="service-icon-wrapper">
              {service.icon}
            </div>
            <h3 className="service-card-title">{service.title}</h3>
            <p className="service-card-desc">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Service;
