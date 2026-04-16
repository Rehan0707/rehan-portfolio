import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Code2, ChevronRight } from 'lucide-react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden bg-transparent scroll-mt-32">
      {/* Advanced Animated Mesh & Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ x: [-50, 50, -50], y: [-20, 30, -20], scale: [1, 1.1, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-200/40 rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ x: [50, -50, 50], y: [20, -30, 20], scale: [1, 1.2, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-purple-200/40 rounded-full blur-[120px]"
        />
        {/* Small floating specs */}
        <motion.div
          animate={{ y: [-10, 10, -10], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 w-4 h-4 bg-blue-400/30 blur-sm rounded-full"
        />
        <motion.div
          animate={{ y: [10, -10, 10], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-purple-400/30 blur-sm rounded-full"
        />
      </div>

      <motion.div 
        className="relative z-10 max-w-5xl mx-auto text-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="mb-12 relative">
          <motion.h1 
            variants={itemVariants} 
            className="text-6xl sm:text-8xl md:text-[10rem] font-black mb-10 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-gray-950 via-gray-800 to-gray-500 leading-[0.9]"
          >
            REHAN SANADI
          </motion.h1>
          <motion.p variants={itemVariants} className="text-3xl md:text-6xl text-[#1C1C1E] font-extrabold mb-10 tracking-tight leading-tight">
            Crafting fluid, native <br className="hidden md:block" /> iOS experiences.
          </motion.p>
          <motion.p variants={itemVariants} className="max-w-3xl mx-auto text-xl md:text-2xl text-[#1C1C1E]/70 leading-relaxed font-semibold">
            First-year B.Tech student obsessed with SwiftUI, Apple Human Interface Guidelines, and turning complex problems into elegant mobile solutions.
          </motion.p>
        </div>
        
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-5 mb-14 text-[#1C1C1E]/70 font-bold">
          <motion.div 
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.9)', y: -2 }} 
            className="flex items-center gap-3 px-8 py-4 bg-white/60 backdrop-blur-xl rounded-full shadow-lg border border-white/80 cursor-default transition-all"
          >
            <MapPin className="w-5 h-5 text-blue-500" />
            <span>Ichalkaranji, Kolhapur</span>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.9)', y: -2 }} 
            className="flex items-center gap-3 px-8 py-4 bg-white/60 backdrop-blur-xl rounded-full shadow-lg border border-white/80 cursor-default transition-all"
          >
            <Code2 className="w-5 h-5 text-purple-500" />
            <span>SwiftUI & MVVM Specialist</span>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-6 mb-20">
          <motion.a
            whileHover={{ scale: 1.05, y: -4, boxShadow: '0 20px 40px rgba(0, 122, 255, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#projects');
              if (element) {
                const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 128;
                window.scrollTo({ top: topOffset, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-3 px-12 py-6 bg-[#007AFF] text-white rounded-full text-lg font-black shadow-2xl hover:bg-[#0066CC] transition-all"
          >
            <span>Explore Work</span>
            <ChevronRight className="w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.05, y: -4, backgroundColor: 'white' }}
            whileTap={{ scale: 0.95 }}
            href="mailto:RehanSanadi0707@gmail.com" 
            className="flex items-center gap-3 px-12 py-6 bg-white/80 backdrop-blur-xl text-[#1C1C1E] rounded-full text-lg font-black shadow-2xl border border-white/50 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,1)]"
          >
            <Mail className="w-6 h-6" />
            <span>Get in Touch</span>
          </motion.a>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center gap-10">
          <motion.a 
            whileHover={{ scale: 1.2, rotate: 8, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="https://github.com/Rehan0707" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-5 bg-white/60 backdrop-blur-md rounded-full shadow-lg border border-white/60 hover:shadow-2xl transition-all"
          >
            <Github className="w-7 h-7 text-[#1C1C1E]" />
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.2, rotate: -8, y: -5 }}
            whileTap={{ scale: 0.9 }}
            href="https://linkedin.com/in/rehan-sanadi-559151366" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-5 bg-white/60 backdrop-blur-md rounded-full shadow-lg border border-white/60 hover:shadow-2xl transition-all"
          >
            <Linkedin className="w-7 h-7 text-[#1C1C1E]" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
