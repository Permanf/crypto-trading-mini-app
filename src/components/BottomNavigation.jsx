import React, { useState } from 'react';
import home from '../assets/bottom-icons/home.png';
import positions from '../assets/bottom-icons/positions.png';
import rewards from '../assets/bottom-icons/egg.png';
import profile from '../assets/bottom-icons/profile.png';

const navigationItems = [
  { id: 'trade', label: 'Trade', icon: 'trade' },
  { id: 'positions', label: 'Positions', icon: 'positions' },
  { id: 'rewards', label: 'Rewards', icon: 'rewards', badge: '345,29k' },
  { id: 'profile', label: 'Profile', icon: 'profile' },
];

const BottomNavigation = () => {
  const [active, setActive] = useState('trade');

  const renderIcon = (icon, isActive) => {
    switch (icon) {
      case 'trade':
        return (
          <img src={home} alt="home" className="w-8 h-8" />
        );
      case 'positions':
        return (
          <img src={positions} alt="positions" className="w-7 h-7" />
        );
      case 'rewards':
        return (
          <img src={rewards} alt="rewards" className="w-6 h-6" />
        );
      case 'profile':
        return (
          <img src={profile} alt="profile" className="w-7 h-7" />
        );
      default:
        return null;
    }
  };

  const iconWrapper = (itemId, isActive) => {
    return isActive
      ? 'w-11 h-11 rounded-full text-white'
      : 'w-11 h-11 rounded-full text-gray-500';
  };

  return (
    <div className="w-full bg-[#111111] backdrop-blur-sm">
      <div className="max-w-md mx-auto flex items-center justify-between px-6 py-4">
        {navigationItems.map((item) => {
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className="flex flex-col items-center gap-2 relative text-white"
            >
              {item.badge && (
                <span className="absolute -top-3 -right-5 px-2 py-0.5 rounded-full bg-gradient-to-b from-[#7D6427] to-[#4F3A18] text-[11px] font-semibold text-[#FCE5A2]">
                  {item.badge}
                </span>
              )}
              <div className={`${iconWrapper(item.id, isActive)} flex items-center justify-center transition-all duration-300`}>
                {renderIcon(item.icon, isActive)}
              </div>
              <span
                className={`text-xs tracking-wide ${
                  isActive ? 'text-white font-semibold' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;

