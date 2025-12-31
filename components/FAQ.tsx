import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../LanguageContext';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal width="100%">
          <div className="text-center mb-12">
            <h2 className="text-agro-primary font-bold tracking-widest uppercase mb-2">{t.faq.tag}</h2>
            <h3 className="text-3xl font-display font-bold text-gray-900">
              {t.faq.title}
            </h3>
          </div>
        
          <div className="space-y-4">
            {t.faq.items.map((faq: any, index: number) => (
              <div 
                key={index} 
                className={`border rounded-lg transition-all duration-300 ${openIndex === index ? 'border-agro-primary bg-agro-light/10' : 'border-gray-200 hover:border-agro-primary/50'}`}
              >
                <button
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className={`font-bold text-lg ${openIndex === index ? 'text-agro-primary' : 'text-gray-700'}`}>
                    {faq.q}
                  </span>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-agro-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-400" />
                  )}
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};