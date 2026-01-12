
import React from 'react';
import DuoButton from './DuoButton';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="w-full pt-16 flex flex-col items-center">
      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col items-center justify-center text-center px-4 max-w-6xl mx-auto space-y-12">
        <div className="space-y-6">
          <div className="inline-block px-6 py-2 bg-white rounded-full border-2 border-[#58cc02] text-[#58cc02] font-black text-xs uppercase tracking-[0.2em] duo-shadow animate-bounce">
            The Future is Yours to Explore
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-gray-800 uppercase tracking-tighter leading-none">
            Find Your <span className="text-[#58cc02]">Passion</span>,<br />
            Before You <span className="text-[#1cb0f6]">Start</span>.
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-2xl mx-auto font-bold leading-relaxed">
            CareerQuest is the world's first interactive game that teaches you the skills, challenges, and excitement of real-world jobs. 
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="glass p-8 rounded-[2.5rem] duo-shadow border-2 border-white tilt-card">
            <div className="text-5xl mb-4">🧠</div>
            <h3 className="text-xl font-black text-gray-800 uppercase mb-2">Real Skills</h3>
            <p className="text-gray-500 font-bold text-sm">Learn exactly what doctors, pilots, and developers do every day.</p>
          </div>
          <div className="glass p-8 rounded-[2.5rem] duo-shadow border-2 border-white tilt-card">
            <div className="text-5xl mb-4">🎭</div>
            <h3 className="text-xl font-black text-gray-800 uppercase mb-2">Immersive Missions</h3>
            <p className="text-gray-500 font-bold text-sm">Step into virtual hospitals and cockpits through interactive storytelling.</p>
          </div>
          <div className="glass p-8 rounded-[2.5rem] duo-shadow border-2 border-white tilt-card">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-xl font-black text-gray-800 uppercase mb-2">Build a Future</h3>
            <p className="text-gray-500 font-bold text-sm">Bridge the gap between school subjects and your dream professional life.</p>
          </div>
        </div>

        <DuoButton size="lg" className="px-12 py-6 text-2xl animate-in zoom-in-50 duration-500" onClick={onStart}>
          GET STARTED
        </DuoButton>

        <div className="text-gray-400 font-black text-xs uppercase tracking-widest animate-pulse">
          Explore the importance of early discovery below
        </div>
      </section>

      {/* Importance Section */}
      <section className="w-full bg-white/50 py-24 backdrop-blur-md border-y-2 border-gray-100">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-6 text-left">
            <h2 className="text-4xl font-black text-gray-800 uppercase tracking-tight">Why CareerQuest Matters?</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#58cc02] rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg">1</div>
                <div>
                  <h4 className="font-black text-gray-700">Early Discovery</h4>
                  <p className="text-gray-500 font-bold text-sm">Don't wait for college to find out what you love. Experiment with 20+ careers today.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#1cb0f6] rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg">2</div>
                <div>
                  <h4 className="font-black text-gray-700">Bridge Knowledge Gaps</h4>
                  <p className="text-gray-500 font-bold text-sm">See how Math becomes Architecture and how Science becomes Medicine.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#ff4b4b] rounded-2xl flex items-center justify-center text-white text-xl font-black shadow-lg">3</div>
                <div>
                  <h4 className="font-black text-gray-700">Interactive Learning</h4>
                  <p className="text-gray-500 font-bold text-sm">Studies show children learn better through play and simulation than textbooks alone.</p>
                </div>
              </div>
            </div>
            <DuoButton onClick={onStart} className="mt-8">START YOUR ADVENTURE</DuoButton>
          </div>
          <div className="flex-1 relative">
            <div className="w-full aspect-square bg-white rounded-[3rem] duo-shadow border-4 border-gray-50 p-12 flex items-center justify-center text-9xl">
              🎓
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-yellow-400 rounded-2xl flex items-center justify-center text-4xl animate-bounce shadow-xl">✨</div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-green-500 rounded-3xl flex items-center justify-center text-5xl animate-pulse shadow-xl">🚀</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full py-12 border-t-2 border-gray-100 text-center opacity-50">
        <p className="text-xs font-black text-gray-400 uppercase tracking-widest">© 2025 CareerQuest Universe - Learn by Doing</p>
      </footer>
    </div>
  );
};

export default LandingPage;
