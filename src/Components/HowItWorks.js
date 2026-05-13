import React from 'react';
import '../Global.css';

// Import images from Asserts (note the typo in wrokimg1)
import workimg1 from '../Asserts/wrokimg1.png';
import workimg2 from '../Asserts/workimg2.png';
import workimg3 from '../Asserts/workimg3.png';
import workimg4 from '../Asserts/workimg4.png';

const steps = [
  {
    num: "01",
    title: "Book Service",
    desc: "Pick the service, slot, and address in under a minute.",
    icon: workimg1
  },
  {
    num: "02",
    title: "Mechanic Assigned",
    desc: "A verified expert is matched and confirmed instantly.",
    icon: workimg2
  },
  {
    num: "03",
    title: "Repair & Tracking",
    desc: "Watch live status, parts used, and ETA in your app.",
    icon: workimg3
  },
  {
    num: "04",
    title: "Delivery Complete",
    desc: "Bike returned, invoice sent, warranty activated.",
    icon: workimg4
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="steps-section">
      <h2 className="steps-heading">From request to ride — in four steps.</h2>
      <div className="steps-container">
        {steps.map((step, index) => (
          <div key={index} className="step-card">
            <img src={step.icon} alt={step.title} className="step-header-img" />
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
