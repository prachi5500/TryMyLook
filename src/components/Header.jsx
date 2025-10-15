import React from 'react';
import { ChevronLeft } from 'lucide-react';

const Header = ({ title, onBack }) => {
  return (
    <div className="header-bar">
      {onBack && (
        <button className="icon-btn" onClick={onBack}>
          <ChevronLeft size={24} />
        </button>
      )}
      <h2>{title}</h2>
      <div style={{ width: 44 }} />
    </div>
  );
};

export default Header;