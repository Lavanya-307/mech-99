import React from 'react';
import '../Global.css';
import logo from '../Asserts/Mech-99-logo.png';
import socialIcon1 from '../Asserts/Footericon1.png';
import socialIcon2 from '../Asserts/footericon2.png';
import socialIcon3 from '../Asserts/footericon3.png';
import socialIcon4 from '../Asserts/footericon4.png';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={logo} alt="MECH 99 Logo" className="footer-logo-img" />
            <p className="footer-description">
              A premium modern bike garage powered by technology<br/> — bringing trusted servicing to every rider's doorstep.
            </p>
          </div>

          <div className="footer-columns">
            <div className="footer-column">
              <h4 className="footer-column-title">Company</h4>
              <ul className="footer-links">
                <li><a href="#about">About</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#press">Press</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-column-title">Services</h4>
              <ul className="footer-links">
                <li><a href="#doorstep">Doorstep</a></li>
                <li><a href="#pickup">Pickup & Drop</a></li>
                <li><a href="#plans">AVC Plans</a></li>
                <li><a href="#parts">Spare Parts</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-column-title">Cities</h4>
              <ul className="footer-links">
                <li><a href="#bengaluru">Bengaluru</a></li>
                <li><a href="#mumbai">Mumbai</a></li>
                <li><a href="#delhi">Delhi NCR</a></li>
                <li><a href="#hyderabad">Hyderabad</a></li>
                <li><a href="#pune">Pune</a></li>
              </ul>
            </div>

            <div className="footer-column">
              <h4 className="footer-column-title">Support</h4>
              <ul className="footer-links">
                <li><a href="#help">Help Center</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#terms">Terms</a></li>
                <li><a href="#privacy">Privacy</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 MECHDS Mobility Pvt. Ltd. All rights reserved.
          </p>
          <div className="footer-socials">
            <a href="#instagram" className="social-icon" aria-label="Instagram">
              <img src={socialIcon1} alt="Instagram" />
            </a>
            <a href="#twitter" className="social-icon" aria-label="Twitter">
              <img src={socialIcon2} alt="Twitter" />
            </a>
            <a href="#linkedin" className="social-icon" aria-label="LinkedIn">
              <img src={socialIcon3} alt="LinkedIn" />
            </a>
            <a href="#facebook" className="social-icon" aria-label="Facebook">
              <img src={socialIcon4} alt="Facebook" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
