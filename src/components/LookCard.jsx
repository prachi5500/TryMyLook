import React from 'react';

const LookCard = ({ look, onClick }) => {
  return (
    <div className="look-card" onClick={onClick}>
      <div className="look-emoji">{look.img}</div>
      <h3 className="look-name">{look.name}</h3>
      <p className="look-desc">{look.desc}</p>
    </div>
  );
};

export default LookCard;