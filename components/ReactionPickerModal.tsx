
import React from 'react';
import { ReactionKey } from '../types';
import { REACTIONS } from '../constants';

interface ReactionPickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (key: ReactionKey) => void;
}

export const ReactionPickerModal: React.FC<ReactionPickerModalProps> = ({ visible, onClose, onSelect }) => {
  if (!visible) return null;

  return (
    <div 
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-5"
        onClick={onClose}
    >
      <div 
        className="bg-[#0d0b21] p-3 rounded-xl border border-[#211b3b] w-full max-w-lg animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-white font-bold mb-2 px-1">React</h3>
        <div className="flex overflow-x-auto pb-2 -mx-1 px-1">
          {REACTIONS.map(r => (
            <button 
              key={r.key} 
              className="flex-shrink-0 w-16 h-16 rounded-xl bg-[#14102a] mx-1 flex flex-col items-center justify-center hover:bg-[#6c5ce7] hover:scale-110 transition-all duration-200 group"
              onClick={() => { onSelect(r.key); onClose(); }}
            >
              <span className="text-3xl transition-transform group-hover:rotate-12">{r.emoji}</span>
              {r.label && <span className="text-[#bfb8ff] text-[10px] hidden group-hover:block">{r.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
