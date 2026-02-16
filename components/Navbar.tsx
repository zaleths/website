
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Games', href: '#games' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Stats', href: '#stats' },
    { name: 'Team', href: '#team' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0A0F1F]/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-amber-400 rounded-lg flex items-center justify-center shadow-lg shadow-amber-400/20 group-hover:scale-105 transition-transform">
            <span className="font-bold text-slate-900 text-xl">Z</span>
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase italic">Zaleths</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={location.pathname === '/' ? item.href : `/#${item.name.toLowerCase()}`}
              className="text-sm font-medium uppercase tracking-widest text-white/70 hover:text-amber-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <button className="px-6 py-2.5 bg-amber-400 text-slate-900 font-bold rounded hover:bg-amber-300 transition-colors text-sm uppercase tracking-wide">
          Join Community
        </button>
      </div>
    </header>
  );
};

export default Navbar;
