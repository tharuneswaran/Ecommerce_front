import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiClock,
  FiPhone,
  FiMail,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiYoutube,
} from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h3 className="footer-heading">Customer Care</h3>
          <div className="footer-heading-line" />
          <ul className="footer-info-list">
            <li className="footer-info-item">
              <FiClock className="footer-info-icon" />
              <div>
                <span className="footer-info-label">Store Hours</span>
                11:00 - 8:00, Monday - Saturday
              </div>
            </li>
            <li className="footer-info-item">
              <FiPhone className="footer-info-icon" />
              <div>
                <span className="footer-info-label">Call Us</span>
                <a href="tel:9825390920">9825390920</a>
              </div>
            </li>
            <li className="footer-info-item">
              <FiMail className="footer-info-icon" />
              <div>
                <span className="footer-info-label">Email Us</span>
                <a href="mailto:menscollection@gmail.com">menscollection@gmail.com</a>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Help &amp; Information</h3>
          <div className="footer-heading-line" />
          <ul className="footer-links">
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/faq">Frequently Asked Questions</Link></li>
            <li><Link to="/support">Support</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-heading">Stay Connected</h3>
          <div className="footer-heading-line" />
          <p className="footer-social-text">
            Follow us on social media and stay up to date.
          </p>
          <div className="footer-social-icons">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FiFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <FiTwitter />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <FiYoutube />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} <span className="footer-brand">Men&apos;s Collection</span>. All rights reserved.</span>
        <span>Classic Menswear &bull; Est. 2001</span>
      </div>
    </footer>
  );
};

export default Footer;
