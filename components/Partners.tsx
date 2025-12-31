import React from 'react';
import { useLanguage } from '../LanguageContext';

const partners = [
  "AgroTech Brasil", "Fazendas Unidas", "Cooperativa Norte", 
  "Raízes S.A.", "Safra Forte", "Grãos do Futuro", 
  "BioCampo", "Terra Fértil"
];

export const Partners: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="py-10 bg-agro-surface border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <p className="text-gray-500 text-sm font-bold tracking-widest uppercase">{t.partners.label}</p>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-agro-surface to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-agro-surface to-transparent z-10"></div>
        
        <div className="flex animate-scroll w-[200%]">
          {[...partners, ...partners].map((partner, index) => (
            <div key={index} className="flex-shrink-0 w-[12.5%] flex justify-center items-center px-4">
              <span className="text-2xl font-display font-bold text-gray-700 hover:text-agro-secondary transition-colors cursor-default whitespace-nowrap">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};