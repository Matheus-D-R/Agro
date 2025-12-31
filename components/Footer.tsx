import React from 'react';
import { Drone, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-agro-surface text-gray-300 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-agro-primary p-2 rounded">
                 <Drone className="h-6 w-6 text-agro-surface" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-white">
                AGRO<span className="text-agro-primary">DRONE</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              {t.footer.desc}
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agro-primary hover:text-agro-surface transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-agro-secondary hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t.footer.nav}</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#inicio" className="hover:text-agro-primary transition-colors">{t.nav.home}</a></li>
              <li><a href="#frota" className="hover:text-agro-primary transition-colors">{t.nav.tech}</a></li>
              <li><a href="#servicos" className="hover:text-agro-primary transition-colors">{t.nav.services}</a></li>
              <li><a href="#contato" className="hover:text-agro-primary transition-colors">{t.nav.quote}</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t.nav.services}</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-agro-secondary transition-colors">Smart Spraying</a></li>
              <li><a href="#" className="hover:text-agro-secondary transition-colors">NDVI Mapping</a></li>
              <li><a href="#" className="hover:text-agro-secondary transition-colors">Stand Count</a></li>
              <li><a href="#" className="hover:text-agro-secondary transition-colors">Solid Spreading</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">{t.footer.contact}</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-agro-gold shrink-0 mt-1" size={18} />
                <span>Av. Prestes Maia, 2500<br/>Votuporanga - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-agro-gold shrink-0" size={18} />
                <span>(18) 99986-8686</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-agro-gold shrink-0" size={18} />
                <span>contato@agrodrone.com.br</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} AgroDrone Votuporanga. {t.footer.rights}</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Privacy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};