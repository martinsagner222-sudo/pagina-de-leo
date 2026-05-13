/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Car, 
  CheckCircle2, 
  Droplets, 
  Focus, 
  ShieldCheck, 
  Sparkles, 
  Wind,
  Phone,
  ArrowRight,
  MapPin
} from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5538999040245";

const WhatsAppIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function App() {
  const services = [
    {
      title: "Lavagem Completa",
      desc: "Limpeza externa e interna para renovar o veículo",
      icon: <Droplets className="w-6 h-6 text-brand-blue" />,
    },
    {
      title: "Limpeza Detalhada",
      desc: "Cuidado minucioso nos detalhes e acabamentos",
      icon: <Focus className="w-6 h-6 text-brand-blue" />,
    },
    {
      title: "Limpeza de Banco",
      desc: "Higienização interna e remoção de sujeiras",
      icon: <CheckCircle2 className="w-6 h-6 text-brand-blue" />,
    },
    {
      title: "Lavagem de Motor",
      desc: "Limpeza cuidadosa para conservação",
      icon: <Wind className="w-6 h-6 text-brand-blue" />,
    },
    {
      title: "Remoção de Chuva Ácida",
      desc: "Redução de manchas na pintura e vidros",
      icon: <Sparkles className="w-6 h-6 text-brand-blue" />,
    },
    {
      title: "Revitalização",
      desc: "Recuperação de brilho e aparência",
      icon: <ShieldCheck className="w-6 h-6 text-brand-blue" />,
    },
    {
      title: "Lavagem de Moto",
      desc: "Simples e detalhada",
      icon: <Car className="w-6 h-6 text-brand-blue" />,
    },
  ];

  return (
    <div className="min-h-screen font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 relative">
              <img 
                src="https://i.imgur.com/gNFFrQP.png" 
                alt="Logo Conexão Brilhocar" 
                className="w-full h-full object-contain rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display font-bold text-xl tracking-tight uppercase">
              Conexão <span className="text-brand-blue">Brilhocar</span>
            </span>
          </div>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-brand-blue hover:bg-brand-blue/80 px-5 py-2.5 rounded-full font-medium transition-all group shadow-[0_0_20px_var(--color-brand-blue-glow)]"
          >
            Orçamento Express
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center py-24 md:py-0 overflow-hidden">
        {/* Background Image 1 - Direct Link: https://i.imgur.com/5HvbRAg.jpeg */}
        <div className="absolute inset-0 z-0 bg-neutral-900">
          <div className="absolute inset-0 bg-hero-overlay z-10" />
          <img
            src="https://i.imgur.com/5HvbRAg.jpeg"
            alt="Conexão Brilhocar Hero"
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-sm font-semibold mb-6 tracking-wide uppercase">
              Estética Automotiva Premium
            </span>
            <h1 className="font-display text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
              Seu carro não precisa só de lavagem… <br />
              <span className="text-brand-blue text-glow">precisa de respeito.</span>
            </h1>
            <p className="text-gray-400 text-lg lg:text-xl mb-10 max-w-xl leading-relaxed">
              Na Conexão Brilhocar, cada detalhe é tratado com precisão para entregar um resultado que chama atenção na rua.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-brand-blue hover:bg-brand-blue/80 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_40px_var(--color-brand-blue-glow)] hover:scale-105 active:scale-95"
              >
                <WhatsAppIcon className="w-6 h-6" />
                👉 Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-black relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-brand-blue/20 blur-3xl opacity-30 rounded-full" />
              {/* Image 2 - Direct Link: https://i.imgur.com/w3XEzKv.jpeg */}
              <div className="relative z-10 w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-neutral-900 group">
                <img
                  src="https://i.imgur.com/w3XEzKv.jpeg"
                  alt="Trabalho Conexão Brilhocar"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
            
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-4xl lg:text-5xl font-bold">SOBRE NÓS</h2>
                <div className="h-1 w-20 bg-brand-blue rounded-full" />
              </div>
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                <p>
                  A <span className="text-white font-semibold">Conexão Brilhocar</span> nasceu com um propósito: elevar o padrão da estética automotiva.
                </p>
                <p>
                  Aqui, não é apenas sobre lavar… é sobre transformar e cuidar de cada detalhe. Nosso compromisso é com a excelência técnica e a paixão pelo que fazemos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl lg:text-5xl font-bold mb-6">NOSSOS SERVIÇOS</h2>
            <p className="text-gray-400 text-lg">
              Soluções completas para manter seu veículo sempre novo e protegido.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-10 rounded-3xl hover:bg-white/10 transition-colors group"
              >
                <div className="w-14 h-14 bg-brand-blue/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-black overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-brand-blue/10 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl lg:text-6xl font-bold mb-8">
              Seu veículo pode parecer <br className="hidden md:block" />
              <span className="text-brand-blue">novo de novo.</span>
            </h2>
            <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto">
              Fale agora com a Conexão Brilhocar e agende sua transformação.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-brand-blue hover:bg-brand-blue/80 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all shadow-[0_0_50px_var(--color-brand-blue-glow)] hover:scale-105 active:scale-95"
            >
              <WhatsAppIcon className="w-6 h-6" />
              Agendar Agora
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img 
              src="https://i.imgur.com/gNFFrQP.png" 
              alt="Logo Conexão Brilhocar" 
              className="w-8 h-8 object-contain rounded-full"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-bold text-lg tracking-tight uppercase">
              Conexão Brilhocar
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 Conexão Brilhocar. Todos os direitos reservados.
          </p>
          <div className="flex flex-col items-center md:items-end gap-2">
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <MapPin className="w-4 h-4 text-brand-blue" />
              <span>Avenida JK, saída para reserva indígena</span>
            </div>
            <div className="flex gap-6">
               <a href={WHATSAPP_LINK} className="text-gray-400 hover:text-brand-blue transition-colors">
                 <Phone className="w-5 h-5" />
               </a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Fixed Button */}
      <motion.a
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-transform"
      >
        <WhatsAppIcon className="w-8 h-8" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-white/20"></span>
        </span>
      </motion.a>
    </div>
  );
}
