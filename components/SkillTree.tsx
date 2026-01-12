
import React from 'react';
import { Skill, UserStats } from '../types';
import DuoButton from './DuoButton';

interface SkillTreeProps {
  careerName: string;
  skills: Skill[];
  stats: UserStats;
  onUpgrade: (skillId: string) => void;
  color: string;
  borderColor: string;
}

const SkillTree: React.FC<SkillTreeProps> = ({ careerName, skills, stats, onUpgrade, color, borderColor }) => {
  return (
    <div className="flex flex-col items-center pt-24 pb-12 px-4 bg-[#f7f7f7] min-h-screen">
      <div className="w-full max-w-xl text-center mb-10">
        <h2 className="text-4xl font-black text-gray-800 mb-2 uppercase tracking-tight">{careerName} Skill Tree</h2>
        <p className="text-gray-500 font-bold">Invest your 💎 gems to master new professional tools!</p>
      </div>

      <div className="w-full max-w-lg space-y-12 relative pb-20">
        {skills.map((skill, index) => {
          const isLocked = skill.prerequisiteId ? !skills.find(s => s.id === skill.prerequisiteId)?.unlocked : false;
          const canAfford = stats.gems >= skill.costPerRank;
          const isMaxed = skill.rank >= skill.maxRank;

          return (
            <div key={skill.id} className="relative flex flex-col items-center">
              {/* Connector line */}
              {index < skills.length - 1 && (
                <div className="absolute top-full h-12 w-2 bg-gray-200 -z-10" />
              )}

              <div className={`
                w-full bg-white rounded-[2rem] border-2 p-6 duo-shadow transition-all
                ${isLocked ? 'opacity-50 grayscale' : 'border-gray-200'}
              `}>
                <div className="flex items-center gap-6">
                  <div 
                    className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl duo-shadow border-2"
                    style={{ 
                      backgroundColor: skill.unlocked ? color : '#f3f4f6',
                      borderColor: skill.unlocked ? borderColor : '#e5e7eb',
                      color: skill.unlocked ? 'white' : '#9ca3af'
                    }}
                  >
                    {skill.icon}
                  </div>
                  
                  <div className="flex-grow text-left">
                    <h3 className="text-xl font-black text-gray-700 uppercase tracking-tight">{skill.name}</h3>
                    <p className="text-sm text-gray-500 font-bold leading-tight">{skill.description}</p>
                    <div className="mt-2 flex gap-1">
                      {Array.from({ length: skill.maxRank }).map((_, i) => (
                        <div 
                          key={i} 
                          className={`h-2 flex-grow rounded-full ${i < skill.rank ? 'bg-[#ffc800]' : 'bg-gray-100'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <DuoButton 
                      size="sm"
                      disabled={isLocked || isMaxed || !canAfford}
                      color={isMaxed ? '#9ca3af' : color}
                      borderColor={isMaxed ? '#6b7280' : borderColor}
                      onClick={() => onUpgrade(skill.id)}
                    >
                      {isMaxed ? 'MAXED' : (
                        <span className="flex items-center gap-1 font-black">
                          <span className="text-xs">💎</span> {skill.costPerRank}
                        </span>
                      )}
                    </DuoButton>
                  </div>
                </div>
                
                {isLocked && (
                  <div className="mt-3 text-[10px] font-black text-red-400 uppercase tracking-widest text-center">
                    Locked: Upgrade {skills.find(s => s.id === skill.prerequisiteId)?.name} first!
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillTree;
