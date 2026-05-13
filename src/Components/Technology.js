import React from 'react';
import '../Global.css';
import tech1 from '../Asserts/techimg1.png';
import tech2 from '../Asserts/techimg2.png';
import tech3 from '../Asserts/techimg3.png';
import tech4 from '../Asserts/techimg4.png';
import tech5 from '../Asserts/techimg5.png';
import tech6 from '../Asserts/techimg6.png';

const techData = [
    {
        title: "Certified Mechanics",
        desc: "Trained, background-verified, and continuously rated.",
        icon: tech1
    },
    {
        title: "Transparent Pricing",
        desc: "Upfront estimates. No surprises after the work is done.",
        icon: tech2
    },
    {
        title: "Fast Turnaround",
        desc: "Most services completed within hours, not days.",
        icon: tech3
    },
    {
        title: "Smart Service Tracking",
        desc: "Live status of every step from pickup to delivery.",
        icon: tech4
    },
    {
        title: "Trusted Workshops",
        desc: "Hand-picked partner garages with audited standards.",
        icon: tech5
    },
    {
        title: "Real-time Support",
        desc: "Riders' helpline available all day, every day.",
        icon: tech6
    },
];

const Technology = () => {
    return (
        <section className="tech-section">
            <div className="tech-header">
                <h2 className="tech-heading">A premium garage, powered by technology.</h2>
                <p className="tech-subheading">
                    We've engineered every detail of bike servicing to feel modern, transparent, and effortless.
                </p>
            </div>

            <div className="tech-container">
                <div className="tech-grid">
                    {techData.map((item, index) => (
                        <div key={index} className="tech-card">
                            <div className="tech-icon-wrapper">
                                <img src={item.icon} alt={item.title} />
                            </div>
                            <h3 className="tech-card-title">{item.title}</h3>
                            <p className="tech-card-desc">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Technology;
