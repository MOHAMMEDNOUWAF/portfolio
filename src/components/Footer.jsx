import React from 'react';
import './Footer.css';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <Logo size="1.8rem" className="footer-logo" />
        <p className="footer-text">&copy; {new Date().getFullYear()} NF Portfolio. All rights reserved.</p>
        <div className="footer-links">
          <a href="#hero">Home</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
