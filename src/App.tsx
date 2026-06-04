import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Droplet, Sparkles, MessageCircle, MapPin, Star,
  Syringe, Zap, Heart, Instagram, Facebook, Menu, X, LocateFixed, Clock, Map
} from 'lucide-react';

const WA_LINK = "https://wa.me/5492914230173?text=Hola,%20vengo%20de%20la%20p%C3%A1gina%20web%20y%20me%20gustar%C3%ADa%20consultar%20por...";
const INSTA_LINK = "https://instagram.com/dermatoivanatrama";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

// --- Components --- //

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/40 backdrop-blur-md border-b border-brand-sand py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="font-serif text-2xl font-light tracking-[0.2em] text-brand-gold uppercase">
            Ivana Trama
          </div>
          <nav className="hidden md:flex space-x-8 items-center text-[11px] uppercase tracking-widest font-medium opacity-70 text-brand-dark">
            <a href="#about" className="hover:text-brand-gold transition-colors">La Dra.</a>
            <a href="#treatments" className="hover:text-brand-gold transition-colors">Tratamientos</a>
            <a href="#location" className="hover:text-brand-gold transition-colors">Ubicación</a>
            <a href={WA_LINK} target="_blank" rel="noreferrer" className="px-6 py-2 bg-brand-gold text-white text-[11px] uppercase tracking-widest font-bold hover:bg-brand-gold-dark transition-colors">
              Solicitar Consulta
            </a>
          </nav>
          <button className="md:hidden text-brand-dark" onClick={() => setMobileMenuOpen(true)}>
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-50 bg-brand-beige flex flex-col items-center justify-center space-y-8"
          >
            <button className="absolute top-8 right-8 text-brand-dark" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl hover:text-brand-gold transition-colors">La Dra. Ivana</a>
            <a href="#treatments" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl hover:text-brand-gold transition-colors">Tratamientos</a>
            <a href="#location" onClick={() => setMobileMenuOpen(false)} className="font-serif text-3xl hover:text-brand-gold transition-colors">Ubicación</a>
            <a href={WA_LINK} target="_blank" rel="noreferrer" onClick={() => setMobileMenuOpen(false)} className="mt-8 px-6 py-2 bg-brand-gold text-white text-[11px] uppercase tracking-widest font-bold hover:bg-brand-gold-dark transition-colors">
              Solicitar Consulta
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-sand/50 to-brand-beige md:from-transparent md:to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1615397441697-392da2759e9c?q=80&w=2600&auto=format&fit=crop" 
          alt="Premium Dermatology Background" 
          className="w-full h-full object-cover opacity-30 md:opacity-100 mix-blend-multiply md:mix-blend-normal"
        />
      </div>
      
      <motion.div 
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        initial="hidden" animate="visible" variants={staggerContainer}
      >
        <motion.p variants={fadeUp} className="text-brand-dark opacity-50 tracking-[0.3em] uppercase text-sm mb-6 font-bold">
          Medicina Estética & Dermatología
        </motion.p>
        <motion.h1 variants={fadeUp} className="font-serif text-5xl md:text-7xl lg:text-8xl text-brand-dark mb-6 leading-tight font-light">
          Dra. Ivana Trama
        </motion.h1>
        <motion.p variants={fadeUp} className="text-lg md:text-xl text-brand-dark/80 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
          Salud, estética y bienestar <span className="text-brand-gold italic">integral</span> para tu piel y cabello.
        </motion.p>
        <motion.div variants={fadeUp}>
          <a 
            href={WA_LINK} 
            target="_blank" rel="noreferrer"
            className="inline-block px-8 py-3 bg-brand-gold text-white text-[11px] uppercase tracking-widest font-bold hover:bg-brand-gold-dark transition-colors"
          >
            Solicitar Consulta
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 bg-brand-beige overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        <motion.div 
          className="w-full md:w-1/2"
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
        >
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto bg-brand-sand overflow-hidden ring-1 ring-brand-gold/20">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1800&auto=format&fit=crop" 
              alt="Dra. Ivana Trama" 
              className="relative z-10 w-full h-full object-cover mix-blend-multiply"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent z-20"></div>
            <div className="absolute bottom-6 left-6 text-white z-30">
              <p className="font-serif italic text-lg tracking-wide">Dra. Ivana Trama</p>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-80 mt-1">Especialista en Dermatología</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="w-full md:w-1/2 space-y-8"
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
        >
          <motion.h2 variants={fadeUp} className="font-serif text-3xl md:text-5xl text-brand-gold font-light">
            Pasión por la Piel
          </motion.h2>
          <motion.p variants={fadeUp} className="font-light text-sm md:text-md leading-relaxed text-brand-gray italic bg-white p-6 border border-brand-sand">
            "Dedicada a transformar no solo la apariencia, sino la calidad de vida de sus pacientes. 
            La Dra. Ivana Trama combina años de experiencia clínica con la más alta inversión en 
            tecnología de vanguardia."
          </motion.p>
          
          <motion.div variants={staggerContainer} className="flex gap-6 md:gap-10 pt-4">
            <div className="text-center border-r border-brand-sand pr-6 md:pr-10">
              <p className="text-2xl font-light text-brand-dark">15+</p>
              <p className="text-[9px] uppercase tracking-widest text-brand-gray">Años Exp.</p>
            </div>
            <div className="text-center border-r border-brand-sand pr-6 md:pr-10">
              <p className="text-2xl font-light text-brand-dark">98%</p>
              <p className="text-[9px] uppercase tracking-widest text-brand-gray">Retorno</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-light text-brand-dark">Gold</p>
              <p className="text-[9px] uppercase tracking-widest text-brand-gray">Estándar</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TreatmentsSection() {
  const treatments = [
    { title: "Capilar", icon: Sparkles },
    { title: "Acné", icon: Droplet },
    { title: "Rosácea", icon: Heart },
    { title: "Ojeras", icon: Zap },
    { title: "Ácido Hialurónico", icon: Syringe, desc: "Labios & Modelado" },
    { title: "Xeomin", icon: Syringe },
    { title: "Radiesse", icon: Syringe },
    { title: "Rellenos & Láser", icon: Zap },
  ];

  return (
    <section id="treatments" className="py-24 md:py-32 px-6 bg-brand-beige relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl text-brand-dark mb-6 font-light">Nuestros Tratamientos</h2>
          <div className="w-24 h-[1px] bg-brand-gold mx-auto opacity-50" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {treatments.map((t, idx) => (
            <motion.div
              key={idx}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              className="bg-white aspect-square p-6 flex flex-col justify-between border border-brand-sand hover:border-brand-gold transition-colors duration-300 group"
            >
              <div className="text-brand-gold opacity-70 group-hover:opacity-100 transition-opacity">
                <t.icon size={28} strokeWidth={1.5} />
              </div>
              <div>
                 <h3 className="text-[10px] uppercase font-bold tracking-wider text-brand-dark leading-tight">{t.title}</h3>
                 {t.desc && <p className="text-[9px] uppercase tracking-widest text-brand-gray mt-1">{t.desc}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="location" className="py-24 md:py-32 px-6 bg-brand-beige">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
        
        {/* INFO COLUMN */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="w-full md:w-1/2 p-12 md:p-20 bg-brand-sand/30 border border-brand-sand flex flex-col justify-center"
        >
          <p className="text-[10px] uppercase tracking-widest font-bold text-brand-gold mb-1">
            Ubicación
          </p>
          <h2 className="font-serif text-3xl font-light text-brand-dark mb-8">El Consultorio</h2>
          <p className="font-light text-brand-dark/80 mb-10 leading-relaxed text-sm">
            Experimenta el estándar más alto en atención dermatológica. Considerada la mejor consultoría de la zona, 
            diseñamos nuestro espacio para brindarte privacidad, confort y resultados excepcionales.
          </p>
          
          <div className="space-y-6">
            <div>
               <h4 className="text-xs font-medium uppercase text-brand-dark">Dirección</h4>
               <p className="text-[10px] opacity-60 uppercase tracking-widest mt-1">12 de Octubre 127 - Piso 1<br/>Bahía Blanca, Buenos Aires.</p>
            </div>
            
            <div>
               <h4 className="text-xs font-medium uppercase text-brand-dark">Atención</h4>
               <p className="text-[10px] opacity-60 uppercase tracking-widest mt-1">Con cita previa.</p>
            </div>
          </div>
          
          <a 
            href={WA_LINK} target="_blank" rel="noreferrer"
            className="mt-12 inline-block border-b border-brand-gold pb-1 text-[10px] tracking-widest uppercase font-bold text-brand-gold hover:text-brand-gold-dark hover:border-brand-gold-dark transition-colors self-start"
          >
            Reservar Turno
          </a>
        </motion.div>

        {/* IMAGE / MAP COLUMN (Placeholders) */}
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="w-full md:w-1/2 flex flex-col gap-4"
        >
          {/* Facade Image Placeholder */}
          <div className="h-64 md:flex-1 w-full relative overflow-hidden group border border-brand-sand">
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1800&auto=format&fit=crop" 
              alt="Consultorio Facade" 
              className="w-full h-full object-cover mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-brand-dark/5"></div>
          </div>
          {/* Maps Placeholder */}
          <div className="h-64 md:flex-1 w-full bg-brand-dark relative flex items-center justify-center border border-brand-sand group overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-full opacity-30 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800')] bg-cover group-hover:scale-105 transition-transform duration-700"></div>
              <p className="text-white text-[9px] uppercase tracking-widest font-bold z-10 text-center flex flex-col items-center gap-2">
                <Map size={24} className="opacity-80" strokeWidth={1} />
                Ver en Mapa
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function FloatingContact() {
  // TikTok Custom Icon (Lucide doesn't have official Tiktok sometimes, using an alternative or generic if needed, but we can fake it with an SVG if we prefer, I'll use a generic Play/Music icon or just standard text if missing, wait Lucide doesn't have tiktok, let's use a nice SVG path for tiktok or omit and use a link)
  const TikTokIcon = ({ size=20 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );

  const socials = [
    { name: "WhatsApp", icon: MessageCircle, link: WA_LINK, color: "bg-[#25D366]" },
    { name: "Instagram", icon: Instagram, link: INSTA_LINK, color: "bg-gradient-to-tr from-[#FFDC80] via-[#F56040] to-[#C13584]" },
    { name: "Facebook", icon: Facebook, link: "https://facebook.com", color: "bg-[#1877F2]" },
    { name: "TikTok", icon: TikTokIcon, link: "https://tiktok.com", color: "bg-black" }
  ];

  return (
    <div className="fixed bottom-8 right-8 flex flex-col items-end space-y-3 z-50 group">
      <div className="flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 p-2 rounded-full border border-brand-sand backdrop-blur-sm shadow-sm -mb-2">
        {socials.slice(1).map((social, idx) => (
          <a 
            key={social.name}
            href={social.link}
            target="_blank" rel="noreferrer"
            className={`w-8 h-8 rounded-full flex items-center justify-center text-white cursor-pointer ${social.color}`}
            title={social.name}
          >
            <social.icon size={14} />
          </a>
        ))}
      </div>

      <a 
        href={WA_LINK}
        target="_blank" rel="noreferrer"
        className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg cursor-pointer ring-4 ring-white"
        title="WhatsApp"
      >
        <MessageCircle size={28} className="text-white" fill="currentColor" />
      </a>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t border-brand-sand py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-serif text-2xl font-light tracking-[0.2em] text-brand-gold uppercase">
          Ivana Trama
        </div>
        <p className="text-[10px] uppercase tracking-widest text-brand-dark opacity-60 text-center md:text-left">
          © {new Date().getFullYear()} Dra. Ivana Trama. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans antialiased text-brand-dark font-normal selection:bg-brand-gold/30">
      <Navbar />
      <Hero />
      <AboutSection />
      <TreatmentsSection />
      <LocationSection />
      <Footer />
      <FloatingContact />
    </div>
  );
}
