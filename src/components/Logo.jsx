import React from 'react';
import './Logo.css';

const Logo = ({ size = "2.2rem", className = "" }) => {
  return (
    <div className={`custom-nf-logo ${className}`} style={{ transform: `scale(${parseFloat(size) / 2.2})`, transformOrigin: 'left center' }}>
      <div className="nf-letters" style={{ fontSize: size }}>
        <span className="nf-n">N</span>
        <span className="nf-f">F</span>
      </div>
      <div className="nf-dot" style={{ 
        width: `${parseFloat(size) * 3.6}px`, 
        height: `${parseFloat(size) * 3.6}px` 
      }}></div>
    </div>
  );
};

export default Logo;
