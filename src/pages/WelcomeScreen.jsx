import React from 'react';
import { Sparkles, User } from 'lucide-react';

const WelcomeScreen = ({ onNavigate }) => {
  return (
    <div className="screen gradient-bg">
      <div className="floating-squares">
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
      </div>
      <div className="welcome-content">
        <Sparkles size={80} className="sparkle-icon" />
        <h1 className="app-title">TryMyLook</h1>
        <p className="app-subtitle">AI-Powered Makeup Preview</p>

        <div className="welcome-text">
          <h2>Transform Your Look</h2>
          <p>Try on stunning makeup looks with advanced AI technology. Perfect for makeup artists and beauty enthusiasts.</p>
        </div>

        <button className="btn-primary" onClick={() => onNavigate('signup')}>
          <User size={22} />
          Sign Up
        </button>

        <button className="btn-text" onClick={() => onNavigate('login')}>
          Already have an account? Login
        </button>
      </div>
    </div>
  );
};

export default WelcomeScreen;