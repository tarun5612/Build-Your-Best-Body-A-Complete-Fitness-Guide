import React, { useState } from 'react';
import { Sparkles, Dumbbell, BookOpen, Heart } from 'lucide-react';
import { COURSE_NAME, COURSE_LOGO } from '../constants';

interface HeroProps {
  isDark: boolean;
}

const Hero: React.FC<HeroProps> = ({ isDark }) => {
  const [imgError, setImgError] = useState(false);

  const featureCards = [
    {
      icon: Sparkles,
      title: "FUTURE ACCESS",
      text: "Free access to all future content."
    },
    {
      icon: Dumbbell,
      title: "CLARITY",
      text: "Easy to understand language, making complex topics easy."
    },
    {
      icon: BookOpen,
      title: "STUDY LAB",
      text: "Study material of all modules available to read and study."
    },
    {
      icon: Heart,
      title: "INVESTMENT",
      text: "100% worth of money."
    }
  ];

  return (
    <section className="relative w-full pt-16 pb-6 md:pt-20 md:pb-10 overflow-hidden">
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none ${isDark ? 'bg-[radial-gradient(circle_at_center,_#2563eb_0%,_transparent_70%)]' : 'bg-[radial-gradient(circle_at_center,_#3b82f6_0%,_transparent_70%)]'}`}></div>
      
      <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
        <h1 className={`text-5xl md:text-7xl lg:text-[7rem] font-heading mb-2 tracking-tight leading-[0.9] select-none pop-on-scroll ${isDark ? 'bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400' : 'text-slate-950'}`}>
          {COURSE_NAME.split(' / ')[0]}
        </h1>
        <p className={`text-base md:text-lg max-w-2xl mx-auto font-bold leading-relaxed mb-4 pop-on-scroll ${isDark ? 'text-gray-400' : 'text-slate-800'}`}>
          The definitive architectural blueprint for the human physique. 
          Scientific mastery condensed into one complete guide.
        </p>

        <div className="mb-4 flex justify-center perspective-container pop-on-scroll">
          {!imgError ? (
            <div className="relative group transition-all duration-700 animate-float-3d">
              <div className="absolute -inset-10 bg-blue-600/20 blur-[100px] rounded-full group-hover:bg-blue-600/40 transition-all duration-700 opacity-80"></div>
              <img 
                src={COURSE_LOGO} 
                alt="Course Logo" 
                onError={() => setImgError(true)}
                className="relative w-56 h-56 md:w-[28rem] md:h-[28rem] object-contain drop-shadow-[0_45px_100px_rgba(0,0,0,0.6)] z-20 transition-all duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none rounded-full z-30 opacity-30"></div>
            </div>
          ) : (
            <div className="w-56 h-56 md:w-[28rem] md:h-[28rem] bg-blue-600/5 rounded-full flex items-center justify-center border border-blue-500/10">
               <Dumbbell className="w-24 h-24 text-blue-500/20" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-[900px] mx-auto mt-6">
          {featureCards.map((card, idx) => (
            <div 
              key={idx} 
              className={`p-6 rounded-3xl border transition-all duration-500 hover:scale-[1.03] pop-on-scroll ${isDark ? 'bg-white/[0.03] border-white/5 hover:border-blue-500/30' : 'bg-white border-blue-100 hover:border-blue-500/50 shadow-lg'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-start space-x-4">
                <div className="bg-blue-600/10 p-2.5 rounded-xl">
                  <card.icon className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xs font-black tracking-[0.2em] mb-1.5 uppercase text-blue-700">{card.title}</h3>
                  <p className={`text-sm md:text-base font-bold leading-relaxed ${isDark ? 'text-gray-200' : 'text-slate-900'}`}>
                    {card.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;