import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './MLPlayground.css';

const MLPlayground = () => {
  const [temperature, setTemperature] = useState(22);
  const [discount, setDiscount] = useState(10);
  const [isWeekend, setIsWeekend] = useState(false);
  const [prediction, setPrediction] = useState(0);
  const [confidence, setConfidence] = useState(0);

  // Mock ML Model weights
  const W_TEMP = -5.5; // higher temp = fewer food delivery orders usually, people go out
  const W_DISC = 12.0; // higher discount = way more orders
  const W_WEEKEND = 150.0; // weekends = base spike
  const BASELINE = 400;

  useEffect(() => {
    // Linear regression mock prediction
    let p = BASELINE + (temperature * W_TEMP) + (discount * W_DISC) + (isWeekend ? W_WEEKEND : 0);
    p = Math.max(0, Math.round(p)); 
    setPrediction(p);

    // Mock confidence score (usually higher with moderate data, less with extreme outliers)
    let conf = 92 - Math.abs(temperature - 20) * 0.5 - (discount > 30 ? 5 : 0);
    setConfidence(Math.max(50, Math.round(conf)));
  }, [temperature, discount, isWeekend]);

  // Dynamic feature importance charting
  const featureImportance = [
    { name: 'Temperature', impact: Math.abs(temperature * W_TEMP) },
    { name: 'Discount', impact: Math.abs(discount * W_DISC) },
    { name: 'Day Type', impact: isWeekend ? W_WEEKEND : 0 }
  ];

  return (
    <div className="ml-playground">
      <div className="playground-controls glass">
        <h3>Model Inputs & Parameters</h3>
        <p className="control-desc">Adjust real-time variables to see how the demand prediction algorithm reacts.</p>
        
        <div className="input-group">
          <label>Temperature (°C): <span>{temperature}°C</span></label>
          <input type="range" min="-10" max="40" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} />
        </div>

        <div className="input-group">
          <label>Discount Offered (%): <span>{discount}%</span></label>
          <input type="range" min="0" max="50" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
        </div>

        <div className="input-group checkbox-group">
          <label>
            <input type="checkbox" checked={isWeekend} onChange={(e) => setIsWeekend(e.target.checked)} />
            Is it the Weekend?
          </label>
        </div>
      </div>

      <div className="playground-results">
        <div className="prediction-card glass">
          <h4>Predicted Hourly Orders</h4>
          <div className="prediction-value">{prediction}</div>
          <div className="confidence-score" style={{ color: confidence > 80 ? '#99B898' : '#FF847C' }}>
            Confidence Score: {confidence}%
          </div>
        </div>

        <div className="importance-chart glass">
          <h4>Feature Importance</h4>
          <p>Why did the model predict this?</p>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={featureImportance} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#999" width={90} />
              <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#1a1a1a' }} />
              <Bar dataKey="impact" fill="var(--accent)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default MLPlayground;
