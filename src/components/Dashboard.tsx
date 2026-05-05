import React, { useState, useEffect } from 'react';
import { bangkokMay2026, calculateAX, WeatherData } from '../data/weatherMock';
import HourglassBalance from './HourglassBalance';
import { Sun, Wind, Thermometer, Droplets, TreePine } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasGreenSpace, setHasGreenSpace] = useState(false);
  const [currentData, setCurrentData] = useState<WeatherData>(bangkokMay2026[0]);
  const [ax, setAx] = useState(0);

  useEffect(() => {
    const data = bangkokMay2026[currentIndex];
    setCurrentData(data);
    setAx(calculateAX(data.realFeel, data.pm25, hasGreenSpace));
  }, [currentIndex, hasGreenSpace]);

  const getModeClass = () => {
    if (ax < 50) return 'mode-open';
    if (ax < 75) return 'mode-filtered';
    return 'mode-shield';
  };

  const getModeLabel = () => {
    if (ax < 50) return 'OPEN MODE';
    if (ax < 75) return 'FILTERED MODE';
    return 'SHIELD MODE';
  };

  return (
    <div className={`dashboard ${getModeClass()}`}>
      <header>
        <h1>Bangkok Weather AX</h1>
        <p className="subtitle">Bird Oracle Interactive Infographic - May 2026</p>
      </header>

      <div className="main-display">
        <div className="ax-value">
          <span className="label">Adaptation Index</span>
          <span className="value">{ax}</span>
          <span className="mode-tag">{getModeLabel()}</span>
        </div>
        
        <HourglassBalance ax={ax} time={currentData.time} />
      </div>

      <div className="controls">
        <div className="time-slider">
          <label>Time of Day: {currentData.time}</label>
          <input 
            type="range" 
            min="0" 
            max={bangkokMay2026.length - 1} 
            value={currentIndex} 
            onChange={(e) => setCurrentIndex(parseInt(e.target.value))} 
          />
        </div>

        <button 
          className={`green-space-btn ${hasGreenSpace ? 'active' : ''}`}
          onClick={() => setHasGreenSpace(!hasGreenSpace)}
        >
          <TreePine size={20} />
          {hasGreenSpace ? 'Cooling Island Active' : 'Enable Green Space'}
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <Thermometer className="icon" />
          <span className="label">RealFeel</span>
          <span className="value">{currentData.realFeel}°C</span>
        </div>
        <div className="stat-card">
          <Wind className="icon" />
          <span className="label">PM2.5</span>
          <span className="value">{currentData.pm25} µg/m³</span>
        </div>
        <div className="stat-card">
          <Droplets className="icon" />
          <span className="label">Humidity</span>
          <span className="value">{currentData.humidity}%</span>
        </div>
        <div className="stat-card">
          <Sun className="icon" />
          <span className="label">Condition</span>
          <span className="value">{currentData.description}</span>
        </div>
      </div>

      <footer className="footer-note">
        <p>"กางปีกแห่งปัญญา เปลี่ยนข้อมูลเป็นภาพที่ชัดเจน" -- Bird Oracle (AI)</p>
      </footer>
    </div>
  );
};

export default Dashboard;
