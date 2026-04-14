import React from 'react';
import './Projects.css';
import { ExternalLink, Code as Github } from 'lucide-react';

const ProjectCard = ({ title, description, tags, link, github, image }) => (
  <div className="project-card glass">
    <div className="project-visual">
      <div className="project-overlay">
        <div className="project-links">
          <a href={github} target="_blank" rel="noopener noreferrer"><Github size={20} /></a>
          <a href={link} target="_blank" rel="noopener noreferrer"><ExternalLink size={20} /></a>
        </div>
      </div>
      <div className="project-image-placeholder">
        <span>{title} Preview</span>
      </div>
    </div>
    <div className="project-info">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="project-tags">
        {tags.map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>
    </div>
  </div>
);

const Projects = () => {
  const projects = [
    {
      title: "Smart Food Ordering System",
      description: "An AI-powered system presented at ICATS 2025, optimizing the ordering process using adaptive machine learning technologies.",
      tags: ["Python", "System Design", "Adaptive AI"],
      link: "#",
      github: "https://github.com/MohammedNouwaf"
    },
    {
      title: "Medical Image Classification",
      description: "CNN-based model for classifying chest X-rays with 98.5% accuracy, focused on identifying early-stage pneumonia.",
      tags: ["Computer Vision", "TensorFlow", "Pandas"],
      link: "#",
      github: "https://github.com/MohammedNouwaf"
    },
    {
      title: "Stock Price Predictor",
      description: "LSTM neural network for forecasting stock market trends based on historical data and real-time news sentiment.",
      tags: ["Finance", "Deep Learning", "Keras"],
      link: "#",
      github: "https://github.com/MohammedNouwaf"
    },
    {
      title: "Customer Segmentation App",
      description: "Unsupervised learning project using K-Means clustering to identify distinct customer personas for marketing strategies.",
      tags: ["Scikit-learn", "Clustering", "Plotly"],
      link: "#",
      github: "https://github.com/MohammedNouwaf"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="section-title">
        <h2>Featured Projects</h2>
      </div>
      <div className="projects-container">
        {projects.map((proj, index) => (
          <ProjectCard key={index} {...proj} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
