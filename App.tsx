
import React from 'react';
import { ButtonCard } from './components/ButtonCard';

const App: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <header className="text-center mb-16">
        <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          ButtonVerse
        </h1>
        <p className="text-slate-400 text-lg">20 unique, animated, and modern button designs with Tailwind CSS.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* 1. Neon Pulse */}
        <ButtonCard title="Neon Pulse">
          <button className="relative px-8 py-3 bg-blue-600 text-white rounded-lg font-bold transition-all duration-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.8)] hover:scale-105 active:scale-95">
            Connect
          </button>
        </ButtonCard>

        {/* 2. Slide Fill */}
        <ButtonCard title="Slide Fill">
          <button className="group relative px-8 py-3 border-2 border-emerald-500 text-emerald-500 font-bold rounded-full overflow-hidden transition-all duration-300 hover:text-white">
            <span className="absolute inset-0 bg-emerald-500 transition-transform duration-300 -translate-x-full group-hover:translate-x-0"></span>
            <span className="relative z-10">Discover</span>
          </button>
        </ButtonCard>

        {/* 3. Glassmorphism */}
        <ButtonCard title="Glass Shine">
          <button className="relative px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl font-medium overflow-hidden group hover:bg-white/20 transition-all">
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-shimmer" />
            <span className="relative">Explore</span>
          </button>
        </ButtonCard>

        {/* 4. 3D Push */}
        <ButtonCard title="3D Push">
          <button className="px-8 py-3 bg-indigo-600 rounded-lg font-bold border-b-4 border-indigo-800 hover:translate-y-[-2px] hover:border-b-[6px] active:translate-y-[2px] active:border-b-0 transition-all">
            Execute
          </button>
        </ButtonCard>

        {/* 5. Border Draw */}
        <ButtonCard title="Line Draw">
          <button className="relative px-8 py-3 font-bold group">
            <span className="absolute inset-0 border-2 border-transparent transition-all duration-300 group-hover:border-purple-500"></span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            <span className="absolute top-0 right-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            Submit
          </button>
        </ButtonCard>

        {/* 6. Liquid Blob */}
        <ButtonCard title="Liquid Blob">
          <button className="px-10 py-4 bg-orange-500 text-white font-bold animate-blob hover:scale-110 transition-transform">
            Morph
          </button>
        </ButtonCard>

        {/* 7. Double Shadow */}
        <ButtonCard title="Neumorphic">
          <button className="px-8 py-3 bg-slate-800 rounded-xl font-bold text-slate-300 shadow-[5px_5px_10px_#0f172a,-5px_-5px_10px_#1e293b] active:shadow-inner transition-all">
            Press Me
          </button>
        </ButtonCard>

        {/* 8. Retro Arcade */}
        <ButtonCard title="Retro 8-Bit">
          <button className="px-6 py-2 bg-yellow-400 text-black font-black uppercase tracking-tighter shadow-[4px_4px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_#000] border-2 border-black">
            Start Game
          </button>
        </ButtonCard>

        {/* 9. Floating lift */}
        <ButtonCard title="Float Lift">
          <button className="px-8 py-3 bg-white text-black rounded-full font-bold shadow-lg hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/20 transition-all duration-500">
            Launch
          </button>
        </ButtonCard>

        {/* 10. Gradient Wave */}
        <ButtonCard title="Wave Flow">
          <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-[length:200%_auto] font-bold text-white hover:bg-right transition-all duration-500">
            Adventure
          </button>
        </ButtonCard>

        {/* 11. Ghost Hover */}
        <ButtonCard title="Ghost Fill">
          <button className="px-8 py-3 rounded-md border-2 border-white/50 hover:bg-white hover:text-black hover:border-white font-bold transition-all duration-300">
            Settings
          </button>
        </ButtonCard>

        {/* 12. Arrow Slide */}
        <ButtonCard title="Icon Shift">
          <button className="group flex items-center gap-2 px-8 py-3 bg-rose-600 rounded-lg font-bold transition-all hover:pr-12 relative overflow-hidden">
            <span>Next Step</span>
            <i className="fa-solid fa-arrow-right absolute right-[-20px] group-hover:right-4 transition-all opacity-0 group-hover:opacity-100"></i>
          </button>
        </ButtonCard>

        {/* 13. Magnetic Glitch */}
        <ButtonCard title="Glitchy">
          <button className="relative px-8 py-3 bg-cyan-500 text-black font-bold group overflow-hidden">
             <span className="absolute inset-0 bg-red-500 -translate-x-full group-hover:translate-x-full transition-transform duration-500 opacity-50"></span>
             <span className="relative">Activate</span>
          </button>
        </ButtonCard>

        {/* 14. Skew Border */}
        <ButtonCard title="Skew Edge">
          <button className="px-8 py-3 bg-emerald-600 font-bold -skew-x-12 hover:skew-x-0 transition-all duration-300">
            <span className="inline-block skew-x-12 group-hover:skew-x-0">Confirm</span>
          </button>
        </ButtonCard>

        {/* 15. Circle Expansion */}
        <ButtonCard title="Pulse Ring">
          <button className="relative px-8 py-3 bg-blue-500 rounded-full font-bold group">
            <span className="absolute inset-0 rounded-full bg-blue-500 scale-100 group-hover:scale-150 group-hover:opacity-0 transition-all duration-700"></span>
            <span className="relative">Ping</span>
          </button>
        </ButtonCard>

        {/* 16. Underline Grow */}
        <ButtonCard title="Minimalist">
          <button className="relative px-4 py-2 text-white font-semibold group">
            <span>View More</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
          </button>
        </ButtonCard>

        {/* 17. Staggered Text */}
        <ButtonCard title="Flip Text">
          <button className="px-8 py-3 bg-zinc-800 rounded group overflow-hidden relative font-bold">
            <div className="group-hover:-translate-y-full transition-all duration-300">Hello</div>
            <div className="absolute top-full left-0 w-full h-full group-hover:-translate-y-full transition-all duration-300 flex items-center justify-center bg-zinc-700">World</div>
          </button>
        </ButtonCard>

        {/* 18. Rainbow Border */}
        <ButtonCard title="Spectrum">
          <button className="p-[2px] rounded-lg bg-gradient-to-r from-red-500 via-green-500 to-blue-500 transition-all duration-300 hover:rotate-2">
            <div className="px-8 py-3 bg-slate-900 rounded-lg font-bold">
              Premium
            </div>
          </button>
        </ButtonCard>

        {/* 19. Magnetic Circle */}
        <ButtonCard title="Magnetic">
          <button className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center hover:scale-125 transition-all duration-300 shadow-xl">
            <i className="fa-solid fa-play ml-1"></i>
          </button>
        </ButtonCard>

        {/* 20. Shimmer Dark */}
        <ButtonCard title="Dark Shimmer">
          <button className="relative px-12 py-3 bg-black border border-white/10 rounded-full text-slate-400 font-medium group hover:text-white transition-colors overflow-hidden">
            <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent group-hover:animate-shimmer" />
            Authenticate
          </button>
        </ButtonCard>
      </div>

      <footer className="mt-20 text-center text-slate-500 text-sm">
        Crafted with ❤️ for modern UI developers.
      </footer>
    </div>
  );
};

export default App;
