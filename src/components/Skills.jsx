import React from 'react';
import './Skills.css';
import { Database, Code, Shield, PieChart, Info, BookOpen } from 'lucide-react';

const SkillCategory = ({ title, icon, skills }) => (
  <div className="skill-category glass">
    <div className="category-header">
      {icon}
      <h3>{title}</h3>
    </div>
    <div className="skills-grid">
      {skills.map((skill, index) => (
        <div key={index} className="skill-tag">
          {skill}
        </div>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const categories = [
    {
      title: "Programming",
      icon: <Code size={24} color="#99B898" />,
      skills: ["Python", "JavaScript", "SQL", "C++", "HTML/CSS"]
    },
    {
      title: "Data Science",
      icon: <PieChart size={24} color="#FF847C" />,
      skills: ["Pandas & NumPy", "Matplotlib & Seaborn", "Scikit-learn", "TensorFlow & PyTorch", "Statistical Modeling"]
    },
    {
      title: "Tools",
      icon: <Database size={24} color="#FECEA8" />,
      skills: ["Git & GitHub", "Docker", "VS Code", "Jupyter Notebooks", "AWS / Azure Basics"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="section-title">
        <h2>Expertise & Skills</h2>
      </div>
      <div className="skills-container">
        {categories.map((cat, index) => (
          <SkillCategory key={index} {...cat} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
