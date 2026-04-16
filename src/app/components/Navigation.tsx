import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const sectionsRef = useRef<string[]>(['home', 'about', 'skills', 'projects', 'experience', 'contact']);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (window.scrollY < 50) {
        setActiveTab('Home');
      }
    };

    const sectionElements = sectionsRef.current.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const sectionRatios = new Map<string, number>();

    const observerOptions = {
      root: null,
      rootMargin: '-25% 0px -25% 0px', // Narrower margin to be more specific
      threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        sectionRatios.set(entry.target.id, entry.intersectionRatio);
      });

      let bestSectionId = '';
      let maxRatio = -1;

      sectionRatios.forEach((ratio, id) => {
        if (ratio > maxRatio) {
          maxRatio = ratio;
          bestSectionId = id;
        }
      });

      if (bestSectionId && maxRatio > 0) {
        const label = bestSectionId === 'home' ? 'Home' : 
                      bestSectionId.charAt(0).toUpperCase() + bestSectionId.slice(1);
        setActiveTab(label);
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    sectionElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: typeof navItems[0]) => {
    e.preventDefault();
    const element = document.querySelector(item.href);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 128; // Align with scroll-mt-32
      window.scrollTo({ top: topOffset, behavior: 'smooth' });
      setIsMobileMenuOpen(false);
      setActiveTab(item.label);
    }
  };

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl flex justify-center">
        <motion.div 
          layout
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`flex flex-col overflow-hidden transition-all duration-500 rounded-[2.5rem] border ${
            isScrolled || isMobileMenuOpen
              ? 'bg-white/40 backdrop-blur-[50px] border-white/50 shadow-[0_12px_40px_rgba(0,0,0,0.12)]'
              : 'bg-white/20 backdrop-blur-[25px] border-white/30 shadow-xl'
          } shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]`}
        >
          <div className="px-6 py-4 flex items-center justify-between w-full h-14 gap-8">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, navItems[0])}
              className="text-lg font-black text-[#1C1C1E] tracking-tighter flex-shrink-0 hover:opacity-70 transition-opacity"
            >
              REHAN SANADI
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.label;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`relative px-4 py-1.5 transition-colors text-sm font-bold whitespace-nowrap ${
                      isActive ? 'text-[#1C1C1E]' : 'text-[#1C1C1E]/40 hover:text-[#1C1C1E]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-white/70 backdrop-blur-xl rounded-full -z-10 shadow-sm border border-white/50"
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-1.5 bg-white/30 rounded-full text-[#1C1C1E] hover:bg-white/50 transition-all flex-shrink-0 border border-white/40"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden border-t border-white/10"
              >
                <div className="px-6 py-6 space-y-2 flex flex-col items-center">
                  {navItems.map((item, idx) => (
                    <motion.a
                      key={item.label}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.05 }}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item)}
                      className={`w-full text-center py-4 rounded-2xl transition-all ${
                        activeTab === item.label 
                          ? 'bg-white/50 text-[#1C1C1E] font-bold shadow-sm border border-white/50' 
                          : 'text-[#1C1C1E]/50 hover:bg-white/10'
                      } text-lg font-bold`}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </nav>
    </>
  );
}