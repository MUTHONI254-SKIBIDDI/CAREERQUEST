
import React from 'react';
import { DailyQuest } from '../types';
import DuoButton from './DuoButton';

interface DailyQuestsProps {
  quests: DailyQuest[];
  onClaim: (questId: string) => void;
  onClose: () => void;
}

const DailyQuests: React.FC<DailyQuestsProps> = ({ quests, onClaim, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 z-[250] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tight">Daily Quests</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
          {quests.map((quest) => {
            const isComplete = quest.current >= quest.goal;
            const progress = Math.min(100, (quest.current / quest.goal) * 100);

            return (
              <div 
                key={quest.id} 
                className={`p-5 rounded-3xl border-2 transition-all ${
                  quest.isClaimed ? 'bg-gray-50 border-gray-100 opacity-60' : 'bg-white border-gray-100 duo-shadow'
                }`}
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-black text-gray-700 leading-tight">{quest.description}</h3>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">
                      Reward: <span className="text-blue-400">💎 {quest.rewardGems}</span> <span className="text-[#58cc02]">⭐ {quest.rewardXp} XP</span>
                    </div>
                  </div>
                  {isComplete && !quest.isClaimed && (
                    <div className="bg-green-100 text-green-600 px-2 py-1 rounded-lg text-[10px] font-black animate-bounce uppercase">
                      Ready!
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-grow h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 rounded-full ${isComplete ? 'bg-[#58cc02]' : 'bg-[#1cb0f6]'}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-black text-gray-400 min-w-[40px] text-right">
                    {quest.current}/{quest.goal}
                  </span>
                </div>

                {isComplete && !quest.isClaimed && (
                  <div className="mt-4">
                    <DuoButton 
                      size="sm" 
                      className="w-full"
                      onClick={() => onClaim(quest.id)}
                    >
                      CLAIM REWARDS 🎁
                    </DuoButton>
                  </div>
                )}
                {quest.isClaimed && (
                  <div className="mt-2 text-center text-xs font-black text-green-500 uppercase tracking-widest">
                    Claimed! See you tomorrow ☀️
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <DuoButton variant="outline" size="full" onClick={onClose}>
            BACK TO ADVENTURE
          </DuoButton>
        </div>
      </div>
    </div>
  );
};

export default DailyQuests;
