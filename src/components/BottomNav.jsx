import React from 'react';
import { Sparkles, Heart, Clock, UserCircle } from 'lucide-react';

const BottomNav = ({ active, onNavigate }) => {
  const navItems = [
    { id: 'home', icon: Sparkles, label: 'Home' },
    { id: 'saved', icon: Heart, label: 'Liked' },
    { id: 'recent', icon: Clock, label: 'Recent' },
    { id: 'profile', icon: UserCircle, label: 'Profile' }
  ];

  return (
    <div className="bottom-nav">
      {navItems.map(item => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            className={`nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <Icon size={24} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default BottomNav;