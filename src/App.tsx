/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  MessageCircle, 
  Video, 
  Clock, 
  ShieldCheck, 
  Brain, 
  BookOpen, 
  CheckCircle2,
  Instagram,
  ArrowRight
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const ScribbleWrapper = ({ children, className = "", color = "currentColor" }: { children: ReactNode, className?: string, color?: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <svg
        className="absolute inset-0 -m-4 pointer-events-none w-[calc(100%+32px)] h-[calc(100%+32px)]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.path
          // A hand-drawn looking oval path that loops slightly
          d="M5,50 C5,20 20,5 50,5 C80,5 95,20 95,50 C95,80 80,95 50,95 C20,95 5,80 5,50 M8,48 C8,18 23,8 53,8 C83,8 98,18 98,48"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: isHovered ? 1 : 0, 
            opacity: isHovered ? 1 : 0 
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
};

const ScribbleUnderline = ({ children, className = "", color = "currentColor" }: { children: ReactNode, className?: string, color?: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <svg
        className="absolute left-0 bottom-0 w-full h-4 pointer-events-none overflow-visible"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <motion.path
          // A hand-drawn looking underline path
          d="M0,5 Q20,2 40,5 T80,5 T100,4 M2,7 Q22,4 42,7 T82,7 T102,6"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ 
            pathLength: isHovered ? 1 : 0, 
            opacity: isHovered ? 1 : 0 
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-surface/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className={`text-4xl font-bold tracking-tight font-script transition-colors ${scrolled ? 'text-primary-container' : 'text-white'}`}>
            ME
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            <ScribbleUnderline color={scrolled ? "#1a2819" : "white"}>
              <a href="#home" className={`font-bold border-b-2 pb-1 text-xs uppercase tracking-widest transition-colors ${scrolled ? 'text-primary-container border-primary-container' : 'text-white border-white'}`}>Home</a>
            </ScribbleUnderline>
            <ScribbleUnderline color={scrolled ? "#1a2819" : "white"}>
              <a href="#sobre" className={`font-bold transition-colors text-sm uppercase tracking-widest ${scrolled ? 'text-secondary hover:text-primary-container' : 'text-white/80 hover:text-white'}`}>Quem Sou Eu</a>
            </ScribbleUnderline>
            <ScribbleUnderline color={scrolled ? "#1a2819" : "white"}>
              <a href="#atendimento" className={`font-bold transition-colors text-sm uppercase tracking-widest ${scrolled ? 'text-secondary hover:text-primary-container' : 'text-white/80 hover:text-white'}`}>Atendimento</a>
            </ScribbleUnderline>
            <ScribbleWrapper color={scrolled ? "#1a2819" : "white"}>
              <a 
                href="https://wa.me/5516997277663" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`border-2 px-8 py-2 font-bold transition-all text-sm uppercase tracking-widest inline-block ${scrolled ? 'border-on-surface text-on-surface hover:bg-on-surface hover:text-surface' : 'border-white text-white hover:bg-white hover:text-primary'}`}
              >
                Agendar
              </a>
            </ScribbleWrapper>
          </div>

          {/* Mobile Menu Toggle */}
          <button className={`md:hidden transition-colors ${scrolled ? 'text-primary-container' : 'text-white'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-40 md:hidden bg-surface flex flex-col items-center justify-center p-8"
            >
              <div className="flex flex-col items-center gap-10">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'Quem Sou Eu', href: '#sobre' },
                  { name: 'Atendimento', href: '#atendimento' }
                ].map((link, i) => (
                  <motion.a 
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1 }}
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)} 
                    className="text-3xl font-headline text-primary uppercase tracking-tighter"
                  >
                    {link.name}
                  </motion.a>
                ))}
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="w-full"
                >
                  <ScribbleWrapper color="#1a2819">
                    <a 
                      href="https://wa.me/5516997277663" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="border-2 border-on-surface text-on-surface px-10 py-5 font-bold uppercase tracking-widest text-center block text-lg"
                    >
                      Agendar agora
                    </a>
                  </ScribbleWrapper>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-10"
                >
                  <button onClick={() => setIsMenuOpen(false)} className="text-secondary uppercase tracking-[0.2em] font-bold text-xs border-b border-secondary pb-1">
                    Fechar
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section - Refined Minimalist Layout with Background Image */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.ibb.co/ymg9gGNP/banner-site.png" 
            alt="Banner Background" 
            className="w-full h-full object-cover object-[70%_center] md:object-center"
            referrerPolicy="no-referrer"
          />
          {/* Darker overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 max-w-3xl"
          >
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-headline text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-white uppercase mb-8"
            >
              Se entender<br/>
              de verdade<br/>
              <span className="font-script normal-case tracking-normal text-primary-fixed-dim text-4xl md:text-6xl block mt-2">muda tudo.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="max-w-lg"
            >
              <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed font-medium">
                Um espaço de escuta para compreender suas emoções, seus vínculos e construir novas formas de se relacionar consigo mesma e com os outros.
              </p>
              <div className="flex flex-wrap gap-6 items-center">
                <ScribbleWrapper color="white">
                  <a 
                    href="https://wa.me/5516997277663" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white text-primary px-10 py-4 font-bold text-sm hover:bg-primary-fixed-dim transition-all uppercase tracking-widest inline-block"
                  >
                    Agendar Sessão
                  </a>
                </ScribbleWrapper>
                <a href="#sobre" className="flex items-center gap-2 font-bold text-white uppercase tracking-widest hover:gap-4 transition-all text-sm">
                  Conheça o processo <ArrowRight size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Subtle Sketched Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <path d="M100,100 Q300,50 500,100 T900,100" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="800" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M200,800 C400,700 600,900 800,800" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </section>

      {/* Patient Complaints (Post-its) Section */}
      <section className="bg-surface py-24 md:py-32 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-headline text-4xl md:text-5xl text-primary tracking-tighter">Talvez você esteja:</h2>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12 px-4">
            {[
              { text: "Se sentindo emocionalmente cansada nas suas relações", color: "bg-[#fdf9e1]", rotate: -2 },
              { text: "Se envolvendo, se entregando… e se frustrando depois", color: "bg-[#f0f7f0]", rotate: 3 },
              { text: "Com dificuldade de se posicionar ou colocar limites", color: "bg-[#fcfcfc]", rotate: -3 },
              { text: "Ansiosa, sobrecarregada ou com pensamentos que não param", color: "bg-[#fdf9e1]", rotate: 2 },
              { text: "Tentando entender por que certas situações continuam se repetindo", color: "bg-[#f0f7f0]", rotate: -4 }
            ].map((note, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
                whileInView={{ opacity: 1, scale: 1, rotate: note.rotate }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                className={`${note.color} p-6 md:p-8 shadow-lg w-full md:w-72 min-h-[160px] md:min-h-[180px] flex items-center justify-center text-center border border-black/5 torn-paper-card relative group cursor-default`}
              >
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-black/5 opacity-50"></div>
                <p className="font-script text-xl md:text-2xl lg:text-3xl text-primary leading-tight">
                  {note.text}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-20"
          >
            <p className="font-headline text-2xl md:text-4xl text-primary tracking-tight leading-tight">
              Se algo disso fez sentido, você não precisa lidar com tudo isso sozinha.
            </p>
          </motion.div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-primary-container/5 rounded-full blur-3xl pointer-events-none"></div>
      </section>

      {/* Help Section - Numbered Grid Style with Sketches */}
      <section className="bg-surface py-24 md:py-40 px-6 border-y border-outline-variant/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-4 sticky top-32">
              <span className="font-script text-4xl text-primary-container block mb-4">Acolhimento</span>
              <h2 className="font-headline text-5xl md:text-6xl text-primary leading-[0.9] uppercase tracking-tighter">
                Como a terapia<br/>
                pode te<br/>
                ajudar?
              </h2>
              <div className="mt-12 hidden lg:block">
                <div className="w-24 h-[1px] bg-primary mb-6"></div>
                <p className="text-secondary font-medium max-w-xs">
                  A terapia é um convite ao encontro com o que há de mais singular em você.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <motion.div 
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                variants={staggerContainer}
                className="grid gap-px bg-outline-variant/30 border border-outline-variant/30"
              >
                {[
                  { 
                    num: "01", 
                    title: "Superar angústia e ansiedade", 
                    desc: "Investigamos as causas da urgência interna, buscando ferramentas para um viver mais presente e menos angustiado.",
                    sketch: (
                      <svg className="w-full h-full text-primary/20" viewBox="0 0 100 100">
                        <path d="M20,50 Q30,20 50,50 T80,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        <path d="M25,55 Q35,25 55,55 T85,55" fill="none" stroke="currentColor" strokeWidth="0.2" />
                      </svg>
                    )
                  },
                  { 
                    num: "02", 
                    title: "Desenvolver confiança e autoestima", 
                    desc: "Trabalhamos a percepção do seu próprio valor, fortalecendo sua base interna para enfrentar os desafios da vida.",
                    sketch: (
                      <svg className="w-full h-full text-primary/20" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                        <path d="M50,20 L50,80 M20,50 L80,50" fill="none" stroke="currentColor" strokeWidth="0.2" />
                      </svg>
                    )
                  },
                  { 
                    num: "03", 
                    title: "Aprender a impor limites sem culpa", 
                    desc: "Desenvolvemos a coragem de dizer não quando necessário, priorizando sua saúde mental e integridade.",
                    sketch: (
                      <svg className="w-full h-full text-primary/20" viewBox="0 0 100 100">
                        <rect x="30" y="30" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        <path d="M20,20 L80,80" fill="none" stroke="currentColor" strokeWidth="0.2" />
                      </svg>
                    )
                  },
                  { 
                    num: "04", 
                    title: "Construir relações mais saudáveis", 
                    desc: "Analisamos padrões repetitivos em suas relações para construir vínculos baseados no respeito e na autenticidade.",
                    sketch: (
                      <svg className="w-full h-full text-primary/20" viewBox="0 0 100 100">
                        <circle cx="40" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        <circle cx="60" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                      </svg>
                    )
                  },
                  { 
                    num: "05", 
                    title: "Se reconectar consigo mesmo", 
                    desc: "Um mergulho nas camadas do inconsciente para entender quem você é além das expectativas alheias.",
                    sketch: (
                      <svg className="w-full h-full text-primary/20" viewBox="0 0 100 100">
                        <path d="M50,20 C30,20 20,40 20,60 C20,80 40,90 50,90 C60,90 80,80 80,60 C80,40 70,20 50,20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                        <circle cx="50" cy="50" r="5" fill="currentColor" />
                      </svg>
                    )
                  }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    variants={fadeIn} 
                    className="bg-surface p-8 md:p-16 group hover:bg-primary-container transition-colors duration-500 relative overflow-hidden"
                  >
                    <div className="absolute right-0 top-0 w-64 h-64 -mr-20 -mt-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
                      {item.sketch}
                    </div>
                    
                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 md:items-start relative z-10">
                      <span className="font-headline text-3xl md:text-7xl font-extrabold text-outline-variant group-hover:text-primary-fixed-dim/30 transition-colors leading-none">
                        {item.num}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-headline text-xl md:text-3xl text-primary group-hover:text-surface mb-4 md:mb-6 uppercase tracking-tight">
                          {item.title}
                        </h3>
                        <p className="text-secondary group-hover:text-primary-fixed-dim text-lg leading-relaxed max-w-xl">
                          {item.desc}
                        </p>
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          className="h-[1px] bg-outline-variant/30 mt-10 group-hover:bg-primary-fixed-dim/20"
                        ></motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Quem Sou Eu Section - Scrapbook/Collage Style */}
      <section id="sobre" className="w-full paper-texture py-24 md:py-40 px-6 relative overflow-hidden">
        {/* Soft Natural Lighting Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-black/5 via-transparent to-white/10 z-10"></div>
        
        <div className="max-w-7xl mx-auto relative z-0">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
            
            {/* Left Side: Photos emerging from the top of the Folder */}
            <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-start pt-20 lg:pt-60">
              
              <div className="relative w-full max-w-md">
                {/* Photos Container - Emerging from behind the top of the folder */}
                <div className="absolute bottom-[40%] lg:bottom-[60%] left-0 w-full z-0 flex flex-col items-center lg:items-start lg:pl-10">
                  {/* Top Photo: Olive Filter, Worn Frame */}
                  <motion.div
                    initial={{ opacity: 0, rotate: -3, y: 100 }}
                    whileInView={{ opacity: 1, rotate: -8, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 50 }}
                    className="relative z-10 w-full max-w-[200px] md:max-w-[280px] mb-[-100px] md:mb-[-140px] ml-[-40px] md:ml-[-20px]"
                  >
                    <div className="bg-black p-2 shadow-2xl border-2 border-black/20 relative overflow-hidden">
                      <div className="halftone grayscale brightness-110 contrast-125">
                        <img 
                          src="https://i.ibb.co/mCbgQ3NP/IMG-3608.jpg" 
                          alt="Maria Eduarda" 
                          className="w-full h-60 object-cover mix-blend-overlay opacity-90"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-olive/20 mix-blend-color"></div>
                      </div>
                    </div>
                    <div className="tape-effect -top-4 left-1/2 -translate-x-1/2 opacity-40 scale-75"></div>
                  </motion.div>

                  {/* Bottom Photo: Torn Edge */}
                  <motion.div
                    initial={{ opacity: 0, rotate: 5, y: 100 }}
                    whileInView={{ opacity: 1, rotate: 6, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 50 }}
                    className="relative z-20 w-full max-w-[220px] md:max-w-[300px] ml-[60px] md:ml-[40px]"
                  >
                    <div className="torn-paper-card bg-white p-2 shadow-xl overflow-hidden">
                      <div className="halftone grayscale">
                        <img 
                          src="https://i.ibb.co/9kTFCXSH/IMG-3606.jpg" 
                          alt="Maria Eduarda Reading" 
                          className="w-full h-72 object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/40 px-3 py-1 text-white font-serif text-[10px] tracking-widest uppercase backdrop-blur-sm">
                        FREUD
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Olive Folder with Tabs - The Anchor at the bottom */}
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative z-30 w-full"
                >
                  {/* Folder Tabs */}
                  <div className="flex gap-1 ml-4 relative z-0">
                    {['QUEM', 'SOU', 'EU?'].map((text, i) => (
                      <div 
                        key={text} 
                        className="folder-tab bg-primary-container text-white px-6 py-2 text-[10px] font-bold tracking-widest shadow-sm"
                        style={{ transform: `translateY(${i * 2}px)` }}
                      >
                        {text}
                      </div>
                    ))}
                  </div>
                  
                  {/* Main Folder Face */}
                  <div className="bg-primary-container p-10 shadow-2xl relative z-10 border-t border-white/10">
                    <div className="space-y-4 text-white/90">
                      <h3 className="font-serif text-2xl md:text-3xl font-bold border-b border-white/20 pb-4">
                        Maria Eduarda S. Martins
                      </h3>
                      <div className="space-y-1">
                        <p className="font-serif text-lg italic opacity-80">Psicóloga clínica</p>
                        <p className="font-serif text-sm tracking-widest opacity-60">CRP — 06/220437</p>
                      </div>
                    </div>
                    
                    {/* Texture Overlay for Folder */}
                    <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/leather.png')]"></div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Right Side: Typewriter Bio & Handwriting Location */}
            <div className="lg:col-span-5 space-y-12">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/40 p-6 md:p-10 shadow-sm border border-black/5 relative"
              >
                <div className="font-typewriter text-lg md:text-xl text-primary leading-relaxed space-y-6">
                  <p>
                    Sou Maria Eduarda, psicóloga clínica (CRP 06/220437), com atuação voltada para o cuidado emocional e compreensão dos vínculos.
                  </p>
                  <p>
                    Meu trabalho é oferecer um espaço seguro, ético e acolhedor, onde você possa falar livremente sobre o que sente, sem julgamentos.
                  </p>
                  <p>
                    Minha escuta é orientada pela psicanálise, buscando compreender não apenas o que aparece, mas também o que se repete, o que se cala e o que atravessa a sua história de forma mais profunda.
                  </p>
                  <p>
                    Acredito na terapia como um processo de construção: onde você pode entender sua história, seus padrões e, aos poucos, criar novas formas de existir e se relacionar.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="pl-4"
              >
                <p className="font-script text-3xl md:text-4xl text-olive leading-tight">
                  Atualmente atuo com atendimentos on-line para todo o Brasil.
                </p>
              </motion.div>
            </div>

          </div>
        </div>

        {/* Decorative Elements: Scattered Paper Scraps */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rotate-12 torn-paper-card pointer-events-none"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-olive/5 -rotate-6 torn-paper-card pointer-events-none"></div>
      </section>

      {/* Approach Section - Notebook Collage Style */}
      <section id="abordagem" className="bg-primary-container py-24 md:py-40 px-6 relative overflow-hidden">
        {/* Coarse Canvas & Linen Texture Layering */}
        <div className="absolute inset-0 opacity-40 pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/canvas-orange.png')]"></div>
        <div className="absolute inset-0 opacity-30 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-headline text-white text-5xl md:text-8xl mb-8 tracking-tighter"
            >
              A Abordagem
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/70 text-xl md:text-2xl max-w-3xl mx-auto font-body font-light leading-relaxed"
            >
              O processo analítico como uma colagem da alma: recolhendo fragmentos para criar um todo mais consciente.
            </motion.p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            {[
              { 
                title: "Investigação do Inconsciente", 
                desc: "Exploramos as raízes dos seus comportamentos e sentimentos, trazendo à luz o que antes estava oculto.",
                icon: (
                  <svg viewBox="0 0 100 100" className="w-32 h-32 mb-8 stroke-[#ffd700] fill-none stroke-[1.2]">
                    {/* Roots Sketch */}
                    <path d="M50 20 Q50 40 50 60" />
                    <path d="M50 60 Q30 70 20 90" />
                    <path d="M50 60 Q70 70 80 90" />
                    <path d="M50 60 Q50 80 40 95" />
                    <path d="M50 60 Q60 80 70 95" />
                    <path d="M40 40 Q30 45 25 55" className="opacity-40" />
                    <path d="M60 40 Q70 45 75 55" className="opacity-40" />
                    {/* Spark of light */}
                    <circle cx="50" cy="15" r="2" fill="#ffd700" stroke="none" />
                    <path d="M50 5 L50 10 M50 20 L50 25 M40 15 L45 15 M55 15 L60 15" strokeWidth="0.8" />
                  </svg>
                ),
                rotate: -1.5
              },
              { 
                title: "Processo Analítico", 
                desc: "Um caminho contínuo de autodescoberta, onde a fala é a ferramenta principal para a cura.",
                icon: (
                  <svg viewBox="0 0 100 100" className="w-32 h-32 mb-8 stroke-[#ffd700] fill-none stroke-[1.2]">
                    {/* Dialogue/Speech Bubbles Sketch */}
                    <path d="M20 40 Q20 20 45 20 Q70 20 70 40 Q70 60 45 60 Q35 60 25 70 L25 60 Q20 60 20 40" />
                    <path d="M80 50 Q80 35 65 35 Q50 35 50 50 Q50 65 65 65 Q70 65 75 72 L75 65 Q80 65 80 50" className="opacity-60" />
                    {/* Thread of speech */}
                    <path d="M35 40 Q50 40 65 50" strokeDasharray="2 2" />
                  </svg>
                ),
                rotate: 1.2
              },
              { 
                title: "Resultados Práticos", 
                desc: "Maior clareza mental, autonomia emocional e relacionamentos mais autênticos e saudáveis.",
                icon: (
                  <svg viewBox="0 0 100 100" className="w-32 h-32 mb-8 stroke-[#ffd700] fill-none stroke-[1.2]">
                    {/* Blooming Plant Sketch */}
                    <path d="M50 90 Q50 60 50 40" />
                    <path d="M50 70 Q35 65 30 55" />
                    <path d="M50 60 Q65 55 70 45" />
                    {/* Flower head */}
                    <path d="M50 40 Q40 30 50 20 Q60 30 50 40" />
                    <path d="M50 40 Q65 35 75 45 Q65 55 50 40" />
                    <path d="M50 40 Q35 35 25 45 Q35 55 50 40" />
                    <circle cx="50" cy="40" r="3" className="fill-[#ffd700]" />
                  </svg>
                ),
                rotate: -0.8
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03, rotate: 0, zIndex: 20 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: i * 0.2,
                  scale: { type: "spring", stiffness: 300, damping: 15 },
                  rotate: { duration: 0.3 }
                }}
                className="relative group cursor-default"
                style={{ rotate: `${item.rotate}deg` }}
              >
                {/* Torn Notebook Paper Card - More Organic Edge */}
                <div className="bg-[#fcfcfc] p-6 md:p-10 shadow-[10px_10px_30px_rgba(0,0,0,0.3)] relative overflow-hidden min-h-[400px] md:min-h-[500px] flex flex-col items-center text-center border border-black/5"
                     style={{ clipPath: "polygon(1% 2%, 15% 1%, 35% 2%, 55% 1%, 75% 2%, 98% 1%, 99% 15%, 98% 35%, 99% 55%, 98% 75%, 99% 98%, 85% 99%, 65% 98%, 45% 99%, 25% 98%, 2% 99%, 1% 85%, 2% 65%, 1% 45%, 2% 25%)" }}>
                  
                  {/* Grid Pattern - Subtle Blue/Grey */}
                  <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[linear-gradient(to_right,#a0a0a0_1px,transparent_1px),linear-gradient(to_bottom,#a0a0a0_1px,transparent_1px)] bg-[size:28px_28px]"></div>
                  
                  {/* Tape Effect - More realistic frosted washi tape */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-10 bg-white/20 backdrop-blur-[3px] border border-white/10 rotate-[-2deg] z-20 shadow-sm flex items-center justify-center">
                    <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')] opacity-20"></div>
                    <div className="absolute inset-x-2 inset-y-1 border border-white/10 opacity-30"></div>
                  </div>
                  
                {/* Illustration */}
                <div className="relative z-10 mt-2 md:mt-6 scale-75 md:scale-100">
                  {item.icon}
                </div>
                  
                  <h3 className="font-script text-4xl text-primary mb-6 leading-tight">
                    {item.title}
                  </h3>
                  
                  <p className="font-body text-primary/70 leading-relaxed text-lg px-2">
                    {item.desc}
                  </p>
                  
                  {/* Paper Texture Overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>
                  
                  {/* Subtle Paper Curl Shadow */}
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-black/5 to-transparent pointer-events-none"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-black/10 rounded-full blur-3xl pointer-events-none"></div>
      </section>

      {/* Feedbacks Section - Corkboard Style */}
      <section className="py-24 md:py-40 px-6 relative overflow-hidden bg-primary-container/10">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cork-board.png')]"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 px-8">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-script text-primary text-5xl md:text-7xl tracking-normal text-center"
            >
              feedback
            </motion.h2>
          </div>

            <div className="flex flex-wrap justify-center gap-10 md:gap-16">
            {[
              { 
                text: "Oii, queria falar com você sobre esse tempo em que está me acompanhando, tenho me sentido muito acolhida e segura nas sessões, isso tem feito muita diferença pra mim. Admiro muito sua forma de conduzir, sempre com sensibilidade e respeito ao meu tempo. Percebo que estou evoluindo e entendendo melhor meus sentimentos e minhas necessidades, e sei que isso tem relação direta com o seu trabalho. Sou muito grata pelo cuidado e pela escuta, muito obrigada!", 
                color: "bg-[#fdf9e1]", 
                rotate: -2 
              },
              { 
                text: "Essa avaliação é pessoal, ou seja, vale apenas para o meu caso. Após 70 anos bem vividos, recebi uma suspeita de neurodivergência e resolvi fazer terapia, entre outras coisas em andamento. Penso que a Maria Eduarda (querida) foi muito habilidosa, pois tenho mais de 70 anos de \"máscara social\", e fica bem difícil identificar o que está oculto sob essas inúmeras máscaras. A terapeuta deu tempo ao tempo e sinto que, cada vez mais, estamos conseguindo trazer uma face \"real\" mais para a superfície. O sentimento de alívio interior é o que de melhor tenho tirado desses meses de terapia.", 
                color: "bg-[#f0f7f0]", 
                rotate: 2 
              },
              { 
                text: "Ma, só queria te agradecer por todo o apoio nesses últimos tempos. Muitas vezes chego nas sessões com a cabeça cheia, e saio mais leve, com a sensação de que não estou sozinha nesse processo. Você tem sido essencial para eu aprender a me ouvir mais e encontrar um equilíbrio que parecia distante. Hoje eu percebo o quanto a terapia se tornou essencial pra mim. Não me vejo mais sem esse espaço, sem as nossas conversas e reflexões.", 
                color: "bg-white", 
                rotate: -1 
              },
              { 
                text: "Minha terapia está me ajudando a amadurecer minha saúde emocional e psicológica. Mudanças que comecei a perceber com poucos meses em que estamos nesta jornada. Em nossas sessões, seus aconselhamentos e guia pelo caminho do autoconhecimento reforçam ainda mais o aprofundamento e compreensão das marcas que o passado deixou e qual a necessidade de tratá-las. Como profissional, eu a vejo como uma pessoa que está mais do que disposta a ajudar seus pacientes, com paciência. Só tenho a lhe agradecer, Duda!", 
                color: "bg-[#fdf9e1]", 
                rotate: 3 
              }
            ].map((note, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9, rotate: note.rotate }}
                whileInView={{ opacity: 1, scale: 1, rotate: note.rotate }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 30 }}
                className={`${note.color} p-6 md:p-10 shadow-xl w-full max-w-[340px] min-h-[380px] flex flex-col items-center justify-center text-center relative border border-black/5 cursor-default group`}
              >
                {/* Subtle Washi Tape instead of Push Pin for "delicate" look */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/20 backdrop-blur-sm border border-white/10 rotate-[1deg] opacity-60 group-hover:opacity-100 transition-opacity"></div>
                
                <p className="font-script text-xl text-primary leading-snug mb-6">
                  "{note.text}"
                </p>
                <span className="font-headline text-[10px] tracking-widest text-primary/40 uppercase italic">- paciente</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section id="atendimento" className="py-24 md:py-40 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-start">
          <div className="w-full md:w-1/2">
            <h2 className="font-headline text-4xl md:text-6xl text-primary mb-8 tracking-tighter">Informações</h2>
            <div className="space-y-12">
              {[
                { icon: Video, title: "100% Online", desc: "Atendimento via Google Meet ou WhatsApp, proporcionando conforto e flexibilidade onde quer que você esteja." },
                { icon: Clock, title: "Sessões de 50 minutos", desc: "Tempo dedicado exclusivamente à sua escuta e elaboração, com frequência semanal recomendada." },
                { icon: ShieldCheck, title: "Ambiente Privativo", desc: "Para a eficácia do processo, é fundamental que você esteja em um local calmo e livre de interrupções." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="flex gap-6 items-start"
                >
                  <div className="bg-surface-container p-3 md:p-4">
                    <item.icon className="text-primary-container" size={20} />
                  </div>
                  <div>
                    <h4 className="font-headline text-xl text-primary mb-2">{item.title}</h4>
                    <p className="text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 bg-surface-container-low p-8 md:p-12 torn-paper-card relative overflow-hidden flex flex-col items-center text-center"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-container/5 organic-blob"></div>
            <h3 className="font-headline text-2xl md:text-3xl text-primary mb-10 leading-tight">
              Se você sente que é o momento de olhar para si com mais cuidado, a terapia pode ser um caminho.
            </h3>
            
            <ScribbleWrapper color="#1a2819" className="w-full">
              <a 
                href="https://wa.me/5516997277663" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full bg-on-surface text-surface py-5 font-bold hover:bg-primary-container transition-all text-lg uppercase tracking-widest"
              >
                Vamos conversar?
              </a>
            </ScribbleWrapper>
          </motion.div>
        </div>
      </section>

      {/* Instagram Moodboard Section */}
      <section className="py-24 md:py-32 px-6 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-headline text-4xl md:text-5xl text-primary tracking-tighter mb-4">Acompanhe pelo Instagram</h2>
            <p className="text-secondary max-w-2xl mx-auto text-lg italic mt-4">
              Um espaço para trocas, reflexões e partilhas sobre auto cuidado.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <a 
              href="https://www.instagram.com/psi_mariaedu/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-primary border-b-2 border-primary pb-2 font-headline text-lg hover:text-secondary hover:border-secondary transition-all"
            >
              <Instagram size={20} />
              @psi_mariaedu
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-high w-full py-12 px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 max-w-7xl mx-auto">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-lg font-bold text-primary-container font-headline">Maria Eduarda S. Martins</span>
            <p className="text-secondary font-body text-sm tracking-wide">CRP-06/220437 | Maria Eduarda S. Martins © 2024</p>
          </div>
          <div className="flex gap-8 items-center">
            <a 
              href="https://www.instagram.com/psi_mariaedu/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-secondary hover:text-primary-container transition-colors font-body text-sm tracking-wide flex items-center gap-2"
            >
              <Instagram size={18} />
              @psi_mariaedu
            </a>
            <a href="#" className="text-secondary hover:text-primary-container transition-colors font-body text-sm tracking-wide">Política de Privacidade</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-50 flex items-center justify-center bg-primary-container text-surface rounded-full w-16 h-16 shadow-2xl group"
        href="https://wa.me/5516997277663"
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={32} />
        <span className="absolute right-full mr-4 bg-primary-container text-surface px-4 py-2 text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none torn-paper-card">
          Falar no WhatsApp
        </span>
      </motion.a>
    </div>
  );
}
