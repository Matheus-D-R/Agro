import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Partners } from './components/Partners';
import { Fleet } from './components/Fleet';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Benefits } from './components/Benefits';
import { Impact } from './components/Impact';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LanguageProvider } from './LanguageContext';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="font-sans text-gray-900 bg-white selection:bg-agro-primary selection:text-white">
        <Header />
        <main>
          <Hero />
          <Partners />
          <Services />
          <Fleet />
          
          <div id="processo">
            <Process />
          </div>
          
          <Benefits />
          <Impact />
          <Testimonials />
          {/* FAQ Removed as requested */}
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default App;