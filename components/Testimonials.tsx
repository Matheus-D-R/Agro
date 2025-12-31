import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Reveal } from './Reveal';
import { useLanguage } from '../LanguageContext';

export const Testimonials: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <h2 className="text-agro-primary font-bold tracking-widest uppercase mb-2">{t.testimonials.tag}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900">
              {t.testimonials.title}
            </h3>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.items.map((item: any, idx: number) => (
            <Reveal key={idx} delay={idx * 150} direction="up">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative hover:shadow-xl transition-shadow duration-300">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-agro-primary/20" />
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic leading-relaxed">"{item.text}"</p>
                <div>
                  <h5 className="font-bold text-gray-900">Client</h5>
                  <p className="text-xs text-agro-primary font-bold uppercase">{item.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};