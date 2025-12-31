import React, { useState, useEffect } from 'react';
import { Menu, X, Drone, ArrowRight } from 'lucide-react';
import { NavItem } from '../types';
import { useLanguage } from '../LanguageContext';

const navItems: NavItem[] = [
  { label: 'nav.home', href: '#inicio' },
  { label: 'nav.tech', href: '#frota' },
  { label: 'nav.services', href: '#servicos' },
  { label: 'nav.process', href: '#processo' },
  { label: 'nav.impact', href: '#impacto' },
  { label: 'nav.contact', href: '#contato' },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-agro-surface/90 backdrop-blur-md py-2 border-white/10 shadow-2xl' 
          : 'bg-transparent py-6 border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={() => window.location.href = '#'}>
            <div className="bg-gradient-to-br from-agro-primary to-agro-secondary p-2.5 rounded-lg shadow-lg group-hover:shadow-agro-primary/50 transition-all duration-300">
               <Drone className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-wider text-white leading-none">
                AGRO<span className="text-agro-primary">DRONE</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 group-hover:text-agro-gold transition-colors">
                Enterprise
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-medium text-sm uppercase tracking-wide text-gray-300 hover:text-white transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-agro-primary after:transition-all hover:after:w-full"
              >
                {t.nav[item.label.split('.')[1]]}
              </a>
            ))}

            {/* Language Switcher */}
            <div className="flex items-center gap-2 border-l border-white/20 pl-4">
              <button 
                onClick={() => setLanguage('pt')}
                className={`w-6 h-6 rounded-full overflow-hidden transition-all ${language === 'pt' ? 'ring-2 ring-agro-primary scale-110' : 'opacity-50 hover:opacity-100'}`}
              >
                <img src="https://flagcdn.com/w40/br.png" alt="Português" className="w-full h-full object-cover" />
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={`w-6 h-6 rounded-full overflow-hidden transition-all ${language === 'en' ? 'ring-2 ring-agro-primary scale-110' : 'opacity-50 hover:opacity-100'}`}
              >
                <img src="https://flagcdn.com/w40/us.png" alt="English" className="w-full h-full object-cover" />
              </button>
            </div>
            
            <a 
              href="#contato"
              className="ml-2 px-5 py-2.5 bg-agro-primary hover:bg-white hover:text-agro-dark text-agro-dark font-bold text-sm rounded transition-all duration-300 flex items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            >
              {t.nav.quote} <ArrowRight size={16} />
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             <div className="flex items-center gap-2">
              <button onClick={() => setLanguage('pt')} className={`w-5 h-5 rounded-full overflow-hidden ${language === 'pt' ? 'ring-1 ring-agro-primary' : 'opacity-50'}`}>
                <img src="https://flagcdn.com/br.svg" alt="PT" />
              </button>
              <button onClick={() => setLanguage('en')} className={`w-5 h-5 rounded-full overflow-hidden ${language === 'en' ? 'ring-1 ring-agro-primary' : 'opacity-50'}`}>
                <img src="https://flagcdn.com/us.svg" alt="EN" />
              </button>
            </div>
            <button
              onClick={toggleMenu}
              className="text-white focus:outline-none p-2"
              aria-label="Menu Principal"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <div className={`md:hidden absolute w-full bg-agro-surface border-b border-white/10 transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-bold text-gray-300 hover:text-agro-primary hover:bg-white/5 rounded-md transition-colors border-b border-white/5"
            >
              {t.nav[item.label.split('.')[1]]}
            </a>
          ))}
          <a 
            href="#contato"
            onClick={() => setIsOpen(false)}
            className="block mt-4 text-center px-3 py-4 bg-agro-primary text-agro-dark font-bold rounded-md"
          >
            {t.nav.quote}
          </a>
        </div>
      </div>
    </header>
  );
};