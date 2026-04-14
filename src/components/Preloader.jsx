import React, { useState, useEffect } from 'react';
import './Preloader.css';
import Logo from './Logo';

const Preloader = ({ children }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Keep the preloader visible for 2 seconds to showcase the branding Logo
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading && (
        <div className="preloader">
          <Logo size="4rem" className="preloader-logo" />
        </div>
      )}
      <div className={`app-content ${!loading ? 'fade-in' : 'hidden'}`}>
        {children}
      </div>
    </>
  );
};

export default Preloader;
