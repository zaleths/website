
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0F1F] relative overflow-hidden px-6">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-400/20 via-transparent to-transparent"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-xl">
        <h1 className="text-[12rem] md:text-[16rem] font-black italic text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent leading-none select-none">
          404
        </h1>
        <div className="mt-[-4rem]">
          <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter mb-4 italic">
            Lost in the <span className="text-amber-400">Ether</span>
          </h2>
          <p className="text-white/50 text-lg mb-10">
            The mythic path you seek has been swallowed by the void. 
            Return to the safety of our realm.
          </p>
          <Link 
            to="/" 
            className="inline-block px-10 py-4 bg-amber-400 text-slate-900 font-black rounded-lg uppercase tracking-widest hover:bg-amber-300 transition-all shadow-xl shadow-amber-400/20"
          >
            Back to Realm
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
