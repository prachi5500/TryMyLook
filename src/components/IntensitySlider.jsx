import React from 'react';
// import { Sliders } from 'lucide-react';

const IntensitySlider = ({ intensity, onIntensityChange, disabled }) => {
  return (
    <div className="intensity-section">
      <h2 className="section-title">
        {/* <Sliders size={24} /> */}
        Adjust Intensity
      </h2>
      
      <div className="intensity-control">
        <div className="intensity-labels">
          <span>Light</span>
          <span className="intensity-value">{intensity}%</span>
          <span>Bold</span>
        </div>
        
        <input
          type="range"
          min="0"
          max="100"
          value={intensity}
          onChange={(e) => onIntensityChange(Number(e.target.value))}
          className="intensity-slider"
          disabled={disabled}
        />
        
        <div className="intensity-indicator">
          <div
            className="intensity-fill"
            style={{ width: `${intensity}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default IntensitySlider;