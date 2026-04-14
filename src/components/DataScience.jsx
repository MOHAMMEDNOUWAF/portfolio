import React from 'react';
import './DataScience.css';
import DataStory from './DataStory';
import MLPlayground from './MLPlayground';
import LiveExplorer from './LiveExplorer';

const DataScience = () => {
  return (
    <section id="data-science" className="data-science">
      <div className="section-title">
        <h2>Data Architecture & ML Innovations</h2>
      </div>

      <div className="ds-description">
        <p>I build interactive, user-focused models. Below is a demonstration of how a data science candidate bridges the gap between raw Python scripts and real-world analytical products.</p>
      </div>

      {/* Feature 1: Scroll Storytelling */}
      <div className="interactive-section">
        <div className="interactive-header">
          <h3>1. Data Journalism & Storytelling</h3>
          <p>Analyzing the massive shift in food delivery economics using scroll-based unveiling.</p>
        </div>
        <DataStory />
      </div>

      <div className="section-divider"></div>

      {/* Feature 2: ML Playground */}
      <div className="interactive-section">
        <div className="interactive-header">
          <h3>2. Interactive ML Model Playground</h3>
          <p>A live regression model predicting peak hourly orders. Adjust the real-world factors below.</p>
        </div>
        <MLPlayground />
      </div>

      <div className="section-divider"></div>

      {/* Feature 3: Live Dashboard */}
      <div className="interactive-section">
        <div className="interactive-header">
          <h3>3. Real-Time Data Explorer</h3>
          <p>Instantaneous data slicing similar to professional Business Intelligence dashboards.</p>
        </div>
        <LiveExplorer />
      </div>

      <div className="ds-footer glass">
        <p><strong>Tech Stack Used:</strong> React, Recharts, Custom CSS Grid/Animations, IntersectionObserver API</p>
      </div>
    </section>
  );
};

export default DataScience;
