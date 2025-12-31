import React from 'react';
import { Map, Zap, Sprout, ScanEye, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../LanguageContext';

export const Services: React.FC = () => {
  const { t } = useLanguage();

  const servicesData = [
    { icon: <Map className="w-10 h-10" />, color: "from-blue-500 to-cyan-400" },
    { icon: <Zap className="w-10 h-10" />, color: "from-green-500 to-emerald-400" },
    { icon: <ScanEye className="w-10 h-10" />, color: "from-purple-500 to-indigo-400" },
    { icon: <Sprout className="w-10 h-10" />, color: "from-amber-500 to-orange-400" }
  ];

  return (
    <section id="servicos" className="py-28 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <Reveal width="100%">
            <h2 className="text-agro-secondary font-bold tracking-widest uppercase mb-2">{t.services.tag}</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-agro-surface">
              {t.services.title}
            </h3>
          </Reveal>
          <Reveal delay={200}>
             <p className="text-gray-500 max-w-md text-right md:text-left">
               {t.services.subtitle}
             </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.services.items.map((service: any, index: number) => (
            <Reveal key={index} delay={index * 100}>
              <div className="group h-full bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${servicesData[index].color}`}></div>
                <div className={`absolute inset-0 bg-gradient-to-br ${servicesData[index].color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${servicesData[index].color} flex items-center justify-center text-white mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-500`}>
                  {servicesData[index].icon}
                </div>
                
                <h4 className="text-xl font-bold font-display text-gray-900 mb-4 group-hover:text-agro-dark transition-colors">
                  {service.title}
                </h4>
                
                <p className="text-gray-500 leading-relaxed mb-6 text-sm">
                  {service.desc}
                </p>

                <div className="flex items-center gap-2 text-sm font-bold text-gray-400 group-hover:text-agro-primary transition-colors cursor-pointer uppercase tracking-wider">
                  {t.services.learn_more} <ArrowUpRight size={16} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};