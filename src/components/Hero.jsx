import React, { useRef } from 'react';
import './Hero.css';
import cvFile from '../assets/Nouwaf cv.pdf';
import heroImage from '../assets/np.png';

const Hero = () => {
  const heroRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const { left, top, width, height } = heroRef.current.getBoundingClientRect();
    // Calculate normalized coordinates based on the section wrapper (0 to 1)
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    
    // Set custom CSS properties to drive interactive styling purely via CSS
    heroRef.current.style.setProperty('--mouse-x', x);
    heroRef.current.style.setProperty('--mouse-y', y);
  };

  return (
    <section id="hero" className="hero" ref={heroRef} onMouseMove={handleMouseMove}>
      <div className="grain-overlay"></div>
      <div className="cursor-glow"></div>
      
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">MOHAMMED <span className="highlight">NOUWAF</span></h1>
          <h3 className="hero-title">AI & Data Scientist</h3>
          <p className="hero-tagline">
            Specializing in building intelligent systems that transform raw data into actionable insights through Machine Learning and Neural Networks.
          </p>
          <div className="hero-actions">
            <a href={cvFile} target="_blank" rel="noopener noreferrer" className="btn btn-primary">View CV</a>
            <a href="#projects" className="btn btn-secondary">View Work</a>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="abstract-shape shape-1"></div>
          <div className="abstract-shape shape-2"></div>
          <div className="abstract-shape shape-3"></div>
          
          <div className="hero-image-wrapper">
            <div className="hero-glass-frame"></div>
            <div className="image-contact-shadow"></div>
            <img src={heroImage} alt="Mohammed Nouwaf" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
