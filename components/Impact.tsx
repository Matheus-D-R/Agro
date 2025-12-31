import React from 'react';
import { Reveal } from './Reveal';
import { useLanguage } from '../LanguageContext';
import { BarChart3, Droplets, Leaf, TrendingDown } from 'lucide-react';

export const Impact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="impacto" className="py-24 bg-agro-surface relative overflow-hidden border-t border-white/5">
      {/* Background Tech Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Side */}
          <div className="lg:w-1/2">
            <Reveal direction="left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-agro-gold/10 text-agro-gold text-xs font-bold uppercase tracking-widest mb-4 border border-agro-gold/20">
                <Leaf size={14} /> {t.impact.tag}
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                {t.impact.title}
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                {t.impact.desc}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 rounded-lg border border-white/5 hover:border-agro-primary/30 transition-colors">
                  <Droplets className="text-blue-400 mb-2" size={24} />
                  <div className="text-2xl font-bold text-white">90%</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">{t.impact.labels[0]}</div>
                </div>
                <div className="p-4 bg-white/5 rounded-lg border border-white/5 hover:border-agro-primary/30 transition-colors">
                  <Leaf className="text-green-400 mb-2" size={24} />
                  <div className="text-2xl font-bold text-white">-30%</div>
                  <div className="text-xs text-gray-400 uppercase tracking-wide">{t.impact.labels[1]}</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Graph Side */}
          <div className="lg:w-1/2 w-full">
            <Reveal direction="right">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl relative">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <BarChart3 size={100} textAnchor="start" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-8 border-b border-white/10 pb-4">
                   AgroDrone Analytics
                </h3>

                <div className="space-y-8">
                  {/* Bar 1 */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300">{t.impact.labels[2]} (Target Precision)</span>
                      <span className="text-agro-primary font-bold">98%</span>
                    </div>
                    <div className="h-4 bg-gray-700 rounded-full overflow-hidden flex">
                      <div className="h-full bg-agro-primary w-[98%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                       <div className="w-2 h-2 rounded-full bg-gray-600"></div> {t.impact.traditional}: 65%
                    </div>
                  </div>

                  {/* Bar 2 */}
                  <div>
                     <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300">{t.impact.labels[3]} (Cost Efficiency)</span>
                      <span className="text-agro-gold font-bold">High</span>
                    </div>
                    <div className="relative pt-6">
                       {/* Comparison Bars */}
                       <div className="flex items-end gap-4 h-32 border-b border-gray-600 pb-1">
                          <div className="w-1/2 bg-gray-700 h-[80%] rounded-t-lg relative group">
                             <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-400">{t.impact.traditional}</span>
                          </div>
                          <div className="w-1/2 bg-gradient-to-t from-agro-gold to-yellow-300 h-[40%] rounded-t-lg relative group shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                             <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-agro-gold text-agro-dark text-xs font-bold px-2 py-1 rounded">
                               -40% Cost
                             </div>
                             <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold text-agro-dark">{t.impact.drone}</span>
                          </div>
                       </div>
                    </div>
                  </div>

                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};