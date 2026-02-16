
import React from 'react';
import { Link } from 'react-router-dom';

const ServiceUnavailablePage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0F1F] relative overflow-hidden px-6">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[100px] animate-pulse"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-xl">
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 rounded-3xl bg-amber-400 flex items-center justify-center shadow-2xl shadow-amber-400/40 rotate-12 animate-bounce">
            <svg className="w-12 h-12 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-6 leading-none">
          Restoring <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">The Legend</span>
        </h1>
        
        <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-widest text-white/60">System Maintenance in Progress</span>
        </div>

        <p className="text-white/50 text-lg mb-12">
          The Simorgh is resting. Our divine servers are undergoing a transformation to serve you better. We'll be back shortly.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/" 
            className="px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-lg uppercase tracking-widest hover:bg-white/10 transition-all"
          >
            Retry Connection
          </Link>
          <a 
            href="https://twitter.com" 
            className="px-10 py-4 bg-sky-500 text-white font-bold rounded-lg uppercase tracking-widest hover:bg-sky-400 transition-all shadow-xl shadow-sky-500/20"
          >
            Check Status
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServiceUnavailablePage;
