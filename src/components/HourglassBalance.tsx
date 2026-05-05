import React from 'react';

interface HourglassBalanceProps {
  ax: number;
  time: string;
}

const HourglassBalance: React.FC<HourglassBalanceProps> = ({ ax, time }) => {
  // Calculate sizes based on AX
  // Higher AX -> Triangle (Heat) grows, Circle (Airflow) shrinks
  const airflowSize = Math.max(40, 160 - ax);
  const heatSize = Math.min(160, 40 + ax);
  
  // Calculate shadow position based on time (06:00 to 22:00)
  const hour = parseInt(time.split(':')[0]);
  const shadowX = (hour - 14) * 15; // Shift shadow based on sun position (14:00 is center)

  return (
    <div className="hourglass-container">
      <div 
        className="airflow-circle" 
        style={{ 
          width: `${airflowSize}px`, 
          height: `${airflowSize}px`,
          opacity: ax < 75 ? 0.8 : 0.3
        }} 
      />
      <div 
        className="heat-triangle" 
        style={{ 
          transform: `scale(${heatSize / 100})`,
          borderBottomColor: ax > 75 ? 'var(--amber-orange)' : 'rgba(255, 191, 0, 0.4)'
        }} 
      />
      <div 
        className="feather-shadow" 
        style={{ 
          transform: `translateX(${shadowX}px)` 
        }} 
      />
    </div>
  );
};

export default HourglassBalance;
