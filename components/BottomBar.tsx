
import React from 'react';
import { HomeIcon, VideoCameraIcon, GameControllerIcon, UserCircleIcon } from './Icons';

export const BottomBar: React.FC = () => {
    const navItems = [
        { icon: HomeIcon, label: 'Home' },
        { icon: VideoCameraIcon, label: 'Reels' },
        { icon: GameControllerIcon, label: 'Mini-Game' },
        { icon: UserCircleIcon, label: 'Account' },
    ];

  return (
    <div className="sticky bottom-3 mx-3 mt-3">
        <div className="h-14 bg-[#0b0820]/80 backdrop-blur-md rounded-xl flex items-center justify-around border border-[#191226]">
        {navItems.map((item, index) => (
            <button key={index} className="flex flex-col items-center justify-center text-[#bfb8ff] hover:text-white transition-colors">
                <item.icon className="w-6 h-6" />
                <span className="text-xs mt-0.5">{item.label}</span>
            </button>
        ))}
        </div>
    </div>
  );
};
