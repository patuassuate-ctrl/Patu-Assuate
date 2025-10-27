
import React from 'react';
import { APP_TITLE, APP_VERSION } from '../constants';
import { BellIcon, Bars3Icon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 h-16 px-3 flex items-center justify-between border-b border-[#14102a] bg-[#07061a]/80 backdrop-blur-md">
      <div className="flex items-center">
        <div className="w-10 h-10 rounded-lg bg-[#6c5ce7] flex items-center justify-center">
          <span className="text-white font-extrabold text-lg">PP</span>
        </div>
        <h1 className="text-white font-extrabold ml-2 text-xl">{APP_TITLE}</h1>
        <span className="text-[#bfb8ff] ml-2 text-sm">{APP_VERSION}</span>
      </div>
      <div className="flex items-center space-x-3">
        <button className="text-white p-2 rounded-full hover:bg-[#161428] transition-colors">
          <BellIcon className="w-6 h-6" />
        </button>
        <button className="text-white p-2 rounded-full hover:bg-[#161428] transition-colors">
          <Bars3Icon className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};
