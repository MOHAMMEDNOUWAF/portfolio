import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './DataStory.css';

const storyData = [
  { year: '2019', demand: 1200, online: 300, info: "Pre-pandemic: Steady baseline demand, low online ordering." },
  { year: '2020', demand: 1800, online: 1200, info: "2020: Massive spike in total demand. Online delivery explodes." },
  { year: '2021', demand: 2100, online: 1600, info: "2021: Habit formation. Online ordering becomes the new normal." },
  { year: '2022', demand: 1950, online: 1400, info: "2022: Slight plateau as dine-in resumes, but digital remains high." },
  { year: '2023', demand: 2300, online: 1800, info: "2023: AI-driven personalized apps drive a second massive wave of demand." }
];

const DataStory = () => {
  const [activeStep, setActiveStep] = useState(0);
  const containerRef = useRef(null);
  const stepRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setActiveStep(index);
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    stepRefs.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  // Show data up to the active step to create an "unfolding" effect
  const visibleData = storyData.slice(0, activeStep + 1);

  return (
    <div className="data-story-container" ref={containerRef}>
      <div className="story-chart-sticky">
        <h3 className="story-title">How Food Demand & Digital Ordering Evolved</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={visibleData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FECEA8" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#FECEA8" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorOnline" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E84A5F" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#E84A5F" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="year" stroke="#999" />
            <YAxis stroke="#999" domain={[0, 2500]} />
            <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
            <Area type="monotone" dataKey="demand" name="Total Demand" stroke="#FECEA8" fillOpacity={1} fill="url(#colorDemand)" />
            <Area type="monotone" dataKey="online" name="Online Orders" stroke="#E84A5F" fillOpacity={1} fill="url(#colorOnline)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="story-text-overlay">
        {storyData.map((step, index) => (
          <div 
            key={index} 
            data-index={index}
            ref={(el) => (stepRefs.current[index] = el)}
            className={`story-step glass ${activeStep === index ? 'active' : ''}`}
          >
            <h2>{step.year}</h2>
            <p>{step.info}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataStory;
