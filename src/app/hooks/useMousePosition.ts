import { useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function useMousePosition() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const [hoverType, setHoverType] = useState<'none' | 'button' | 'link'>('none');

  const springX = useSpring(mouseX, { damping: 50, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 200 });
  const cursorX = useSpring(rawX, { damping: 30, stiffness: 250 });
  const cursorY = useSpring(rawY, { damping: 30, stiffness: 250 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Normalized values (-0.5 to 0.5) for parallax
      mouseX.set((clientX / innerWidth) - 0.5);
      mouseY.set((clientY / innerHeight) - 0.5);
      
      // Raw pixel values for cursor
      rawX.set(clientX);
      rawY.set(clientY);

      // Simple hover detection
      const target = e.target as HTMLElement;
      if (target.closest('button') || target.closest('a')) {
        setHoverType(target.closest('button') ? 'button' : 'link');
      } else {
        setHoverType('none');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, rawX, rawY]);

  return { mouseX, mouseY, springX, springY, cursorX, cursorY, hoverType };
}
