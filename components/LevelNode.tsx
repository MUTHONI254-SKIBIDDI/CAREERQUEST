
import React from 'react';
import { CareerLevel } from '../types';

interface LevelNodeProps {
  level: CareerLevel;
  index: number;
  color: string;
  borderColor: string;
  onClick: () => void;
}

const LevelNode: React.FC<LevelNodeProps> = ({ level, index, color, borderColor, onClick }) => {
  // Zig-zag offset
  const offset = Math.sin(index * 0.8) * 40;
  
  const getDifficultyColor = () => {
    switch(level.difficulty) {
      case 'Intermediate': return '#ff9600';
      case 'Hard': return '#ff4b4b';
      case 'Legendary': return '#235390';
      default: return color;
    }
  };

  const getDifficultyBorder = () => {
    switch(level.difficulty) {
      case 'Intermediate': return '#cc7800';
      case 'Hard': return '#d33131';
      case 'Legendary': return '#1a3e6d';
      default: return borderColor;
    }
  };

  const activeColor = getDifficultyColor();
  const activeBorder = getDifficultyBorder();

  return (
    <div 
      className="relative flex flex-col items-center mb-12"
      style={{ transform: `translateX(${offset}px)` }}
    >
      {/* Stars */}
      <div className="flex gap-1 mb-2">
        {[1, 2, 3].map(s => (
          <span key={s} className={`text-xl ${level.stars >= s ? 'text-yellow-400' : 'text-gray-300'} drop-shadow-sm`}>
            ★
          </span>
        ))}
      </div>

      {/* Node */}
      <button
        disabled={level.isLocked}
        onClick={onClick}
        style={{ 
          backgroundColor: level.isLocked ? '#e5e7eb' : activeColor,
          borderBottom: `6px solid ${level.isLocked ? '#afafaf' : activeBorder}`
        }}
        className={`
          w-20 h-20 rounded-full flex items-center justify-center transition-all duration-150
          ${level.isLocked ? 'cursor-not-allowed' : 'hover:brightness-110 active:border-b-0 active:translate-y-[6px] shadow-lg'}
        `}
      >
        <div className="bg-white/20 w-14 h-14 rounded-full flex items-center justify-center">
          {level.type === 'exam' ? '🏆' : (level.type === 'challenge' ? '🔥' : '⭐')}
        </div>
      </button>

      {/* Tooltip-like difficulty label */}
      <div className="absolute -bottom-10 whitespace-nowrap bg-white px-3 py-1 rounded-xl border-2 border-gray-100 shadow-sm text-xs font-black text-gray-400 uppercase tracking-widest">
        {level.difficulty}
      </div>

      {/* Floating path lines (pseudo elements don't work well here, using simple divs) */}
      {index < 99 && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-2 h-16 bg-gray-200 -z-10 rounded-full" />
      )}
    </div>
  );
};

export default LevelNode;
