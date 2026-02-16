
import React from 'react';

const LandingPage: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-50"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-20">
          <div className="inline-block px-4 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="inline-block w-2 h-2 rounded-full bg-amber-400 mr-2 animate-pulse"></span>
            Persian-Futurism
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic uppercase tracking-tighter leading-none mb-6">
            Reforging the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-sky-400 to-blue-600 drop-shadow-lg">Myth</span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Zaleths is a Web3-native gaming brand inspired by Persian mythology, creating immersive, multiplayer experiences that blend innovation, storytelling, and ownership.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-10 py-4 bg-amber-400 text-slate-900 font-bold rounded-lg flex items-center justify-center gap-2 hover:scale-105 transition-all shadow-xl shadow-amber-400/20">
              View Games <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path></svg>
            </button>
            <button className="w-full sm:w-auto px-10 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-lg backdrop-blur-md hover:bg-white/10 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-24 bg-[#0A0F1F] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {[
              { label: 'Downloads', value: '10M+' },
              { label: 'Avg Rating', value: '4.8/5' },
              { label: 'Global Awards', value: '20+' },
              { label: 'Titles Released', value: '15' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className={`text-4xl md:text-6xl font-black mb-2 transition-transform duration-500 group-hover:scale-110 ${idx === 0 ? 'text-amber-400' : 'text-white'}`}>
                  {stat.value}
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/40">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 relative bg-[#0A0F1F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-20">
            <div>
              <h2 className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
              <h3 className="text-5xl md:text-6xl font-black italic uppercase leading-none tracking-tighter">
                The Zaleths <br /> Identity
              </h3>
            </div>
            <div className="max-w-md lg:pt-12">
              <p className="text-lg text-white/60 leading-relaxed mb-6">
                We combine technical prowess with creative vision to build worlds like no other, driven by community feedback and passion.
              </p>
              <p className="text-amber-400 italic font-medium">
                "To create a mythic, global gaming universe rooted in narrative and powered by blockchain technology."
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Mythic Storytelling',
                desc: 'Narratives deeply rooted in the Persian Shahnameh, bringing ancient epics to a modern digital audience.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                  </svg>
                )
              },
              {
                title: 'Web3 Ownership',
                desc: 'Blockchain-powered ecosystems where players truly own their mythic assets and influence the world\'s evolution.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                  </svg>
                )
              },
              {
                title: 'Heroic Resilience',
                desc: 'A culture of continuous innovation and transformation, mirroring the legendary endurance of mythological heroes.',
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                )
              }
            ].map((card, i) => (
              <div key={i} className="card-glass p-12 rounded-2xl group transition-all duration-300">
                <div className="w-16 h-16 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400 mb-8 group-hover:bg-amber-400 group-hover:text-slate-900 transition-colors duration-500">
                  {card.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{card.title}</h4>
                <p className="text-white/50 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Games Gallery */}
      <section id="games" className="py-32 bg-[#0A0F1F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black italic uppercase mb-6 tracking-tighter">Games Gallery</h2>
            <p className="text-white/40 max-w-xl mx-auto">Explore our diverse catalog of award-winning titles across multiple genres.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Simorgh\'s Flight',
                tag: 'Racing',
                desc: 'High-octane urban racing set in a sprawling cyberpunk metropolis where speed is everything.',
                img: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'The White-Haired Hero',
                tag: 'Action RPG',
                desc: 'Confront ancient horrors in this dark souls-like experience that rewards precision and patience.',
                img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Empire of Glyphs',
                tag: 'Sci-Fi',
                desc: 'A first-person exploration of the unknown reaches of the cosmos and the mysteries within.',
                img: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800'
              },
              {
                title: 'Shadows of Rustam',
                tag: 'Strategy',
                desc: 'Master tactical space combat in massive real-time fleet battles that decide the fate of galaxies.',
                img: 'https://images.unsplash.com/photo-1614850715649-1d0106293bd1?auto=format&fit=crop&q=80&w=800'
              }
            ].map((game, i) => (
              <div key={i} className="group overflow-hidden rounded-2xl bg-[#151B2D] border border-white/5 hover:border-amber-400/30 transition-all duration-500">
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={game.img} 
                    alt={game.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-2xl font-black uppercase italic tracking-tight">{game.title}</h4>
                    <span className="px-3 py-1 bg-amber-400/10 text-amber-400 text-[10px] font-bold uppercase tracking-widest rounded">
                      {game.tag}
                    </span>
                  </div>
                  <p className="text-white/50 text-sm mb-8 line-clamp-2">{game.desc}</p>
                  <button className="w-full py-4 bg-white/5 border border-white/10 rounded-lg text-white font-bold uppercase tracking-widest text-xs hover:bg-amber-400 hover:text-slate-900 transition-all duration-300 flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg>
                    Play Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-32 bg-[#0A0F1F]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
            <div>
              <h2 className="text-amber-400 font-bold uppercase tracking-widest text-sm mb-4">The Creators</h2>
              <h3 className="text-5xl md:text-6xl font-black italic uppercase tracking-tighter">The Elite Team</h3>
            </div>
            <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-amber-400 transition-colors uppercase tracking-widest">
              View All Careers 
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Marcus Thorne', role: 'Lead Designer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400' },
              { name: 'Elena Vance', role: 'CTO', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=400' },
              { name: 'Jaxson Reed', role: 'Art Director', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400' },
              { name: 'Sarah Connor', role: 'Executive Producer', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400' }
            ].map((member, i) => (
              <div key={i} className="group text-center">
                <div className="relative aspect-square overflow-hidden rounded-2xl mb-6">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <h4 className="text-xl font-bold uppercase tracking-tight">{member.name}</h4>
                <p className="text-sm text-white/40 uppercase tracking-widest mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#0A0F1F] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-400/5 rounded-full blur-[120px]"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter mb-8 leading-none">
            Become a <span className="text-amber-400">Legend</span>
          </h2>
          <p className="text-xl text-white/60 mb-12">
            Join thousands of players already shaping the future of the Zaleths universe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-12 py-5 bg-amber-400 text-slate-900 font-bold rounded-lg uppercase tracking-widest hover:bg-amber-300 transition-all shadow-xl shadow-amber-400/20">
              Join Discord
            </button>
            <button className="px-12 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-lg uppercase tracking-widest hover:bg-white/10 transition-all">
              Newsletter
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
