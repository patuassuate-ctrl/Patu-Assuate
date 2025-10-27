
import React from 'react';
import { Story } from '../types';

interface StoryViewerModalProps {
  story: Story | null;
  onClose: () => void;
}

export const StoryViewerModal: React.FC<StoryViewerModalProps> = ({ story, onClose }) => {
  if (!story) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="flex justify-between items-center p-3">
        <button onClick={onClose} className="text-white text-lg font-semibold">Close</button>
        <span className="text-white font-bold">{story.user}</span>
        <div className="w-12"></div>
      </div>
      <div className="flex-1 flex justify-center items-center">
        <img src={story.image} alt={`Story by ${story.user}`} className="max-w-full max-h-full object-contain" />
      </div>
    </div>
  );
};
