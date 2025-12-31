import React from 'react';
import { MessageCircle, Crosshair, Plane, FileCheck } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../LanguageContext';

const icons = [
  <MessageCircle className="w-8 h-8" />,
  <Crosshair className="w-8 h-8" />,
  <Plane className="w-8 h-8" />,
  <FileCheck className="w-8 h-8" />
];

export const Process: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-agro-surface relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-agro-primary/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal width="100%" direction="up">
          <div className="text-center mb-16">
            <h2 className="text-agro-primary font-bold tracking-widest uppercase mb-2">{t.process.tag}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
              {t.process.title}
            </h3>
          </div>
        </Reveal>

        <div className="relative">
          <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-white/10"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {t.process.steps.map((step: any, index: number) => (
              <Reveal key={index} delay={index * 200} direction="up">
                <div className="relative pt-4 md:pt-0">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-agro-dark border-4 border-agro-surface relative z-10 flex items-center justify-center text-agro-primary mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)] transition-transform hover:scale-110 duration-300">
                      {icons[index]}
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-[200px]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};