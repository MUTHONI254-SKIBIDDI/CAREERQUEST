
import React from 'react';
import { Career } from '../types';
import DuoButton from './DuoButton';

interface CareerCardProps {
  career: Career;
  onSelect: (career: Career) => void;
}

const CareerCard: React.FC<CareerCardProps> = ({ career, onSelect }) => {
  return (
    <div 
      className="bg-white rounded-3xl border-2 border-gray-200 p-6 duo-shadow flex flex-col items-center text-center group hover:border-[#58cc02] transition-colors cursor-pointer"
      onClick={() => onSelect(career)}
    >
      <div 
        className="w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-4 transition-transform group-hover:scale-110"
        style={{ backgroundColor: `${career.color}15` }}
      >
        {career.icon}
      </div>
      <h3 className="text-2xl font-black text-gray-700 mb-2">{career.name}</h3>
      <p className="text-gray-500 text-sm mb-6 flex-grow">{career.description}</p>
      <DuoButton 
        color={career.color} 
        borderColor={career.borderColor} 
        size="full"
        onClick={(e) => {
          e.stopPropagation();
          onSelect(career);
        }}
      >
        START JOURNEY
      </DuoButton>
    </div>
  );
};

export default CareerCard;
