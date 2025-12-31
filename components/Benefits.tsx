import React from 'react';
import { Counter } from './Counter';
import { Reveal } from './Reveal';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const Benefits: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="beneficios" className="py-24 bg-agro-surface text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-agro-dark to-transparent opacity-30"></div>
        
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <Reveal>
              <h2 className="text-agro-primary font-bold tracking-widest uppercase mb-2">{t.benefits.tag}</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
                {t.benefits.title1} <br/>
                <span className="text-agro-primary">{t.benefits.title2}</span>
              </h3>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                {t.benefits.desc}
              </p>

              <div className="space-y-4">
                {t.benefits.items.map((item: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-agro-primary flex-shrink-0" />
                    <span className="text-gray-200 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Reveal delay={200}>
              <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center hover:border-agro-primary/50 transition-colors">
                <Counter end={95} suffix="%" />
                <p className="mt-2 text-gray-400 font-medium uppercase tracking-wide text-sm">{t.benefits.stats.accuracy}</p>
              </div>
            </Reveal>
            
            <Reveal delay={300}>
              <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center hover:border-agro-primary/50 transition-colors">
                <Counter end={40} suffix="%" />
                <p className="mt-2 text-gray-400 font-medium uppercase tracking-wide text-sm">{t.benefits.stats.savings}</p>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-center hover:border-agro-primary/50 transition-colors">
                <Counter end={100} suffix="%" />
                <p className="mt-2 text-gray-400 font-medium uppercase tracking-wide text-sm">{t.benefits.stats.usage}</p>
              </div>
            </Reveal>

            <Reveal delay={500}>
               <div className="p-8 bg-agro-primary rounded-xl text-center transform scale-105 shadow-2xl shadow-agro-primary/20">
                <span className="font-display font-bold text-4xl md:text-5xl text-agro-dark block">24/7</span>
                <p className="mt-2 text-agro-dark font-bold uppercase tracking-wide text-sm">{t.benefits.stats.avail}</p>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};