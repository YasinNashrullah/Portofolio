import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll } from 'framer-motion';
import { Code2, Server, GitBranch, Terminal, Mail, Send, Award, ExternalLink, Moon, Sun, Monitor, X, Database, Layout, Gamepad2, Cpu, Phone, Briefcase } from 'lucide-react';

// Custom typewriter hook
const useTypewriter = (texts, typingSpeed = 100, deletingSpeed = 50, pauseDelay = 2000) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let timer;
    const currentFullText = texts[loopNum % texts.length];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(currentFullText.substring(0, text.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setText(currentFullText.substring(0, text.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && text === currentFullText) {
      if (texts.length > 1) {
        timer = setTimeout(() => setIsDeleting(true), pauseDelay);
      }
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, texts, typingSpeed, deletingSpeed, pauseDelay]);

  return text;
};

// Loading screen component
const BootScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 5) + 2;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(onComplete, 1500); // Hold completion delay
      }
      setProgress(currentProgress);
    }, 200); // Animation interval
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[999999] bg-[#050505] flex flex-col items-center justify-center pointer-events-none"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="flex flex-col items-center max-w-sm w-full px-6">
        {/* Animasi Logo/Core berputar */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="mb-10 relative"
        >
          <div className="w-24 h-24 rounded-full border-t-2 border-l-2 border-cyber-primary/20 flex items-center justify-center shadow-[0_0_30px_rgba(0,243,255,0.1)]">
            <div className="w-16 h-16 rounded-full border-r-2 border-b-2 border-cyber-primary flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-cyber-secondary shadow-[0_0_20px_rgba(188,19,254,0.6)]" />
            </div>
          </div>
        </motion.div>

        {/* Teks Status */}
        <div className="w-full flex justify-between font-mono text-xs text-cyber-primary mb-3 tracking-widest">
          <span>SYSTEM_BOOT</span>
          <span>{progress}%</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative mb-4">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-cyber-primary shadow-[0_0_15px_rgba(0,243,255,1)]"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "tween", ease: "easeOut", duration: 0.2 }}
          />
        </div>

        {/* Teks Proses */}
        <div className="h-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div 
              key={
                progress < 15 ? 'p1' : 
                progress < 35 ? 'p2' : 
                progress < 55 ? 'p3' : 
                progress < 75 ? 'p4' : 
                progress < 95 ? 'p5' : 'p6'
              }
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className={`font-mono text-[10px] tracking-[0.2em] uppercase ${progress === 100 ? 'text-cyber-primary font-bold shadow-[0_0_10px_rgba(0,243,255,0.5)]' : 'text-gray-500'}`}
            >
              {progress < 15 && "Decrypting visual assets..."}
              {progress >= 15 && progress < 35 && "Compiling neural link..."}
              {progress >= 35 && progress < 55 && "Syncing with orbital satellites..."}
              {progress >= 55 && progress < 75 && "Bypassing mainframe firewalls..."}
              {progress >= 75 && progress < 100 && "Injecting custom cyberware..."}
              {progress === 100 && "Access Granted. Welcome."}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};

// Navigation bar
const NavigationBar = ({ theme, toggleTheme, handleMouseEnter, handleMouseLeave }) => (
  <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ type: "tween", ease: "easeOut", duration: 0.8 }}
    className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/5"
    style={{ willChange: "transform" }}
  >
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="font-mono text-2xl font-bold text-cyber-primary tracking-widest">&lt;DEV/&gt;</div>
      <div className="hidden md:flex space-x-8 font-mono text-sm">
        {['HOME', 'SKILLS', 'PROJECTS', 'ACHIEVEMENTS', 'CONTACT'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            className="hover:text-cyber-primary transition-colors duration-300 relative group text-gray-300"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {item}
            <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-cyber-primary transition-all duration-300 group-hover:w-full shadow-[0_0_10px_rgba(0,243,255,0.5)]"></span>
          </a>
        ))}
      </div>
      <button 
        onClick={toggleTheme} 
        className="p-3 rounded-full bg-white/5 hover:bg-cyber-primary/20 border border-white/10 transition-all duration-300"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {theme === 'dark' ? <Sun className="text-cyber-primary w-5 h-5" /> : <Moon className="text-cyber-secondary w-5 h-5" />}
      </button>
    </div>
  </motion.nav>
);

// Hero section
const HeroSection = ({ handleMouseEnter, handleMouseLeave }) => {
  const nameText = useTypewriter(["Yasin Nashrullah"], 120, 60, 3000);
  const buildText = useTypewriter([
    "<Software Development/>", 
    "<Roblox Development/>", 
  ], 80, 40, 2500);

  return (
    <section id="home" className="min-h-[90vh] flex flex-col justify-center relative">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ willChange: "opacity" }}
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="font-mono text-cyber-primary mb-6 text-xl tracking-wide"
        >
          Hello Everyone, I am
        </motion.p>
        
        <div className="mb-6 block mt-2 min-h-[5rem] md:min-h-[6rem]">
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight text-white drop-shadow-2xl">
            {nameText}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-[0.1em] h-[0.9em] bg-cyber-primary ml-2 align-middle shadow-[0_0_15px_rgba(0,243,255,0.8)]"
            />
          </h1>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          className="text-2xl md:text-4xl mb-8 font-mono text-gray-400 mt-4 min-h-[2.5rem]"
        >
          <span>I build </span>
          <span className="text-cyber-secondary font-bold inline-block drop-shadow-[0_0_15px_rgba(188,19,254,0.4)]">
            {buildText}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: 0.4 }}
              className="inline-block w-[0.4em] h-[1em] bg-cyber-secondary ml-1 align-middle"
            />
          </span>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.7 }}
          className="max-w-2xl text-lg text-gray-400 mb-12 leading-relaxed"
        >
          A 2nd-semester Informatics student at Amikom Yogyakarta and 2nd Place IGNITION winner. Focused on foundational software engineering, game development, and logical analysis, ready to contribute as a proactive developer.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, ease: "easeOut", duration: 0.8 }}
          className="flex gap-6"
        >
          <a 
            href="#projects" 
            className="px-8 py-4 bg-cyber-primary text-black font-bold font-mono rounded hover:bg-white hover:text-black transition-all duration-300 shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            VIEW WORK
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 backdrop-blur-md bg-white/5 border border-white/20 rounded hover:border-cyber-primary hover:text-cyber-primary transition-all duration-300 font-mono relative overflow-hidden group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <span className="relative z-10 text-white group-hover:text-cyber-primary transition-colors">CONTACT ME</span>
          </a>
        </motion.div>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, x: 50 }}
        animate={{ opacity: 0.15, scale: 1, x: 0 }}
        transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
        className="absolute top-1/2 right-10 -translate-y-1/2 pointer-events-none hidden lg:block"
        style={{ willChange: "transform, opacity" }}
      >
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
          <Monitor className="w-[28rem] h-[28rem] text-cyber-primary drop-shadow-[0_0_50px_rgba(0,243,255,0.5)]" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Tech stack data
const techSkills = [
  { name: "React.js / Next.js", icon: Layout, category: "Frontend", color: "text-cyber-primary", border: "group-hover:border-cyber-primary/50" },
  { name: "Tailwind CSS", icon: Code2, category: "Styling", color: "text-cyber-primary", border: "group-hover:border-cyber-primary/50" },
  { name: "JavaScript", icon: Terminal, category: "Language", color: "text-yellow-400", border: "group-hover:border-yellow-400/50" },
  { name: "Luau / Roblox", icon: Gamepad2, category: "Game Dev", color: "text-red-400", border: "group-hover:border-red-400/50" },
  { name: "Node.js / Express", icon: Server, category: "Backend", color: "text-green-400", border: "group-hover:border-green-400/50" },
  { name: "Python", icon: Cpu, category: "Language", color: "text-blue-400", border: "group-hover:border-blue-400/50" },
  { name: "SQL / NoSQL", icon: Database, category: "Database", color: "text-purple-400", border: "group-hover:border-purple-400/50" },
  { name: "Git / GitHub", icon: GitBranch, category: "Version Control", color: "text-orange-400", border: "group-hover:border-orange-400/50" }
];

// Project card
const ProjectCard = ({ title, desc, tags, imageUrl, githubUrl, liveUrl, highlight, onMouseEnter, onMouseLeave }) => (
  <motion.div 
    variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { type: "tween", ease: "easeOut", duration: 0.6 } } }}
    whileHover={{ y: -8 }}
    className={`relative backdrop-blur-xl bg-white/5 rounded-2xl overflow-hidden group flex flex-col transition-all duration-500 border ${highlight ? 'border-cyber-primary/50 shadow-[0_0_30px_rgba(0,243,255,0.15)] hover:shadow-[0_0_40px_rgba(0,243,255,0.3)]' : 'border-white/10 hover:border-white/30 hover:shadow-[0_0_25px_rgba(255,255,255,0.05)]'}`}
    onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
    style={{ willChange: "transform, opacity" }}
  >
    <div className="h-48 md:h-56 bg-black/60 relative overflow-hidden shrink-0 border-b border-white/5">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 ease-out" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/20 to-cyber-secondary/20 group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 ease-out" />
      )}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500" />
      {highlight && (
        <div className="absolute top-4 right-4 bg-cyber-primary text-black font-mono text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2 shadow-[0_0_15px_rgba(0,243,255,0.8)]">
          <Award className="w-3 h-3" />
          CHAMPION
        </div>
      )}
    </div>
    <div className="p-8 flex flex-col flex-grow">
      <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyber-primary transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-400 mb-8 flex-grow leading-relaxed">{desc}</p>
      
      <div className="flex flex-wrap gap-2 mb-8">
        {tags.map(tag => (
          <span key={tag} className="text-xs font-mono px-3 py-1 bg-black/50 rounded-full border border-white/10 text-cyber-primary transition-colors group-hover:border-cyber-primary/30">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-6 mt-auto pt-5 border-t border-white/10">
        {githubUrl && (
          <a href={githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-mono text-gray-400 hover:text-white transition-colors">
            <GitBranch className="w-4 h-4" /> Code
          </a>
        )}
        {liveUrl && (
          <a href={liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-mono text-gray-400 hover:text-cyber-primary transition-colors">
            <ExternalLink className="w-4 h-4" /> Live Demo
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

// Achievement card
const CertCard = ({ title, issuer, date, imageUrl, onClick, onMouseEnter, onMouseLeave }) => (
  <motion.div 
    variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { type: "tween", ease: "easeOut", duration: 0.6 } } }}
    whileHover={{ scale: 1.02, x: 5, borderColor: 'var(--color-cyber-primary)' }}
    onClick={onClick}
    onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
    className="backdrop-blur-xl bg-white/5 p-6 rounded-xl flex items-start gap-5 border border-white/10 hover:bg-white/10 transition-all duration-300 group cursor-pointer shadow-lg"
    style={{ willChange: "transform, opacity" }}
  >
    <div className="p-4 bg-black/50 border border-white/5 rounded-xl text-cyber-secondary shrink-0 group-hover:scale-110 group-hover:text-cyber-primary group-hover:border-cyber-primary/30 transition-all duration-300">
      <Award className="w-6 h-6" />
    </div>
    <div className="flex-grow pt-1">
      <h4 className="font-bold text-lg mb-2 text-white group-hover:text-cyber-primary transition-colors duration-300">{title}</h4>
      <p className="text-sm text-gray-400 font-mono mb-3">{issuer}</p>
      <span className="text-xs bg-black/50 border border-white/10 px-3 py-1.5 rounded-full text-gray-300 group-hover:border-cyber-primary/30 group-hover:text-cyber-primary transition-all duration-300">{date}</span>
    </div>
    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center h-full pr-2">
      <span className="text-xs text-cyber-primary font-mono bg-cyber-primary/10 border border-cyber-primary/30 px-4 py-2 rounded-full shadow-[0_0_15px_rgba(0,243,255,0.2)]">View</span>
    </div>
  </motion.div>
);

// Floating socials
const FloatingSocials = ({ handleMouseEnter, handleMouseLeave }) => (
  <motion.div 
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: 1 }}
    className="hidden lg:flex flex-col fixed left-8 top-1/2 -translate-y-1/2 z-50 gap-6 items-center"
  >
    <a href="https://github.com/YasinNashrullah" target="_blank" rel="noreferrer" className="p-2 text-gray-500 hover:text-white hover:scale-110 transition-all duration-300 bg-black/40 border border-white/5 rounded-full hover:border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <GitBranch className="w-5 h-5" />
    </a>
    <a href="https://linkedin.com/in/yasin-nashrullah-85191b289/" target="_blank" rel="noreferrer" className="p-2 text-gray-500 hover:text-blue-400 hover:scale-110 transition-all duration-300 bg-black/40 border border-white/5 rounded-full hover:border-blue-400/30 shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(96,165,250,0.2)]" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <Briefcase className="w-5 h-5" />
    </a>
    <div className="w-[1px] h-24 bg-gradient-to-b from-gray-500 to-transparent mt-2"></div>
  </motion.div>
);

// Main application
const App = () => {
  const [theme, setTheme] = useState('dark');
  const [isHovering, setIsHovering] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [isBooting, setIsBooting] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const innerCursorRef = useRef(null);
  const outerCursorRef = useRef(null);

  useEffect(() => {
    let mouseX = -100;
    let mouseY = -100;
    let outerX = -100;
    let outerY = -100;
    let isActive = true;

    const handlePointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('pointermove', handlePointerMove);

    const animate = () => {
      if (!isActive) return;
      
      outerX += (mouseX - outerX) * 0.15;
      outerY += (mouseY - outerY) * 0.15;

      if (innerCursorRef.current) {
        innerCursorRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (outerCursorRef.current) {
        outerCursorRef.current.style.transform = `translate3d(${outerX}px, ${outerY}px, 0)`;
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);

    return () => {
      isActive = false;
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  useEffect(() => {
    if (isBooting) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isBooting]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
    document.documentElement.classList.toggle('dark');
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  return (
    <div className={`min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-cyber-primary selection:text-black overflow-hidden relative ${theme === 'light' ? 'bg-gray-50 text-gray-900' : ''}`}>
      
      <AnimatePresence>
        {isBooting && <BootScreen onComplete={() => setIsBooting(false)} />}
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-cyber-primary transform origin-left z-[99990] shadow-[0_0_15px_rgba(0,243,255,0.8)]"
        style={{ scaleX }}
      />

      {/* Partikel Latar Belakang */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <motion.div 
          animate={{ y: [0, -30, 0], opacity: [0.15, 0.3, 0.15], scale: [1, 1.1, 1] }} 
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-cyber-primary/20 rounded-full blur-[150px]"
          style={{ willChange: "transform, opacity" }}
        />
        <motion.div 
          animate={{ y: [0, 40, 0], opacity: [0.1, 0.25, 0.1], scale: [1, 1.2, 1] }} 
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-cyber-secondary/20 rounded-full blur-[150px]"
          style={{ willChange: "transform, opacity" }}
        />
      </div>

      <div 
        ref={innerCursorRef}
        className="hidden md:block fixed top-0 left-0 w-2 h-2 bg-cyber-primary rounded-full pointer-events-none z-[9999]"
        style={{ 
          marginLeft: -4, 
          marginTop: -4,
          willChange: 'transform'
        }}
      />
      <div 
        ref={outerCursorRef}
        className={`hidden md:block fixed top-0 left-0 rounded-full pointer-events-none z-[9998] border transition-colors duration-300 ${isHovering ? 'bg-cyber-primary/10 border-cyber-primary/30' : 'border-cyber-primary/50'}`}
        style={{ 
          width: isHovering ? 70 : 40, 
          height: isHovering ? 70 : 40,
          marginLeft: isHovering ? -35 : -20,
          marginTop: isHovering ? -35 : -20,
          willChange: 'transform',
          transition: 'width 0.2s ease, height 0.2s ease, margin 0.2s ease, background-color 0.3s ease, border-color 0.3s ease'
        }}
      />

      { !isBooting && (
        <>
          <NavigationBar theme={theme} toggleTheme={toggleTheme} handleMouseEnter={handleMouseEnter} handleMouseLeave={handleMouseLeave} />
          <FloatingSocials handleMouseEnter={handleMouseEnter} handleMouseLeave={handleMouseLeave} />

          <main className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 space-y-40">
        
        <HeroSection handleMouseEnter={handleMouseEnter} handleMouseLeave={handleMouseLeave} />

        <section id="skills" className="relative">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-white drop-shadow-lg"
          >
            TECH STACK
          </motion.h2>
          
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {techSkills.map((skill, index) => (
              <motion.div 
                key={index}
                variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { type: "tween", ease: "easeOut", duration: 0.5 } } }}
                whileHover={{ y: -5 }}
                onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
                className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center text-center group transition-all duration-300 hover:bg-white/10 shadow-lg hover:shadow-2xl ${skill.border}`}
              >
                <div className={`p-4 rounded-xl bg-black/40 mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-inner ${skill.color}`}>
                  <skill.icon className="w-8 h-8" />
                </div>
                <h3 className="font-bold text-white mb-1 tracking-wide group-hover:text-cyber-primary transition-colors">{skill.name}</h3>
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest">{skill.category}</span>
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="projects">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-white drop-shadow-lg"
          >
            PROJECTS
          </motion.h2>
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.2 } } }}
            className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto"
          >
            <ProjectCard 
              title="NeoRain" 
              desc="Juara 2 Ignition Amikom. Sistem cerdas berbasis AI untuk memprediksi dan memonitor cuaca secara real-time dengan visualisasi data canggih." 
              tags={['React.js', 'Firebase', 'AI']} 
              imageUrl="/sertif/neorain.png"
              githubUrl="https://github.com/YasinNashrullah/NeoRain"
              liveUrl="https://neorain.vercel.app"
              highlight={true}
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            />
            <ProjectCard 
              title="Web Kelas XI FA 2" 
              desc="Website profil dan interaktif untuk kelas XI FA 2 MUHI dengan fitur modern dan animasi dinamis." 
              tags={['HTML', 'CSS', 'JavaScript']} 
              imageUrl="/sertif/webkelas.png"
              githubUrl="https://github.com/YasinNashrullah/FA2MUHI"
              liveUrl="https://xifa2.vercel.app"
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            />
          </motion.div>
        </section>

        <section id="certificates">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-extrabold mb-16 text-center text-white drop-shadow-lg"
          >
            ACHIEVEMENTS
          </motion.h2>
          <motion.div 
            initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.15 } } }}
            className="grid md:grid-cols-2 gap-8"
          >
            <CertCard 
              title="Juara 2 Ignition Amikom" 
              issuer="Universitas Amikom Yogyakarta" 
              date="2025" 
              onClick={() => setSelectedCert("/sertif/E-Sertifikat Yasin Nashrullah IGNITiON.png")}
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            />
            <CertCard 
              title="Belajar Dasar Data Science" 
              issuer="Dicoding Indonesia" 
              date="2024" 
              onClick={() => setSelectedCert("/sertif/DASARDATASCIENCE.png")}
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            />
            <CertCard 
              title="Belajar Dasar Pemrograman Python" 
              issuer="Dicoding Indonesia" 
              date="2024" 
              onClick={() => setSelectedCert("/sertif/PYTHONDASAR.png")}
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            />
            <CertCard 
              title="Belajar Dasar Structured Query Language (SQL)" 
              issuer="Dicoding Indonesia" 
              date="2024" 
              onClick={() => setSelectedCert("/sertif/SQL.png")}
              onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
            />
          </motion.div>
        </section>

        <section id="contact" className="pb-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-3xl mx-auto backdrop-blur-xl bg-white/5 p-10 md:p-14 rounded-[2rem] border border-white/10 shadow-2xl relative overflow-hidden"
            style={{ willChange: "transform, opacity" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-primary/20 rounded-full blur-[50px]"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyber-secondary/20 rounded-full blur-[50px]"></div>
            
            <h2 className="text-4xl font-extrabold text-center mb-12 text-white drop-shadow-md">CONTACT</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <div className="flex items-center gap-4 p-5 rounded-xl bg-black/40 border border-white/10 hover:border-cyber-primary hover:bg-white/5 transition-all group cursor-default" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                <div className="p-3 bg-cyber-primary/10 text-cyber-primary rounded-lg group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-mono text-gray-500 uppercase">Email</p>
                  <p className="text-sm font-medium text-white truncate select-all">yasinnashrullah@gmail.com</p>
                </div>
              </div>

              <a href="https://wa.me/6283830367485" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 rounded-xl bg-black/40 border border-white/10 hover:border-green-400 hover:bg-white/5 transition-all group" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                <div className="p-3 bg-green-400/10 text-green-400 rounded-lg group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-mono text-gray-500 uppercase">WhatsApp</p>
                  <p className="text-sm font-medium text-white">+62 838-3036-7485</p>
                </div>
              </a>

              <a href="https://github.com/YasinNashrullah" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 rounded-xl bg-black/40 border border-white/10 hover:border-white hover:bg-white/5 transition-all group" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                <div className="p-3 bg-white/10 text-white rounded-lg group-hover:scale-110 transition-transform">
                  <GitBranch className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-mono text-gray-500 uppercase">GitHub</p>
                  <p className="text-sm font-medium text-white">YasinNashrullah</p>
                </div>
              </a>

              <a href="https://linkedin.com/in/yasin-nashrullah-85191b289/" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-5 rounded-xl bg-black/40 border border-white/10 hover:border-blue-400 hover:bg-white/5 transition-all group" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                <div className="p-3 bg-blue-400/10 text-blue-400 rounded-lg group-hover:scale-110 transition-transform">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-mono text-gray-500 uppercase">LinkedIn</p>
                  <p className="text-sm font-medium text-white truncate">Yasin Nashrullah</p>
                </div>
              </a>
            </div>
          </motion.div>
        </section>

      </main>

      <footer className="relative z-10 py-10 text-center border-t border-white/5 bg-black/40 font-mono text-sm text-gray-600 backdrop-blur-md">
        <p>&copy; 2026 Yasin Nashrullah. All Systems Nominal.</p>
      </footer>
        </>
      )}

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 md:p-12"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "tween", ease: "easeOut", duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-black/50 rounded-3xl overflow-hidden border border-cyber-primary/30 shadow-[0_0_80px_rgba(0,243,255,0.15)]"
            >
              <button 
                onClick={() => setSelectedCert(null)}
                className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-cyber-primary text-white hover:text-black rounded-full transition-all duration-300 z-10 backdrop-blur-md"
                onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex items-center justify-center p-4">
                <img 
                  src={selectedCert} 
                  alt="Certificate Detail" 
                  className="w-full h-auto max-h-[85vh] object-contain rounded-xl" 
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default App;
