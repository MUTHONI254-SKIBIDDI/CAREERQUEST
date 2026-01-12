
import React, { useState } from 'react';
import { MedicineCase, ClinicalAction } from '../types';
import DuoButton from './DuoButton';

interface VirtualHospitalProps {
  currentCase: MedicineCase;
  onAction: (actionId: string) => void;
  isChecking: boolean;
  isCorrect: boolean | null;
  onContinue: () => void;
  aiHint: string | null;
  onAskAI: () => void;
}

const CLINICAL_ACTIONS: ClinicalAction[] = [
  { id: 'check_heart', label: 'Stethoscope', icon: '🩺', category: 'Diagnostic', fact: 'Used to hear the heart beating.' },
  { id: 'take_temp', label: 'Thermometer', icon: '🌡️', category: 'Diagnostic', fact: 'Used to see if someone has a fever.' },
  { id: 'give_fluids', label: 'IV Fluids', icon: '💧', category: 'Treatment', fact: 'Gives water and medicine to the body fast.' },
  { id: 'surgery', label: 'Surgery', icon: '🔪', category: 'Treatment', fact: 'Fixes things inside the body.' },
  { id: 'bandage', label: 'Bandage', icon: '🩹', category: 'Treatment', fact: 'Covers cuts to keep them clean.' },
];

const VirtualHospital: React.FC<VirtualHospitalProps> = ({
  currentCase,
  onAction,
  isChecking,
  isCorrect,
  onContinue,
  aiHint,
  onAskAI
}) => {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const handleToolClick = (id: string) => {
    if (isChecking) return;
    setSelectedTool(id);
  };

  const currentToolData = CLINICAL_ACTIONS.find(a => a.id === selectedTool);

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto pt-4 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Patient and Monitor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2rem] border-4 border-gray-100 p-8 duo-shadow flex flex-col items-center justify-center relative min-h-[300px]">
             <div className="absolute inset-4 border-2 border-dashed border-gray-50 rounded-[1.5rem] -z-10" />
             
             <div className="text-9xl mb-4 drop-shadow-2xl animate-pulse">
                {currentCase.patientEmoji}
             </div>
             <h3 className="text-2xl font-black text-gray-700">{currentCase.patientName}</h3>
             <p className="text-gray-400 font-bold uppercase tracking-widest text-xs mt-1">Status: Here for help</p>
             
             <div className="absolute top-6 right-6 bg-black rounded-xl p-3 border-2 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                <div className="flex flex-col gap-1">
                   <div className="text-[10px] text-green-500 font-mono flex justify-between gap-4 uppercase">
                      <span>Heat:</span> <span className="font-bold">{currentCase.vitalSigns.temp}</span>
                   </div>
                   <div className="text-[10px] text-green-500 font-mono flex justify-between gap-4 uppercase">
                      <span>Heart:</span> <span className="font-bold">{currentCase.vitalSigns.pulse}</span>
                   </div>
                   <div className="text-[10px] text-green-500 font-mono flex justify-between gap-4 uppercase">
                      <span>Pressure:</span> <span className="font-bold">{currentCase.vitalSigns.bp}</span>
                   </div>
                </div>
             </div>
          </div>

          <div className="bg-blue-50 border-2 border-blue-100 rounded-2xl p-6 text-blue-800 relative">
            <h4 className="font-black text-sm uppercase mb-2">What's wrong?</h4>
            <p className="italic text-lg">"{currentCase.symptoms}"</p>
            <button onClick={onAskAI} className="absolute -right-3 -top-3 w-10 h-10 bg-white rounded-full border-2 border-purple-200 shadow-md flex items-center justify-center text-xl hover:scale-110">🤖</button>
          </div>

          {aiHint && (
            <div className="bg-purple-50 border-2 border-purple-100 rounded-2xl p-4 flex gap-3 animate-in fade-in slide-in-from-top-2">
              <span className="text-xl">💡</span>
              <p className="text-purple-700 font-bold text-sm">{aiHint}</p>
            </div>
          )}
        </div>

        {/* Right: Interaction Tray */}
        <div className="bg-gray-50 rounded-[2rem] border-2 border-gray-200 p-6 duo-shadow relative overflow-hidden">
          <h4 className="text-center font-black text-gray-400 text-xs uppercase tracking-widest mb-6">Your Tools</h4>
          <div className="grid grid-cols-2 gap-4">
            {CLINICAL_ACTIONS.map((action) => (
              <button
                key={action.id}
                disabled={isChecking}
                onClick={() => handleToolClick(action.id)}
                className={`
                  flex flex-col items-center justify-center p-4 rounded-2xl border-b-4 transition-all
                  ${selectedTool === action.id 
                    ? 'bg-blue-100 border-blue-400 text-blue-600 translate-y-[2px]' 
                    : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-100 active:translate-y-[4px] active:border-b-0'}
                  ${isChecking && action.id === currentCase.correctActionId ? 'bg-green-100 border-green-500 text-green-600' : ''}
                  ${isChecking && selectedTool === action.id && action.id !== currentCase.correctActionId ? 'bg-red-100 border-red-500 text-red-600' : ''}
                `}
              >
                <span className="text-3xl mb-1">{action.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-tighter">{action.label}</span>
              </button>
            ))}
          </div>

          {/* Info Panel for Equipment */}
          {currentToolData && !isChecking && (
            <div className="mt-6 p-4 bg-white border-2 border-gray-100 rounded-2xl animate-in fade-in slide-in-from-bottom-2">
               <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">What is this?</div>
               <p className="text-sm font-bold text-gray-600 italic">"{currentToolData.fact}"</p>
            </div>
          )}

          <div className="mt-8 space-y-4">
            <DuoButton 
              size="full" 
              disabled={!selectedTool || isChecking} 
              onClick={() => onAction(selectedTool!)}
            >
              USE THIS TOOL
            </DuoButton>
            {isChecking && (
              <DuoButton 
                size="full" 
                variant="secondary" 
                onClick={onContinue}
              >
                GO NEXT
              </DuoButton>
            )}
          </div>
        </div>
      </div>

      {isChecking && (
        <div className={`mt-4 p-6 rounded-3xl border-2 animate-in zoom-in-95 duration-200 ${
          isCorrect ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
        }`}>
          <div className="flex gap-4">
             <span className="text-3xl">{isCorrect ? '🌟' : '⚠️'}</span>
             <div>
                <h5 className="font-black text-lg mb-1">{isCorrect ? 'Great job, Doc!' : 'Try again!'}</h5>
                <p className="font-bold opacity-80">{currentCase.explanation}</p>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VirtualHospital;
