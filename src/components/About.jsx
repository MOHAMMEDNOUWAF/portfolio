import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-title">
        <h2>About Me</h2>
      </div>
      <div className="about-content">
        <div className="about-text glass">
          <p>
            I am a passionate <strong>AI & Data Science student</strong> at <strong>Paavai Engineering College</strong> with a deep interest in machine learning, neural networks, and developing smart solutions for real-world problems.
          </p>
          <p>
            My recent research includes a <strong>Smart Food Ordering System</strong> presented at ICATS 2025. I focus on creating models that are not only accurate but also interpretable and scalable, bridging the gap between research and practical applications.
          </p>
          <p>
            When I'm not coding or analyzing datasets, you can find me reading about the latest breakthroughs in LLMs or building intelligent systems that help people interact with data more effectively.
          </p>
        </div>
        <div className="about-stats">
          <div className="stat-card glass">
            <span className="stat-number">2+</span>
            <span className="stat-label">Years of Data Exp.</span>
          </div>
          <div className="stat-card glass">
            <span className="stat-number">15+</span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-card glass">
            <span className="stat-number">5+</span>
            <span className="stat-label">ML Certifications</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
