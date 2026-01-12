
import React from 'react';
import { UserStats } from '../types';

interface TopNavProps {
  stats: UserStats;
  onBack?: () => void;
  showBack?: boolean;
  onOpenSkills?: () => void;
  showSkillsBtn?: boolean;
  onOpenQuests?: () => void;
}

const TopNav: React.FC<TopNavProps> = ({ 
  stats, 
  onBack, 
  showBack, 
  onOpenSkills, 
  showSkillsBtn, 
  onOpenQuests 
}) => {
  const unclaimedCount = stats.dailyQuests.filter(q => q.current >= q.goal && !q.isClaimed).length;

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b-2 border-gray-200 z-50 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showBack && (
            <button onClick={onBack} className="text-gray-400 hover:text-gray-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <span className="text-2xl font-black text-[#58cc02] hidden sm:block">CAREERQUEST</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={onOpenQuests}
            className="flex items-center gap-2 px-3 py-1 bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 rounded-xl transition-colors group relative"
          >
            <span className="text-lg group-hover:scale-110 transition-transform">📋</span>
            <span className="font-black text-blue-500 text-xs hidden xs:block">QUESTS</span>
            {unclaimedCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {unclaimedCount}
              </span>
            )}
          </button>

          {showSkillsBtn && (
            <button 
              onClick={onOpenSkills}
              className="flex items-center gap-2 px-3 py-1 bg-purple-50 hover:bg-purple-100 border-2 border-purple-200 rounded-xl transition-colors group"
            >
              <span className="text-lg group-hover:scale-125 transition-transform">🎓</span>
              <span className="font-black text-purple-500 text-xs hidden xs:block">SKILLS</span>
            </button>
          )}
          <div className="flex items-center gap-2">
            <span className="text-xl">🔥</span>
            <span className="font-black text-orange-500">{stats.streak}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">💎</span>
            <span className="font-black text-blue-400">{stats.gems}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xl">❤️</span>
            <span className="font-black text-red-500">{stats.hearts}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
