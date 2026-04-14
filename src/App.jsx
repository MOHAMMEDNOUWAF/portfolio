import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import DataScience from './components/DataScience';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Preloader from './components/Preloader';
import Footer from './components/Footer';

function App() {
  return (
      <Preloader>
        <div className="App">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <DataScience />
            <Resume />
            <Contact />
          </main>
          <Footer />
        </div>
      </Preloader>
  );
}

export default App;
