import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { motion, useTransform } from 'framer-motion';
import { useMousePosition } from './hooks/useMousePosition';

export default function App() {
  const { springX, springY } = useMousePosition();

  const orb1X = useTransform(springX, [ -0.5, 0.5], [ -100, 100]);
  const orb1Y = useTransform(springY, [ -0.5, 0.5], [ -80, 80]);
  
  const orb2X = useTransform(springX, [ -0.5, 0.5], [ 100, -100]);
  const orb2Y = useTransform(springY, [ -0.5, 0.5], [ 80, -80]);

  const orb3X = useTransform(springX, [ -0.5, 0.5], [ -50, 50]);
  const orb3Y = useTransform(springY, [ -0.5, 0.5], [ 50, -50]);

  return (
    <div className="relative min-h-screen bg-[#F0F0F5] selection:bg-purple-300/50">
      <CustomCursor />
      {/* Global VisionOS Ambient Wallpaper */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          style={{ x: orb1X, y: orb1Y }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-blue-300/40 rounded-full blur-[160px]"
        />
        <motion.div 
          style={{ x: orb2X, y: orb2Y }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[-20%] right-[-10%] w-[80vw] h-[80vw] bg-fuchsia-300/30 rounded-full blur-[160px]"
        />
        <motion.div 
          style={{ x: orb3X, y: orb3Y }}
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 5 }}
          className="absolute top-[30%] right-[30%] w-[60vw] h-[60vw] bg-indigo-300/30 rounded-full blur-[160px]"
        />
      </div>

      <div className="relative z-10 w-full overflow-x-hidden">
        <Navigation />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </div>
    </div>
  );
}
