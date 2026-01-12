
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { AppState, Career, UserStats, LessonQuestion, MedicineCase, BriefingContent, UserProfile, Skill, CareerProgress, LevelStatus } from './types';
import { CAREERS, INITIAL_USER_STATS, CAREER_SKILLS, DAILY_QUESTS } from './constants';
import TopNav from './components/TopNav';
import CareerCard from './components/CareerCard';
import DuoButton from './components/DuoButton';
import LevelNode from './components/LevelNode';
import VirtualHospital from './components/VirtualHospital';
import VideoBriefing from './components/VideoBriefing';
import SkillTree from './components/SkillTree';
import DailyQuests from './components/DailyQuests';
import LandingPage from './components/LandingPage';
import { generateLessonContent, generateMedicineCase, getAIHint, generateBriefing } from './services/geminiService';

const STORAGE_KEY = 'careerquest_user_data_v2';

// Interactive Background Component
const InteractiveBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 50,
        y: (e.clientY / window.innerHeight - 0.5) * 50
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const icons = useMemo(() => [
    '🏥', '💻', '🚀', '🏗️', '👨‍🍳', '⚖️', '👨‍🚒', '🎨', '✈️', '🧪', '🕹️', '🐾', '👗', '⚙️', '🔍', '🌍', '🎤', '📖', '🧬', '🛡️'
  ], []);

  const backgroundElements = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      icon: icons[i % icons.length],
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      scale: 0.6 + Math.random() * 0.8,
      delay: `${Math.random() * 8}s`,
      parallaxFactor: 0.3 + Math.random() * 2.0
    }));
  }, [icons]);

  const shapes = useMemo(() => [
    { color: '#ff4b4b', size: '500px', top: '5%', left: '-10%', p: 0.2 },
    { color: '#58cc02', size: '600px', top: '50%', left: '75%', p: 0.4 },
    { color: '#1cb0f6', size: '400px', top: '75%', left: '5%', p: 0.15 },
    { color: '#ffc800', size: '550px', top: '-15%', left: '60%', p: 0.3 }
  ], []);

  return (
    <div id="bg-canvas-container">
      {shapes.map((shape, i) => (
        <div 
          key={i}
          className="bg-shape"
          style={{
            backgroundColor: shape.color,
            width: shape.size,
            height: shape.size,
            top: shape.top,
            left: shape.left,
            transform: `translate(${mousePos.x * shape.p}px, ${mousePos.y * shape.p}px)`
          }}
        />
      ))}
      {backgroundElements.map((el) => (
        <div 
          key={el.id}
          className="bg-icon"
          style={{
            top: el.top,
            left: el.left,
            animationDelay: el.delay,
            transform: `translate(${mousePos.x * el.parallaxFactor}px, ${mousePos.y * el.parallaxFactor}px) scale(${el.scale})`
          }}
        >
          {el.icon}
        </div>
      ))}
    </div>
  );
};

const App: React.FC = () => {
  const loadSavedData = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved data", e);
      }
    }
    return null;
  };

  const savedData = loadSavedData();

  const [appState, setAppState] = useState<AppState>(
    savedData?.userProfile ? AppState.DASHBOARD : AppState.LANDING
  );
  
  const [userProfile, setUserProfile] = useState<UserProfile | null>(savedData?.userProfile || null);
  const [stats, setStats] = useState<UserStats>(savedData?.stats || INITIAL_USER_STATS);
  const [showQuestsModal, setShowQuestsModal] = useState(false);
  const [careerProgress, setCareerProgress] = useState<CareerProgress>(savedData?.careerProgress || {});

  const [unlockedSkills, setUnlockedSkills] = useState<Record<string, Skill[]>>(() => {
    if (savedData?.unlockedSkills) return savedData.unlockedSkills;
    const defaults: Record<string, Skill[]> = {};
    Object.keys(CAREER_SKILLS).forEach(careerId => {
      defaults[careerId] = CAREER_SKILLS[careerId].map(s => ({ ...s }));
    });
    return defaults;
  });

  const [videoProgress, setVideoProgress] = useState<Record<string, number>>(savedData?.videoProgress || {});

  // Save progress to local storage on every relevant state change
  useEffect(() => {
    if (userProfile) {
      const dataToSave = { 
        userProfile, 
        stats, 
        unlockedSkills, 
        videoProgress,
        careerProgress 
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    }
  }, [userProfile, stats, unlockedSkills, videoProgress, careerProgress]);

  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);
  
  // Compute the full career object by merging static data with progress
  const selectedCareer = useMemo(() => {
    if (!selectedCareerId) return null;
    const baseCareer = CAREERS.find(c => c.id === selectedCareerId);
    if (!baseCareer) return null;

    const progress = careerProgress[selectedCareerId] || {};
    const levels = baseCareer.levels.map(level => {
      const saved = progress[level.id];
      if (saved) {
        return { ...level, ...saved };
      }
      return level;
    });

    return { ...baseCareer, levels };
  }, [selectedCareerId, careerProgress]);

  // Derived careers list for dashboard (shows stars/locks)
  const enrichedCareers = useMemo(() => {
    return CAREERS.map(c => {
      const progress = careerProgress[c.id] || {};
      const levels = c.levels.map(l => ({ ...l, ...(progress[l.id] || {}) }));
      return { ...c, levels };
    });
  }, [careerProgress]);

  const [questions, setQuestions] = useState<LessonQuestion[]>([]);
  const [currentMedicineCase, setCurrentMedicineCase] = useState<MedicineCase | null>(null);
  const [briefing, setBriefing] = useState<BriefingContent | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  
  const [aiHint, setAiHint] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [onboardingName, setOnboardingName] = useState('');

  const updateQuestProgress = useCallback((type: 'lesson' | 'xp' | 'stars' | 'briefing', amount: number = 1) => {
    setStats(prev => ({
      ...prev,
      dailyQuests: prev.dailyQuests.map(q => {
        if (q.type === type && !q.isClaimed) {
          return { ...q, current: Math.min(q.goal, q.current + amount) };
        }
        return q;
      })
    }));
  }, []);

  // Sync effect for date-based resets
  useEffect(() => {
    if (userProfile) {
      const now = new Date();
      const today = now.toDateString();
      
      setStats(prev => {
        const lastRefresh = prev.lastQuestRefresh ? new Date(prev.lastQuestRefresh).toDateString() : null;
        
        if (lastRefresh !== today) {
          const updates: Partial<UserStats> = {
            dailyQuests: DAILY_QUESTS,
            lastQuestRefresh: now.toISOString()
          };

          if (prev.lastLessonDate) {
            const lastLesson = new Date(prev.lastLessonDate).toDateString();
            const yesterday = new Date(Date.now() - 86400000).toDateString();
            if (lastLesson !== today && lastLesson !== yesterday) {
              updates.streak = 0;
            }
          }

          return { ...prev, ...updates };
        }
        return prev;
      });
    }
  }, [userProfile]);

  const handleOnboarding = () => {
    if (!onboardingName) return;
    const profile: UserProfile = {
      name: onboardingName,
      age: 12,
      birthday: new Date().toISOString(),
      lastAgeUpdateYear: new Date().getFullYear()
    };
    setUserProfile(profile);
    setAppState(AppState.DASHBOARD);
  };

  const startLesson = async (career: Career, levelIndex: number = 0) => {
    if (!userProfile) return;
    if (stats.hearts <= 0) {
      alert("You need more hearts to start a lesson! Try again later.");
      return;
    }
    setIsLoading(true);
    setSelectedCareerId(career.id);
    setCurrentLevelIndex(levelIndex);
    const levelTitle = career.levels[levelIndex].title;
    setMistakeCount(0);
    setAiHint(null);
    setIsAnswerChecked(false);
    setIsCorrect(null);

    try {
      const briefingContent = await generateBriefing(career.name, levelTitle, userProfile.age);
      setBriefing(briefingContent);

      if (career.id === 'med') {
        const medCase = await generateMedicineCase(levelTitle, userProfile.age);
        setCurrentMedicineCase(medCase);
      } else {
        const content = await generateLessonContent(career.name, levelTitle, userProfile.age);
        setQuestions(content);
        setCurrentQuestionIndex(0);
      }
      
      setAppState(AppState.BRIEFING);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const askAIExpert = async () => {
    if (!selectedCareer || !userProfile) return;
    setIsAiLoading(true);
    let hint = "";
    if (selectedCareer.id === 'med' && currentMedicineCase) {
      hint = await getAIHint(selectedCareer.name, "What tool should I use?", currentMedicineCase.symptoms, userProfile.age);
    } else {
      const q = questions[currentQuestionIndex];
      hint = await getAIHint(selectedCareer.name, q.question, q.scenario, userProfile.age);
    }
    setAiHint(hint);
    setIsAiLoading(false);
  };

  const checkAnswer = (idx?: number) => {
    const option = idx !== undefined ? idx : selectedOption;
    if (option === null) return;
    let correct = questions[currentQuestionIndex] ? option === questions[currentQuestionIndex].correctAnswer : false;
    setIsCorrect(correct);
    setIsAnswerChecked(true);
    if (!correct) {
      setStats(prev => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
      setMistakeCount(prev => prev + 1);
    } else {
      setStats(prev => ({ ...prev, xp: prev.xp + 10 }));
      updateQuestProgress('xp', 10);
    }
  };

  const handleMedAction = (actionId: string) => {
    if (!currentMedicineCase) return;
    const correct = actionId === currentMedicineCase.correctActionId;
    setIsCorrect(correct);
    setIsAnswerChecked(true);
    if (!correct) {
      setStats(prev => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
      setMistakeCount(prev => prev + 1);
    } else {
      setStats(prev => ({ ...prev, xp: prev.xp + 20, gems: prev.gems + 5 }));
      updateQuestProgress('xp', 20);
    }
  };

  const finishLesson = () => {
    const now = new Date();
    const today = now.toDateString();

    if (selectedCareer) {
       const stars = mistakeCount === 0 ? 3 : (mistakeCount < 2 ? 2 : 1);
       
       // Update global career progress
       setCareerProgress(prev => {
         const careerId = selectedCareer.id;
         const currentCareerProg = prev[careerId] || {};
         
         const newProg = { ...currentCareerProg };
         
         // Update current level
         const levelId = selectedCareer.levels[currentLevelIndex].id;
         newProg[levelId] = {
           stars: Math.max(currentCareerProg[levelId]?.stars || 0, stars),
           isLocked: false
         };

         // Unlock next level
         if (currentLevelIndex + 1 < selectedCareer.levels.length) {
           const nextLevelId = selectedCareer.levels[currentLevelIndex + 1].id;
           if (!newProg[nextLevelId]) {
             newProg[nextLevelId] = { stars: 0, isLocked: false };
           } else {
             newProg[nextLevelId] = { ...newProg[nextLevelId], isLocked: false };
           }
         }

         return { ...prev, [careerId]: newProg };
       });

       setStats(prev => {
         let newStreak = prev.streak;
         const lastDate = prev.lastLessonDate ? new Date(prev.lastLessonDate).toDateString() : null;
         const yesterday = new Date(Date.now() - 86400000).toDateString();

         if (lastDate !== today) {
           if (lastDate === yesterday || !lastDate) {
             newStreak += 1;
           } else {
             newStreak = 1;
           }
         }

         return {
           ...prev,
           gems: prev.gems + 50, // Reward 50 gems after every lesson
           streak: newStreak,
           lastLessonDate: now.toISOString()
         };
       });
       
       updateQuestProgress('lesson', 1);
       updateQuestProgress('stars', stars);

       const levelKey = `${selectedCareer.id}-${currentLevelIndex}`;
       setVideoProgress(prev => {
         const next = { ...prev };
         delete next[levelKey];
         return next;
       });
    }
    setAppState(AppState.SUMMARY);
  };

  const nextQuestion = () => {
    if (selectedCareer?.id === 'med') {
      finishLesson();
    } else if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerChecked(false);
      setIsCorrect(null);
      setAiHint(null);
    } else {
      finishLesson();
    }
  };

  const handleUpgradeSkill = (skillId: string) => {
    if (!selectedCareer) return;
    const skills = [...(unlockedSkills[selectedCareer.id] || [])];
    const skillIndex = skills.findIndex(s => s.id === skillId);
    if (skillIndex === -1) return;

    const skill = skills[skillIndex];
    const canAfford = stats.gems >= skill.costPerRank;
    
    if (canAfford && skill.rank < skill.maxRank) {
      const updatedSkill = { ...skill, rank: skill.rank + 1, unlocked: true };
      skills[skillIndex] = updatedSkill;
      setUnlockedSkills({ ...unlockedSkills, [selectedCareer.id]: skills });
      setStats(prev => ({ ...prev, gems: prev.gems - skill.costPerRank }));
    }
  };

  const handleClaimQuest = (questId: string) => {
    const quest = stats.dailyQuests.find(q => q.id === questId);
    if (quest && quest.current >= quest.goal && !quest.isClaimed) {
      setStats(prev => ({
        ...prev,
        gems: prev.gems + quest.rewardGems,
        xp: prev.xp + quest.rewardXp,
        dailyQuests: prev.dailyQuests.map(q => q.id === questId ? { ...q, isClaimed: true } : q)
      }));
    }
  };

  const renderOnboarding = () => (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
       <div className="w-full max-w-md p-10 bg-white rounded-[3rem] shadow-xl border-t-8 border-[#58cc02] animate-in slide-in-from-bottom-8 duration-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 text-4xl">🌍</div>
          <div className="text-7xl text-center mb-8 animate-bounce">🌍</div>
          <h1 className="text-4xl font-black text-center text-gray-800 mb-2 uppercase tracking-tight">CareerQuest</h1>
          <p className="text-center text-gray-500 font-bold mb-10 leading-relaxed">Bridge the gap between school and the real world. Your professional adventure starts here!</p>
          <div className="space-y-8">
             <div className="relative">
                <label className="absolute -top-3 left-4 bg-white px-2 text-[10px] font-black text-[#58cc02] uppercase tracking-widest">Your Name</label>
                <input type="text" value={onboardingName} onChange={(e) => setOnboardingName(e.target.value)} placeholder="e.g. Alex" className="w-full p-5 rounded-2xl border-2 border-gray-100 focus:border-[#58cc02] outline-none font-bold text-lg transition-all" onKeyDown={(e) => e.key === 'Enter' && handleOnboarding()} />
             </div>
             <DuoButton size="full" disabled={!onboardingName.trim()} onClick={handleOnboarding} className="shadow-lg">ENTER THE UNIVERSE</DuoButton>
          </div>
          <p className="mt-8 text-center text-gray-400 text-xs font-black uppercase tracking-widest opacity-50">Saved locally on this device</p>
       </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="w-full pt-24 pb-12 px-4 flex flex-col items-center animate-in fade-in duration-700">
      <div className="mb-8 relative">
        <div className="text-8xl animate-bounce">🌍</div>
        <div className="absolute -top-4 -right-4 bg-[#58cc02] text-white px-3 py-1 rounded-full font-black text-sm rotate-12 uppercase shadow-md">Explorer</div>
      </div>
      <h1 className="text-5xl font-black text-gray-800 mb-4 uppercase tracking-tight text-center">Ready, {userProfile?.name}?</h1>
      <p className="text-xl text-gray-500 mb-12 max-w-lg font-bold leading-relaxed text-center">Choose your professional path to begin today's mission.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 w-full max-w-7xl">
        {enrichedCareers.map(career => (
          <CareerCard 
            key={career.id} 
            career={career} 
            onSelect={(c) => { 
              setSelectedCareerId(c.id); 
              setAppState(AppState.MAP); 
              window.scrollTo(0, 0);
            }} 
          />
        ))}
      </div>

      <footer className="w-full mt-24 py-8 border-t-2 border-gray-100 text-center opacity-30">
        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">You've reached the edge of the currently known career universe.</p>
      </footer>
    </div>
  );

  return (
    <div className="min-h-screen pb-20 font-['Nunito'] relative">
      <InteractiveBackground />
      
      {[AppState.DASHBOARD, AppState.MAP, AppState.BRIEFING, AppState.LESSON, AppState.SUMMARY, AppState.SKILL_TREE].includes(appState) && (
        <TopNav stats={stats} onBack={() => {
          if (appState === AppState.MAP) setAppState(AppState.DASHBOARD);
          else if (appState === AppState.SKILL_TREE) setAppState(AppState.MAP);
          else if (appState === AppState.BRIEFING) setAppState(AppState.MAP);
          else if (appState === AppState.DASHBOARD) setAppState(AppState.LANDING);
          else setAppState(AppState.DASHBOARD);
        }} showBack={appState !== AppState.DASHBOARD} showSkillsBtn={appState === AppState.MAP || appState === AppState.SUMMARY} onOpenSkills={() => setAppState(AppState.SKILL_TREE)} onOpenQuests={() => setShowQuestsModal(true)} />
      )}

      {(isLoading || isAiLoading) && (
        <div className="fixed inset-0 bg-white bg-opacity-90 z-[100] flex flex-col items-center justify-center gap-4">
          <div className="w-16 h-16 border-4 border-[#58cc02] border-t-transparent rounded-full animate-spin"></div>
          <div className="text-2xl font-black text-gray-700 uppercase tracking-widest">{isAiLoading ? 'Asking for help...' : 'Getting ready...'}</div>
        </div>
      )}

      {showQuestsModal && <DailyQuests quests={stats.dailyQuests} onClaim={handleClaimQuest} onClose={() => setShowQuestsModal(false)} />}
      
      <main className="relative z-10">
        {appState === AppState.LANDING && <LandingPage onStart={() => setAppState(userProfile ? AppState.DASHBOARD : AppState.ONBOARDING)} />}
        {appState === AppState.ONBOARDING && renderOnboarding()}
        {appState === AppState.DASHBOARD && renderDashboard()}
        
        {appState === AppState.MAP && selectedCareer && (
          <div className="flex flex-col items-center pt-24 pb-12 min-h-screen">
            <div className="w-full max-w-xl px-4 flex flex-col items-center">
              <div className="bg-white glass rounded-3xl p-8 mb-12 border-2 border-gray-200 duo-shadow w-full text-center">
                <h2 className="text-3xl font-black text-gray-800 mb-2 uppercase tracking-tight">{selectedCareer.name} Path</h2>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Unlock all 100 levels!</p>
              </div>
              <div className="space-y-4">
                {selectedCareer.levels.map((level, idx) => (
                  <LevelNode key={level.id} level={level} index={idx} color={selectedCareer.color} borderColor={selectedCareer.borderColor} onClick={() => startLesson(selectedCareer, idx)} />
                ))}
              </div>
            </div>
          </div>
        )}

        {appState === AppState.SKILL_TREE && selectedCareer && (
          <SkillTree careerName={selectedCareer.name} skills={unlockedSkills[selectedCareer.id] || []} stats={stats} onUpgrade={handleUpgradeSkill} color={selectedCareer.color} borderColor={selectedCareer.borderColor} />
        )}
        
        {appState === AppState.BRIEFING && briefing && selectedCareer && (
          <VideoBriefing content={briefing} careerColor={selectedCareer.color} onComplete={() => { updateQuestProgress('briefing', 1); setAppState(AppState.LESSON); }} initialScene={videoProgress[`${selectedCareer.id}-${currentLevelIndex}`] || 0} onSceneChange={(scene) => setVideoProgress(prev => ({ ...prev, [`${selectedCareer.id}-${currentLevelIndex}`]: scene }))} />
        )}
        
        {appState === AppState.LESSON && (
          <div className="pt-24 pb-32">
             {selectedCareer?.id === 'med' && currentMedicineCase ? (
               <VirtualHospital currentCase={currentMedicineCase} onAction={handleMedAction} isChecking={isAnswerChecked} isCorrect={isCorrect} onContinue={nextQuestion} aiHint={aiHint} onAskAI={askAIExpert} />
             ) : (
               <div className="max-w-2xl mx-auto px-4">
                  {questions[currentQuestionIndex] && (
                    <div className="space-y-6">
                       <div className="bg-blue-50 border-2 border-blue-100 rounded-2xl p-6 relative">
                          <p className="italic text-lg text-blue-800 font-bold leading-relaxed">"{questions[currentQuestionIndex].scenario}"</p>
                          <button onClick={askAIExpert} className="absolute -right-4 -top-4 w-12 h-12 bg-white rounded-full border-2 border-blue-200 shadow-lg flex items-center justify-center text-2xl hover:scale-110 active:scale-95 transition-all">🤖</button>
                       </div>
                       {aiHint && <div className="p-4 bg-purple-50 border-2 border-purple-100 rounded-2xl text-purple-700 font-bold animate-in fade-in zoom-in-95">💡 {aiHint}</div>}
                       <h2 className="text-2xl font-black text-gray-800 leading-tight">{questions[currentQuestionIndex].question}</h2>
                       <div className="grid gap-4">
                          {questions[currentQuestionIndex].options.map((opt, i) => (
                            <button key={i} disabled={isAnswerChecked} onClick={() => setSelectedOption(i)} className={`p-5 rounded-2xl border-2 text-left font-black transition-all text-gray-700 ${selectedOption === i ? 'bg-blue-100 border-blue-500 text-blue-700 duo-shadow' : 'bg-white border-gray-100 hover:bg-gray-50'} ${isAnswerChecked && i === questions[currentQuestionIndex].correctAnswer ? 'bg-green-100 border-green-500 text-green-700' : ''} ${isAnswerChecked && selectedOption === i && i !== questions[currentQuestionIndex].correctAnswer ? 'bg-red-100 border-red-500 text-red-700' : ''}`}>
                               {opt}
                            </button>
                          ))}
                       </div>
                       <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t-2 border-gray-100 flex justify-between items-center max-w-2xl mx-auto w-full z-50">
                          <div className="flex-1 mr-4">{isAnswerChecked && <p className="font-bold text-sm text-gray-500 leading-tight">{questions[currentQuestionIndex].explanation}</p>}</div>
                          <DuoButton size="lg" disabled={selectedOption === null} onClick={isAnswerChecked ? nextQuestion : () => checkAnswer()} className="min-w-[140px]">
                             {isAnswerChecked ? 'CONTINUE' : 'CHECK'}
                          </DuoButton>
                       </div>
                    </div>
                  )}
               </div>
             )}
          </div>
        )}
        
        {appState === AppState.SUMMARY && (
          <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center animate-in fade-in duration-500">
             <div className="relative mb-8">
               <div className="text-9xl animate-bounce">🌟</div>
               <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white px-4 py-2 rounded-2xl font-black text-xl duo-shadow rotate-12">
                 +50 💎
               </div>
             </div>
             <h2 className="text-5xl font-black text-gray-800 mb-2 uppercase tracking-tight">Mission Complete!</h2>
             
             <div className="bg-white rounded-3xl p-6 border-2 border-gray-100 duo-shadow mb-12 max-w-sm w-full">
                <p className="text-xl text-gray-500 font-bold italic leading-relaxed mb-6">You are one step closer to becoming a {selectedCareer?.name}!</p>
                <div className="flex items-center justify-center gap-6 py-2 border-t-2 border-gray-50">
                   <div className="text-center">
                      <div className="text-3xl font-black text-blue-500">+50</div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Gems</div>
                   </div>
                   <div className="w-px h-12 bg-gray-100"></div>
                   <div className="text-center">
                      <div className="text-3xl font-black text-[#58cc02]">+10</div>
                      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">XP</div>
                   </div>
                </div>
             </div>

             <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
               <DuoButton size="full" onClick={() => { setAppState(AppState.MAP); window.scrollTo(0,0); }}>NEXT LEVEL</DuoButton>
               <DuoButton variant="secondary" size="full" onClick={() => { setAppState(AppState.SKILL_TREE); window.scrollTo(0,0); }}>UPGRADE SKILLS</DuoButton>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
