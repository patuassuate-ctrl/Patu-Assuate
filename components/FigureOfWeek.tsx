
import React from 'react';

export const FigureOfWeek: React.FC = () => (
  <div className="p-3">
    <h2 className="text-white font-extrabold mb-2 text-lg">Figure of the Week</h2>
    <div className="flex p-3 rounded-xl bg-[#0b0820] border border-[#191226]">
      <img src="https://picsum.photos/200/200?100" alt="Figure of the week" className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover" />
      <div className="flex-1 ml-3">
        <h3 className="text-white font-extrabold">Pat♾️</h3>
        <p className="text-[#bfb8ff] text-sm">Featured Creator • 25k followers</p>
        <div className="flex items-center mt-2 space-x-2">
          <button className="bg-[#6c5ce7] hover:bg-opacity-80 transition-colors py-1.5 px-3.5 rounded-lg text-white font-semibold text-sm">Follow</button>
          <button className="text-[#a986ff] hover:text-white transition-colors font-semibold text-sm">View profile</button>
        </div>
      </div>
    </div>
  </div>
);
