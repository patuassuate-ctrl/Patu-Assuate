
import React, { useState } from 'react';
import { BulbIcon, RocketIcon } from './Icons';

interface ComposerProps {
  onCreate: (text: string, imageUri?: string) => void;
}

export const Composer: React.FC<ComposerProps> = ({ onCreate }) => {
  const [text, setText] = useState('');
  const [modeData, setModeData] = useState(false);
  const suggestions = [
    'Share something inspiring today ✨',
    'What was the best moment of your day?',
    'Say something funny to break the boredom 😂'
  ];

  const handlePickSuggestion = () => {
    const s = suggestions[Math.floor(Math.random() * suggestions.length)];
    setText(s);
  };

  const handleSubmit = () => {
      onCreate(text);
      setText('');
  }

  return (
    <div className="bg-[#0b0820] p-3 rounded-xl border border-[#151226]">
      <div className="flex items-center">
        <img src="https://picsum.photos/80/80?9" alt="Your avatar" className="w-11 h-11 rounded-full mr-2.5" />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What are you thinking about?"
          className="flex-1 bg-transparent text-white placeholder-[#bfb8ff] focus:outline-none"
        />
        <button onClick={() => setModeData(!modeData)} className="ml-2 text-sm whitespace-nowrap">
          <span className={modeData ? 'text-[#ffd1a9]' : 'text-[#bfb8ff]'}>{modeData ? 'Data Mode' : 'Normal Mode'}</span>
        </button>
      </div>

      <div className="flex justify-between items-center mt-2.5 pt-2.5 border-t border-[#151226]">
        <button onClick={handlePickSuggestion} className="flex items-center p-2 rounded-lg hover:bg-[#161428] transition-colors">
          <BulbIcon className="w-5 h-5 text-white" />
          <span className="text-white ml-1.5 text-sm">Suggestion</span>
        </button>
        <button onClick={handleSubmit} className="flex items-center py-2 px-4 rounded-lg bg-[#7b63ff] hover:bg-[#6c5ce7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled={!text.trim()}>
          <RocketIcon className="w-5 h-5 text-white" />
          <span className="text-white ml-1.5 font-semibold text-sm">Publish</span>
        </button>
      </div>
    </div>
  );
};
