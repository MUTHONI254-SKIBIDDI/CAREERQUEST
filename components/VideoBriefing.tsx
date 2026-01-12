
import React, { useState, useEffect } from 'react';
import { BriefingContent } from '../types';
import DuoButton from './DuoButton';

interface VideoBriefingProps {
  content: BriefingContent;
  onComplete: () => void;
  careerColor: string;
  initialScene?: number;
  onSceneChange?: (scene: number) => void;
}

const VideoBriefing: React.FC<VideoBriefingProps> = ({ 
  content, 
  onComplete, 
  careerColor, 
  initialScene = 0,
  onSceneChange 
}) => {
  const [currentScene, setCurrentScene] = useState(initialScene);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 1 is normal, 0.5 is slow

  // Notify parent of scene changes for progress saving
  useEffect(() => {
    onSceneChange?.(currentScene);
  }, [currentScene, onSceneChange]);

  useEffect(() => {
    if (!isPlaying) return;
    
    const baseTime = 4000;
    const duration = baseTime / playbackSpeed;

    const timer = setTimeout(() => {
      if (currentScene < content.script.length - 1) {
        setCurrentScene(s => s + 1);
      } else {
        setIsPlaying(false);
      }
    }, duration);
    
    return () => clearTimeout(timer);
  }, [currentScene, isPlaying, content.script.length, playbackSpeed]);

  const handleReplay = () => {
    setCurrentScene(0);
    setIsPlaying(true);
  };

  const handleNext = () => {
    if (currentScene < content.script.length - 1) {
      setCurrentScene(s => s + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const handleBack = () => {
    if (currentScene > 0) {
      setCurrentScene(s => s - 1);
      setIsPlaying(false); // Pause when manually navigating back
    }
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="max-w-4xl mx-auto pt-24 pb-12 px-4">
      <div className="bg-gray-900 rounded-[2.5rem] p-4 duo-shadow border-4 border-gray-800 relative overflow-hidden aspect-video shadow-2xl">
        {/* The "2D Video" Screen */}
        <div className="absolute inset-4 bg-gradient-to-br from-blue-900 to-indigo-950 rounded-[1.5rem] flex items-center justify-center text-center p-8 overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-blue-500 rounded-full blur-3xl animate-pulse delay-700" />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 border-2 border-white/10 rounded-full animate-spin duration-[20s]" />
          </div>

          <div className="relative z-10 transition-all duration-500 transform translate-y-0 opacity-100">
            <div className="text-5xl mb-6">🖥️</div>
            <h2 className="text-3xl font-black text-white mb-4 uppercase tracking-tight drop-shadow-lg">
              {content.videoTitle}
            </h2>
            <div className="min-h-[100px] flex items-center justify-center max-w-lg mx-auto">
              <p className="text-2xl text-blue-100 font-bold italic animate-in fade-in slide-in-from-bottom-4 duration-500" key={currentScene}>
                "{content.script[currentScene]}"
              </p>
            </div>
          </div>

          {/* Video Timeline Bar */}
          <div className="absolute bottom-16 left-10 right-10 h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-400 transition-all duration-500"
              style={{ width: `${((currentScene + 1) / content.script.length) * 100}%` }}
            />
          </div>

          {/* Video Controls HUD */}
          <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-6 text-white px-8">
            <button 
              onClick={handleBack}
              disabled={currentScene === 0}
              className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-30"
              title="Rewind"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"/></svg>
            </button>
            
            <button 
              onClick={togglePlay}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all scale-110 active:scale-95 border-2 border-white/20"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              )}
            </button>

            <button 
              onClick={handleNext}
              disabled={currentScene === content.script.length - 1}
              className="p-2 hover:bg-white/10 rounded-full transition-colors disabled:opacity-30"
              title="Forward"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z"/></svg>
            </button>

            <div className="absolute right-10 flex items-center gap-2">
              <span className="text-[10px] font-black opacity-50 uppercase">Speed</span>
              <button 
                onClick={() => setPlaybackSpeed(playbackSpeed === 1 ? 0.5 : 1)}
                className="px-3 py-1 bg-white/10 rounded-lg text-xs font-black border border-white/20"
              >
                {playbackSpeed}x
              </button>
            </div>
          </div>
        </div>

        {/* HUD Elements */}
        <div className="absolute top-8 left-8 flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
          <span className="text-white text-[10px] font-black uppercase tracking-widest">Interactive Virtual Lesson</span>
        </div>
        <div className="absolute top-8 right-8 text-white/40 text-[10px] font-mono">
          SCENE {currentScene + 1} / {content.script.length}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-8 border-2 border-gray-200 duo-shadow">
          <h3 className="text-lg font-black text-gray-700 mb-4 uppercase flex items-center gap-2">
            <span>📚</span> Field Kit & Skills
          </h3>
          <div className="space-y-4">
            {content.equipmentFocus.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-3 rounded-2xl hover:bg-gray-50 transition-colors">
                <span className="text-3xl">{item.emoji}</span>
                <div>
                  <div className="font-black text-gray-800">{item.name}</div>
                  <div className="text-sm text-gray-500 font-bold leading-tight">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4">
           {currentScene === content.script.length - 1 && !isPlaying ? (
             <div className="bg-[#d7ffb8] border-2 border-[#58cc02] rounded-3xl p-6 text-center animate-in zoom-in-95">
                <h4 className="font-black text-[#58cc02] mb-1">Lesson Complete!</h4>
                <p className="text-[#58cc02] text-sm font-bold opacity-80 mb-4">You've mastered the skill. Ready for the test?</p>
                <div className="flex flex-col gap-3">
                  <DuoButton size="full" onClick={onComplete}>
                     START QUIZ 📝
                  </DuoButton>
                  <DuoButton size="full" variant="outline" onClick={handleReplay}>
                     WATCH AGAIN 🔄
                  </DuoButton>
                </div>
             </div>
           ) : (
             <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 text-center duo-shadow">
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs mb-4">Learning Mode</p>
                <p className="text-gray-600 font-bold mb-4">Use the video controls to go as fast or as slow as you want! You can rewind to hear a part again.</p>
                <div className="flex justify-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-orange-500'}`} />
                  <span className="text-[10px] font-black text-gray-400 uppercase">{isPlaying ? 'Playing...' : 'Paused'}</span>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default VideoBriefing;
