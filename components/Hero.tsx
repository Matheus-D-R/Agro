import React from 'react';
import { ArrowRight, ChevronDown, CheckCircle2 } from 'lucide-react';
import { Reveal } from './Reveal';
import { TechBackground } from './TechBackground';
import { useLanguage } from '../LanguageContext';

export const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="inicio" className="relative h-screen min-h-[800px] flex items-center justify-center bg-agro-dark overflow-hidden">
      
      <TechBackground />
      
      <div className="absolute inset-0 bg-gradient-to-b from-agro-dark/90 via-transparent to-agro-dark pointer-events-none z-0"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15)_0%,transparent_70%)] pointer-events-none z-0"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 pt-20">
        <Reveal width="100%" direction="up">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-agro-secondary/30 bg-agro-secondary/10 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-agro-secondary animate-pulse"></span>
              <span className="text-agro-secondary font-bold text-xs tracking-widest uppercase">{t.hero.tag}</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-white mb-8 leading-tight tracking-tight">
              {t.hero.title1} <br />
              <span className="text-gradient-gold">
                {t.hero.title2}
              </span>
            </h1>
            
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-300 font-light leading-relaxed mb-12">
              {t.hero.desc}
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <a 
                href="#contato"
                className="w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-agro-primary to-agro-secondary text-white font-bold text-lg rounded-lg hover:shadow-[0_0_40px_rgba(14,165,233,0.4)] transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                {t.hero.cta_primary} <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#frota"
                className="w-full sm:w-auto px-10 py-5 border border-white/10 bg-white/5 backdrop-blur text-white font-bold text-lg rounded-lg hover:bg-white/10 hover:border-agro-gold/50 transition-all duration-300"
              >
                {t.hero.cta_secondary}
              </a>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-12 text-gray-400 text-sm font-medium">
              {t.hero.badges.map((badge: string, idx: number) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="text-agro-gold w-5 h-5" /> {badge}
                </div>
              ))}
            </div>
        </Reveal>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 animate-bounce">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
};