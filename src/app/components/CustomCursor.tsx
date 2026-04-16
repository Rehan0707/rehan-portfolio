import { motion } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';
import { useEffect, useState } from 'react';

export function CustomCursor() {
  const { cursorX, cursorY, hoverType } = useMousePosition();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    if (typeof window !== 'undefined') setIsVisible(true);

    return () => {
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const variants = {
    none: {
      scale: 1,
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      width: '250px',
      height: '250px',
    },
    button: {
      scale: 1.5,
      backgroundColor: 'rgba(0, 122, 255, 0.12)',
      width: '300px',
      height: '300px',
    },
    link: {
      scale: 1.3,
      backgroundColor: 'rgba(88, 86, 214, 0.12)',
      width: '280px',
      height: '280px',
    }
  };

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        x: cursorX,
        y: cursorY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={hoverType}
      variants={variants}
      className="fixed top-0 left-0 rounded-full pointer-events-none z-[5] blur-[80px] transition-colors duration-500 hidden md:block"
    />
  );
}
