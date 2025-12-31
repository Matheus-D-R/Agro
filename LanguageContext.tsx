import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: any;
}

const translations = {
  pt: {
    nav: {
      home: 'Início',
      tech: 'Tecnologia',
      services: 'Serviços',
      process: 'Processo',
      contact: 'Contato',
      quote: 'Orçamento',
      impact: 'Impacto'
    },
    hero: {
      tag: 'Líder em Tecnologia Agrícola',
      title1: 'O Futuro da Sua',
      title2: 'Colheita é Agora',
      desc: 'Soluções empresariais com drones de alta capacidade. Unimos a precisão do Mapeamento 4D com a eficiência da Pulverização Inteligente.',
      cta_primary: 'Falar com Especialista',
      cta_secondary: 'Conhecer Frota',
      badges: ['Atendimento Regional', 'Pilotos Certificados', 'Relatórios em 24h']
    },
    partners: {
      label: 'Parceiros e Clientes que Confiam'
    },
    services: {
      tag: 'Soluções 360º',
      title: 'Serviços Especializados',
      subtitle: 'Tecnologia de ponta a ponta para maximizar cada hectare da sua propriedade.',
      items: [
        { title: "Mapeamento 4D", desc: "Cartografia de alta precisão com modelos digitais de terreno e superfície." },
        { title: "Pulverização Inteligente", desc: "Aplicação aérea de defensivos com taxa variável e ultra precisão." },
        { title: "Monitoramento NDVI", desc: "Câmeras multiespectrais que revelam a saúde da planta antes dos sintomas visíveis." },
        { title: "Sementes e Adubação", desc: "Dispersão aérea de sementes e granulados com uniformidade garantida." }
      ],
      learn_more: 'Saiba Mais'
    },
    fleet: {
      tag: 'Engenharia de Ponta',
      title: 'Frota Operacional',
      desc: 'Equipamentos selecionados estrategicamente para cobrir todas as demandas do agronegócio moderno.',
      specs: { cap: 'Capacidade', eff: 'Eficiência', rad: 'Radar', cam: 'Sensor', aut: 'Autonomia', prec: 'Precisão', pay: 'Carga', cov: 'Cobertura' },
      drones: [
        { 
          model: 'DJI AGRAS T100',
          cat: 'Flagship Sprayer', 
          desc: 'Escolhemos o DJI Agras T100 por ser um dos drones agrícolas mais avançados do mercado. Ele oferece alta capacidade de carga, extrema precisão na pulverização e tecnologia de ponta para grandes áreas agrícolas. Sua automação inteligente garante eficiência, redução de desperdícios e máxima produtividade no campo.' 
        },
        { 
          model: 'DJI AGRAS T30',
          cat: 'Heavy Duty', 
          desc: 'O DJI Agras T30 foi escolhido por unir potência, confiabilidade e excelente custo-benefício. Ideal para médias e grandes propriedades, ele permite pulverização uniforme, operação segura e alta velocidade de trabalho, garantindo aplicações precisas mesmo em terrenos irregulares.' 
        },
        { 
          model: 'DJI AGRAS T25P',
          cat: 'Agile Sprayer', 
          desc: 'Optamos pelo DJI Agras T25P por sua versatilidade e eficiência operacional. É um drone compacto, porém extremamente robusto, perfeito para áreas menores ou aplicações específicas. Sua tecnologia garante pulverizações precisas e economia de insumos, mantendo alto padrão de qualidade.' 
        },
        { 
          model: 'EFT E410P',
          cat: 'Spot Sprayer', 
          desc: 'O EFT E410P foi escolhido para atender pequenas áreas e operações mais pontuais. Ele se destaca pela praticidade, fácil transporte e excelente precisão em pulverizações localizadas, sendo ideal para produtores que buscam tecnologia acessível sem abrir mão da eficiência.' 
        },
        { 
          model: 'HEAVY LIFT HEX',
          cat: 'Multi-Sensor Platform', 
          desc: 'Escolhemos o Heavy Lift Hexacopter por sua alta capacidade de carga e estabilidade em voo. Ele permite o uso de sensores avançados, como câmeras multiespectrais e térmicas, garantindo mapeamentos detalhados, diagnósticos precisos da lavoura e suporte estratégico na tomada de decisões.' 
        },
        { 
          model: 'VISION AERIAL SYSTEM',
          cat: 'Topography Unit', 
          desc: 'O Vision Aerial Mapping Drone System foi selecionado por sua precisão profissional em mapeamento e topografia agrícola. Ele entrega imagens de alta resolução, ortomosaicos detalhados e dados confiáveis para planejamento agrícola, irrigação e análise de produtividade.' 
        }
      ]
    },
    process: {
      tag: 'Como Trabalhamos',
      title: 'Do Contato à Colheita',
      steps: [
        { title: "1. Diagnóstico", desc: "Conversamos para entender sua necessidade." },
        { title: "2. Planejamento", desc: "Definimos o plano de voo e estratégia." },
        { title: "3. Execução", desc: "Pilotos certificados realizam o serviço." },
        { title: "4. Resultado", desc: "Entrega de relatórios e conclusão." }
      ]
    },
    impact: {
      tag: 'ESG & Sustentabilidade',
      title: 'Eficiência Comparativa',
      desc: 'Compare o método tradicional com a tecnologia AgroDrone. Menos custos, mais resultados.',
      labels: ['Economia de Água', 'Redução de Carbono', 'Precisão de Alvo', 'Custo Operacional'],
      traditional: 'Tradicional',
      drone: 'Com Drone'
    },
    benefits: {
      tag: 'Por que contratar?',
      title1: 'Tecnologia que gera',
      title2: 'Economia e Lucro',
      desc: 'A agricultura moderna não aceita mais desperdícios. Aplique no lugar certo, na hora certa.',
      items: [
        "Maior produtividade por hectare",
        "Redução drástica no desperdício",
        "Zero compactação do solo",
        "Economia de água na aplicação",
        "Operação segura e rápida",
        "Relatórios detalhados pós-voo"
      ],
      stats: { accuracy: 'Precisão', savings: 'Economia', usage: 'Aproveitamento', avail: 'Disponibilidade' }
    },
    testimonials: {
      tag: 'Depoimentos',
      title: 'Quem usa, aprova',
      items: [
        { text: "A precisão da pulverização com drone me economizou cerca de 30% em defensivos.", role: "Produtor de Cana" },
        { text: "O mapeamento aéreo me deu uma visão que eu nunca tive da fazenda.", role: "Engenheiro Agrônomo" },
        { text: "Rápido e eficiente. Não amassou nada da soja e aplicou exatamente onde precisava.", role: "Grãos" }
      ]
    },
    contact: {
      tag: 'Fale Conosco',
      title: 'Pronto para evoluir?',
      desc: 'Nossa equipe está pronta para montar um plano de ação personalizado.',
      commercial: 'Comercial',
      base: 'Base Operacional',
      form: {
        title: 'Solicitação Rápida',
        name: 'Nome Completo',
        city: 'Cidade / Estado',
        service: 'Serviço Desejado',
        msg: 'Detalhes',
        btn: 'Iniciar Conversa no WhatsApp'
      }
    },
    footer: {
      desc: 'Transformando o agronegócio através da tecnologia.',
      nav: 'Navegação',
      contact: 'Contato',
      rights: 'Todos os direitos reservados.'
    }
  },
  en: {
    nav: {
      home: 'Home',
      tech: 'Technology',
      services: 'Services',
      process: 'Process',
      contact: 'Contact',
      quote: 'Get Quote',
      impact: 'Impact'
    },
    hero: {
      tag: 'Leader in AgTech',
      title1: 'The Future of Your',
      title2: 'Harvest is Now',
      desc: 'Enterprise solutions with high-capacity drones. Combining 4D Mapping precision with Intelligent Spraying efficiency.',
      cta_primary: 'Talk to Expert',
      cta_secondary: 'View Fleet',
      badges: ['Regional Service', 'Certified Pilots', '24h Reports']
    },
    partners: {
      label: 'Trusted by Partners & Clients'
    },
    services: {
      tag: '360º Solutions',
      title: 'Specialized Services',
      subtitle: 'End-to-end technology to maximize every acre of your property.',
      items: [
        { title: "4D Mapping", desc: "High-precision cartography with digital terrain and surface models." },
        { title: "Smart Spraying", desc: "Aerial application with variable rate and ultra precision." },
        { title: "NDVI Monitoring", desc: "Multispectral cameras revealing plant health before visible symptoms." },
        { title: "Seeding & Spreading", desc: "Aerial dispersion of seeds and granules with guaranteed uniformity." }
      ],
      learn_more: 'Learn More'
    },
    fleet: {
      tag: 'High-End Engineering',
      title: 'Operational Fleet',
      desc: 'Strategically selected equipment to cover all demands of modern agribusiness.',
      specs: { cap: 'Capacity', eff: 'Efficiency', rad: 'Radar', cam: 'Sensor', aut: 'Autonomy', prec: 'Precision', pay: 'Payload', cov: 'Coverage' },
      drones: [
        { 
          model: 'DJI AGRAS T100',
          cat: 'Flagship Sprayer', 
          desc: 'We chose the DJI Agras T100 as one of the most advanced agricultural drones on the market. It offers high payload capacity, extreme spraying precision, and cutting-edge technology for large agricultural areas. Its intelligent automation ensures efficiency, waste reduction, and maximum productivity.' 
        },
        { 
          model: 'DJI AGRAS T30',
          cat: 'Heavy Duty', 
          desc: 'The DJI Agras T30 was chosen for combining power, reliability, and excellent cost-effectiveness. Ideal for medium to large properties, it allows uniform spraying, safe operation, and high working speed, ensuring precise applications even on irregular terrain.' 
        },
        { 
          model: 'DJI AGRAS T25P',
          cat: 'Agile Sprayer', 
          desc: 'We opted for the DJI Agras T25P for its versatility and operational efficiency. It is a compact yet extremely robust drone, perfect for smaller areas or specific applications. Its technology ensures precise spraying and input savings while maintaining high quality standards.' 
        },
        { 
          model: 'EFT E410P',
          cat: 'Spot Sprayer', 
          desc: 'The EFT E410P was selected to serve small areas and punctual operations. It stands out for its practicality, easy transport, and excellent precision in localized spraying, making it ideal for producers seeking accessible technology without compromising efficiency.' 
        },
        { 
          model: 'HEAVY LIFT HEX',
          cat: 'Multi-Sensor Platform', 
          desc: 'We chose the Heavy Lift Hexacopter for its high payload capacity and flight stability. It allows the use of advanced sensors, such as multispectral and thermal cameras, ensuring detailed mapping, precise crop diagnostics, and strategic decision support.' 
        },
        { 
          model: 'VISION AERIAL SYSTEM',
          cat: 'Topography Unit', 
          desc: 'The Vision Aerial Mapping Drone System was selected for professional precision in agricultural mapping and topography. It delivers high-resolution images, detailed orthomosaics, and reliable data for agricultural planning, irrigation, and productivity analysis.' 
        }
      ]
    },
    process: {
      tag: 'How We Work',
      title: 'From Contact to Harvest',
      steps: [
        { title: "1. Diagnosis", desc: "We discuss to understand your needs." },
        { title: "2. Planning", desc: "We define the flight plan and strategy." },
        { title: "3. Execution", desc: "Certified pilots perform the service." },
        { title: "4. Result", desc: "Report delivery and completion." }
      ]
    },
    impact: {
      tag: 'ESG & Sustainability',
      title: 'Comparative Efficiency',
      desc: 'Compare traditional methods with AgroDrone technology. Lower costs, better results.',
      labels: ['Water Savings', 'Carbon Reduction', 'Target Precision', 'Operational Cost'],
      traditional: 'Traditional',
      drone: 'With Drone'
    },
    benefits: {
      tag: 'Why Choose Us?',
      title1: 'Technology generating',
      title2: 'Savings & Profit',
      desc: 'Modern agriculture accepts no waste. Apply in the right place, at the right time.',
      items: [
        "Higher productivity per hectare",
        "Drastic reduction in waste",
        "Zero soil compaction",
        "Water savings in application",
        "Safe and fast operation",
        "Detailed post-flight reports"
      ],
      stats: { accuracy: 'Accuracy', savings: 'Savings', usage: 'Usage', avail: 'Availability' }
    },
    testimonials: {
      tag: 'Testimonials',
      title: 'Approved by Users',
      items: [
        { text: "Drone spraying precision saved me about 30% in chemicals.", role: "Sugarcane Producer" },
        { text: "Aerial mapping gave me a view of the farm I never had before.", role: "Agronomist Engineer" },
        { text: "Fast and efficient. Didn't crush any soy and applied exactly where needed.", role: "Grains Producer" }
      ]
    },
    contact: {
      tag: 'Contact Us',
      title: 'Ready to Evolve?',
      desc: 'Our team is ready to build a personalized action plan.',
      commercial: 'Commercial',
      base: 'Operational Base',
      form: {
        title: 'Quick Request',
        name: 'Full Name',
        city: 'City / State',
        service: 'Desired Service',
        msg: 'Details',
        btn: 'Start WhatsApp Chat'
      }
    },
    footer: {
      desc: 'Transforming agribusiness through technology.',
      nav: 'Navigation',
      contact: 'Contact',
      rights: 'All rights reserved.'
    }
  }
};

const LanguageContext = createContext<LanguageContextType>({
  language: 'pt',
  setLanguage: () => {},
  t: translations.pt,
});

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);