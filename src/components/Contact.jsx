import React from 'react';
import './Contact.css';
import { Mail, ExternalLink as Linkedin, Code as Github, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="section-title">
        <h2>Get In Touch</h2>
      </div>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's talk about your next data project.</h3>
          <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
          
          <div className="contact-methods">
            <a href="mailto:mohammednouwaf@gmail.com" className="contact-method glass">
              <Mail size={24} color="#E84A5F" />
              <div className="method-details">
                <span className="method-label">Email Me</span>
                <span className="method-value">mohammednouwaf@gmail.com</span>
              </div>
            </a>
            
            <a href="https://linkedin.com/in/mohammed-nouwaf" target="_blank" rel="noopener noreferrer" className="contact-method glass">
              <Linkedin size={24} color="#99B898" />
              <div className="method-details">
                <span className="method-label">LinkedIn</span>
                <span className="method-value">linkedin.com/in/mohammed-nouwaf</span>
              </div>
            </a>
            
            <a href="https://github.com/MohammedNouwaf" target="_blank" rel="noopener noreferrer" className="contact-method glass">
              <Github size={24} color="#FECEA8" />
              <div className="method-details">
                <span className="method-label">GitHub</span>
                <span className="method-value">github.com/MohammedNouwaf</span>
              </div>
            </a>
          </div>
        </div>
        
        <form className="contact-form glass" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <textarea placeholder="Your Message" rows="5" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            <MessageSquare size={18} /> Send Message
          </button>
        </form>
      </div>
      
      <footer className="footer">
        <p>© 2026 MOHAMMED NOUWAF. Built with React & Passion for Data.</p>
      </footer>
    </section>
  );
};

export default Contact;
