import React from 'react';
import { Reveal } from './Reveal';
import { Scale, Gauge, Wifi, Box, Camera, Maximize, Cpu, Crosshair, Zap, Activity } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const Fleet: React.FC = () => {
  const { t } = useLanguage();

  const dronesData = [
    {
      specs: [
        { icon: <Scale size={16} />, labelKey: "cap", value: "80-100 L" },
        { icon: <Gauge size={16} />, labelKey: "eff", value: "32 Ha/h" },
        { icon: <Wifi size={16} />, labelKey: "rad", value: "Active Phased" },
      ],
      bgIcon: <Crosshair className="w-full h-full text-white/5" strokeWidth={0.5} />
    },
    {
      specs: [
        { icon: <Scale size={16} />, labelKey: "cap", value: "30 L" },
        { icon: <Gauge size={16} />, labelKey: "eff", value: "16 Ha/h" },
        { icon: <Wifi size={16} />, labelKey: "rad", value: "Spherical" },
      ],
      bgIcon: <Cpu className="w-full h-full text-white/5" strokeWidth={0.5} />
    },
    {
      specs: [
        { icon: <Scale size={16} />, labelKey: "cap", value: "25 L" },
        { icon: <Gauge size={16} />, labelKey: "eff", value: "12 Ha/h" },
        { icon: <Maximize size={16} />, labelKey: "cov", value: "Variable" },
      ],
      bgIcon: <Zap className="w-full h-full text-white/5" strokeWidth={0.5} />
    },
    {
      specs: [
        { icon: <Scale size={16} />, labelKey: "cap", value: "10 L" },
        { icon: <Gauge size={16} />, labelKey: "eff", value: "6 Ha/h" },
        { icon: <Box size={16} />, labelKey: "prec", value: "Spot Spray" },
      ],
      bgIcon: <Box className="w-full h-full text-white/5" strokeWidth={0.5} />
    },
    {
      specs: [
        { icon: <Box size={16} />, labelKey: "pay", value: "15 KG" },
        { icon: <Wifi size={16} />, labelKey: "aut", value: "45 Min" },
        { icon: <Camera size={16} />, labelKey: "cam", value: "Multi-Sensor" },
      ],
      bgIcon: <Activity className="w-full h-full text-white/5" strokeWidth={0.5} />
    },
    {
      specs: [
        { icon: <Camera size={16} />, labelKey: "cam", value: "61 MP" },
        { icon: <Wifi size={16} />, labelKey: "prec", value: "1cm/px" },
        { icon: <Gauge size={16} />, labelKey: "aut", value: "55 Min" },
      ],
      bgIcon: <Camera className="w-full h-full text-white/5" strokeWidth={0.5} />
    }
  ];

  return (
    <section id="frota" className="py-24 bg-agro-dark relative overflow-hidden">
      {/* Abstract Tech Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-agro-surface/80 to-agro-dark pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal width="100%">
          <div className="text-center mb-16">
            <h2 className="text-agro-primary font-bold tracking-[0.3em] uppercase mb-4 text-sm border-b border-agro-primary/20 inline-block pb-2">{t.fleet.tag}</h2>
            <h3 className="text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight">
              {t.fleet.title}
            </h3>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto font-mono text-sm">
              {t.fleet.desc}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.fleet.drones.map((drone: any, idx: number) => (
            <Reveal key={idx} delay={idx * 150} direction="up">
              <div className="relative bg-white/5 border border-white/10 p-8 h-full group hover:bg-white/10 transition-all duration-500 overflow-hidden rounded-sm hover:border-agro-primary/50">
                
                {/* Glowing Corner Accents */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-agro-gold opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-agro-gold opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-agro-gold opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-agro-gold opacity-50 group-hover:opacity-100 transition-opacity"></div>

                {/* Top Scan Line */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-agro-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                {/* Background Large Icon Watermark */}
                <div className="absolute -right-6 -bottom-6 w-40 h-40 opacity-10 group-hover:opacity-20 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-12">
                  {dronesData[idx].bgIcon}
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-4">
                    <span className="inline-block px-2 py-1 bg-agro-primary/10 border border-agro-primary/20 text-agro-primary text-[10px] font-bold uppercase tracking-wider rounded-sm mb-2">
                       {drone.cat}
                    </span>
                    <h4 className="text-2xl font-display font-black text-white uppercase tracking-wide group-hover:text-agro-gold transition-colors">
                      {drone.model}
                    </h4>
                  </div>

                  {/* Technical Specs Grid */}
                  <div className="grid grid-cols-3 gap-2 mb-6 border-y border-white/5 py-4 bg-black/20 -mx-8 px-8">
                     {dronesData[idx].specs.map((spec: any, i: number) => (
                      <div key={i} className="text-center">
                        <p className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">{t.fleet.specs[spec.labelKey]}</p>
                        <p className="text-sm font-bold text-white font-mono">{spec.value}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed font-light mb-4">
                    {drone.desc}
                  </p>

                  <div className="mt-auto pt-4 flex items-center gap-2 text-agro-primary text-xs font-bold uppercase tracking-widest cursor-pointer opacity-70 group-hover:opacity-100 transition-opacity">
                    <div className="w-2 h-2 bg-agro-primary rounded-full animate-pulse"></div>
                    System Operational
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};