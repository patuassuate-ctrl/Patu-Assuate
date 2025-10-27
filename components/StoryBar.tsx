
import React from 'react';
import { Story } from '../types';

interface StoryBarProps {
  stories: Story[];
  onOpen: (story: Story) => void;
}

export const StoryBar: React.FC<StoryBarProps> = ({ stories, onOpen }) => {
  return (
    <div className="py-2.5">
      <div className="flex space-x-2.5 px-3 overflow-x-auto pb-2">
        <button className="flex-shrink-0 w-20 h-[110px] bg-[#0d0820] rounded-xl flex flex-col items-center justify-center border border-[#151226] hover:border-[#6c5ce7] transition-colors">
          <span className="text-2xl text-[#a986ff] font-bold">+</span>
          <span className="text-[#bfb8ff] text-xs">Create story</span>
        </button>
        {stories.map(s => (
          <button key={s.id} className="flex-shrink-0 w-20 h-[110px] rounded-xl overflow-hidden border-2 border-[#2c2447] relative group" onClick={() => onOpen(s)}>
            <img src={s.image} alt={s.user} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-1.5 left-1.5 right-1.5">
              <span className="text-white text-xs font-semibold break-words">{s.user}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
