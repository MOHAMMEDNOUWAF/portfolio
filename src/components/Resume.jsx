import React from 'react';
import './Resume.css';
import { Download, FileText } from 'lucide-react';
import cvFile from '../assets/Nouwaf cv.pdf';

const Resume = () => {
  return (
    <section id="resume" className="resume">
      <div className="section-title">
        <h2>Professional Resume</h2>
      </div>
      <div className="resume-container glass">
        <div className="resume-preview">
          <div className="preview-header">
            <FileText size={48} color="#99B898" />
            <div className="preview-info">
              <h3>Mohammed_Nouwaf_CV_2026.pdf</h3>
              <p>Updated March 2026 • 245 KB</p>
            </div>
          </div>
          <div className="preview-body">
            <div className="preview-line"></div>
            <div className="preview-line short"></div>
            <div className="preview-grid">
              <div className="preview-box"></div>
              <div className="preview-box"></div>
            </div>
            <div className="preview-line"></div>
          </div>
          <div className="resume-overlay">
            <a href={cvFile} target="_blank" rel="noopener noreferrer" className="btn btn-primary download-btn">
              <Download size={20} /> View / Download CV
            </a>
          </div>
        </div>
        <div className="resume-cta">
          <h3>Elevate Your Data Strategy</h3>
          <p>I'm currently looking for new opportunities in AI research and Data Science consulting. Let's build something remarkable together.</p>
          <div className="resume-tags">
            <span className="res-tag">Open to Work</span>
            <span className="res-tag">Full-time / Part-time</span>
            <span className="res-tag">Remote Friendly</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
