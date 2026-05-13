import React from 'react';
import '../Global.css';
import mobile1 from '../Asserts/mobileimg1.png';
import mobile2 from '../Asserts/mobileimg2.png';

const Controlservice = () => {
    const features = [
        "Live mechanic location & ETA",
        "Step-by-step repair updates with photos",
        "Saved bikes, plans & service history",
        "Secure in-app payments and invoices"
    ];

    return (
        <section id="app" className="control-section">
            <div className="control-card-box">
                <div className="control-container">
                    <div className="control-left">
                        <h2 className="control-title">The MECH99 app control every service.</h2>
                        <ul className="control-features">
                            {features.map((feature, index) => (
                                <li key={index} className="control-feature-item">
                                    <div className="check-circle-filled">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="control-right">
                        <div className="mobile-mockups">
                            <img src={mobile1} alt="App Mockup 1" className="mobile-img mobile-1" />
                            <img src={mobile2} alt="App Mockup 2" className="mobile-img mobile-2" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Controlservice;
