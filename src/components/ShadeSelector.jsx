import React from 'react';
import { Pipette } from 'lucide-react';

const ShadeSelector = ({ shades, selectedShade, onSelectShade, disabled }) => {
  if (!shades || shades.length === 0) {
    return null;
  }

  return (
    <div className="shade-section">
      <h2 className="section-title">
        <Pipette size={24} />
        Select Shade
      </h2>
      
      <div className="shade-grid">
        {shades.map((shade) => (
          <button
            key={shade.id}
            className={`shade-card ${selectedShade === shade.id ? 'selected' : ''}`}
            onClick={() => onSelectShade(shade.id)}
            disabled={disabled}
            title={shade.name}
          >
            <div
              className="shade-color"
              style={{ backgroundColor: shade.hex }}
            />
            <span className="shade-name">{shade.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ShadeSelector;