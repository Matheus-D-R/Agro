import React, { useState } from 'react';
import { Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { ServiceType } from '../types';
import { Reveal } from './Reveal';
import { useLanguage } from '../LanguageContext';

export const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    service: ServiceType.PULVERIZACAO,
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneNumber = "5518999868686";
    const text = `*AgroDrone Inquiry*%0A%0A*Name:* ${formData.name}%0A*City:* ${formData.city}%0A*Service:* ${formData.service}%0A*Details:* ${formData.message}`;
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contato" className="py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50 skew-x-12 transform translate-x-1/4 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <div className="flex flex-col justify-center">
            <Reveal>
              <h2 className="text-agro-secondary font-bold tracking-widest uppercase mb-2">{t.contact.tag}</h2>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-agro-surface mb-6">
                {t.contact.title}
              </h3>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                {t.contact.desc}
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 bg-agro-primary/10 rounded-xl flex items-center justify-center text-agro-primary group-hover:bg-agro-primary group-hover:text-white transition-all duration-300 shadow-sm">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wide font-bold">{t.contact.commercial}</p>
                    <p className="text-2xl font-bold text-gray-800">(18) 99986-8686</p>
                    <p className="text-sm text-agro-primary">WhatsApp Available</p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="w-14 h-14 bg-agro-secondary/10 rounded-xl flex items-center justify-center text-agro-secondary group-hover:bg-agro-secondary group-hover:text-white transition-all duration-300 shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 uppercase tracking-wide font-bold">{t.contact.base}</p>
                    <p className="text-xl font-bold text-gray-800">Votuporanga - SP</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form Side */}
          <div>
            <Reveal delay={200} direction="left">
              <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                <h3 className="text-2xl font-display font-bold text-gray-800 mb-6 flex items-center gap-2">
                  <MessageCircle className="text-agro-primary" /> {t.contact.form.title}
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">{t.contact.form.name}</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-agro-primary focus:border-transparent outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">{t.contact.form.city}</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-agro-primary focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">{t.contact.form.service}</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-agro-primary focus:border-transparent outline-none transition-all appearance-none text-gray-700 font-medium"
                    >
                      {Object.values(ServiceType).map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-gray-400 uppercase mb-1 ml-1">{t.contact.form.msg}</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-agro-primary focus:border-transparent outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-green-600/30 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    {t.contact.form.btn}
                  </button>
                </form>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};