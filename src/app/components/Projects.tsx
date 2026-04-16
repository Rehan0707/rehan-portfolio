import { Sun, Heart, Map, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Import Assets
import RoamLogo from '../../imports/RoamLogo.png';
import RoamHome from '../../imports/RoamHome.png';
import RoamMap from '../../imports/RoamMap.png';
import MedicLogo from '../../imports/MedicLogo.jpg';
import SolaceLogo from '../../imports/SolaceLogo.png';
import SolaceWelcome from '../../imports/SolaceWelcome.png';
import SolaceSunTimer from '../../imports/SolaceSunTimer.png';
import SolaceHydration from '../../imports/SolaceHydration.png';
import SolaceSleep from '../../imports/SolaceSleep.png';
import SolaceDashboard from '../../imports/SolaceDashboard.png';
import SolaceInterface from '../../imports/SolaceInterface.png';

function ProjectCard({ project, variants }: { project: any, variants: any }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = project.icon;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      variants={variants}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="bg-white/10 backdrop-blur-[40px] backdrop-saturate-[180%] rounded-[3.5rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/30 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] transition-all hover:bg-white/20 relative group overflow-hidden"
    >
      {/* Glossy Refraction Effect Overlay */}
      <motion.div 
        style={{
          background: useTransform(
            [mouseXSpring, mouseYSpring],
            ([x, y]) => `radial-gradient(circle at ${(x as number + 0.5) * 100}% ${(y as number + 0.5) * 100}%, rgba(255,255,255,0.3) 0%, transparent 70%)`
          )
        }}
        className="absolute inset-0 rounded-[3.5rem] pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      <div style={{ transform: "translateZ(50px)" }} className="relative z-20">
        <div className="flex items-start gap-4 mb-8">
          {project.logoSrc ? (
            <div className="w-20 h-20 rounded-[1.5rem] overflow-hidden shadow-2xl flex-shrink-0 relative bg-white flex items-center justify-center border border-black/5 ring-4 ring-white/20">
              <ImageWithFallback
                src={project.logoSrc}
                alt={`${project.name} App Logo`}
                className="w-[105%] h-[105%] object-cover scale-110"
                style={{ clipPath: 'inset(1% round 1.5rem)' }}
              />
            </div>
          ) : (
            <div 
              className="w-20 h-20 p-2 rounded-2xl flex flex-shrink-0 items-center justify-center shadow-lg"
              style={{ backgroundColor: `${project.color}20` }}
            >
              <Icon className="w-12 h-12" style={{ color: project.color }} />
            </div>
          )}
          <div>
            <h3 className="text-4xl font-bold text-[#1C1C1E] mb-1 tracking-tight">{project.name}</h3>
            <p className="text-[#1C1C1E] font-bold text-lg mb-2 opacity-80">{project.subtitle}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tech.split('•').map((t: string, i: number) => (
                <span key={i} className="px-3 py-1 bg-white/30 rounded-full text-xs font-bold text-[#1C1C1E]/60 border border-white/40">
                  {t.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        {/* Image Gallery */}
        {project.images.length > 0 && (
          <div className="mb-8 overflow-x-auto overflow-y-hidden scrollbar-hide">
            <div className="flex gap-4 pb-4">
              {project.images.map((image: any, imgIndex: number) => (
                <motion.div 
                  key={imgIndex} 
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="flex-shrink-0"
                >
                  <ImageWithFallback
                    src={image.src}
                    alt={image.alt}
                    className="h-[450px] w-auto rounded-3xl shadow-xl object-contain bg-white/20 backdrop-blur-sm border border-white/40"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        )}
        
        <p className="text-xl text-[#1C1C1E]/80 mb-8 leading-relaxed font-medium">{project.description}</p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-bold text-[#1C1C1E] mb-4 text-lg border-b border-black/5 pb-2">Key Features</h4>
            <ul className="space-y-3">
              {project.features.map((feature: string, featureIndex: number) => (
                <li key={featureIndex} className="flex items-start gap-3 text-[#1C1C1E]/70 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-[#1C1C1E] mb-4 text-lg border-b border-black/5 pb-2">Impact</h4>
            <ul className="space-y-3">
              {project.impact.map((item: string, impactIndex: number) => (
                <li key={impactIndex} className="flex items-start gap-3 text-[#1C1C1E]/70 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const projects = [
    {
      name: 'Roam',
      subtitle: 'Your AI Travel Companion',
      tech: 'SwiftUI • MapKit • CoreLocation • AI Integration',
      description: 'An AI-powered travel companion that guides you in real-time based on your location, helping you discover, explore, and experience places effortlessly instead of manually searching for them.',
      features: [
        'Live Exploration with real-time Apple Maps tracking and smart pins',
        'Geo-Triggered Notifications when entering location radiuses (e.g., landmarks)',
        'Personal AI Tour Guide offering history, insights, and chat functionality',
        'Smart Itinerary Generator based on time, location, and preferences'
      ],
      impact: [
        'Eliminates the need for manual searching through automatic, context-aware suggestions',
        'Effectively unites Generative AI with deep native location services'
      ],
      icon: Map,
      color: '#007AFF',
      logoSrc: RoamLogo,
      images: [
        { src: RoamHome, alt: 'Roam Home Screen' },
        { src: RoamMap, alt: 'Roam Map View' }
      ]
    },
    {
      name: 'MEDIC',
      subtitle: 'Personal Health Companion',
      tech: 'SwiftUI • MVVM',
      description: 'A health companion app designed to help non-technical users manage symptoms, medicines, and health records through a clean SwiftUI interface.',
      features: [
        'Symptom-based logic for relevant medicine and action suggestions',
        'Medicine schedule reminders with notification support',
        'Basic health record storage for quick reference',
        'Layouts guided by Apple Human Interface Guidelines'
      ],
      impact: [
        'Simplifies healthcare actions for users who need clear guidance',
        'Shows how code and design can support everyday wellbeing'
      ],
      icon: Heart,
      color: '#1C1C1E',
      logoSrc: MedicLogo,
      images: []
    },
    {
      name: 'SOLACE',
      subtitle: 'Holistic Health Tracker',
      tech: 'SwiftUI • MVVM',
      description: 'A comprehensive health app that helps users manage their daily habits across sunlight exposure, hydration, and sleep monitoring.',
      features: [
        'Multi-pillar health tracking (Sun, Water, Sleep)',
        'Local notification reminders for healthy routines',
        'Minimal dashboard designed for quick daily updates',
        'Distraction-free UI following Apple Design Principles'
      ],
      impact: [
        'Encourages consistent routines through small daily actions',
        'Integrates diverse health metrics into a single, cohesive interface'
      ],
      icon: Sun,
      color: '#1C1C1E',
      logoSrc: SolaceLogo,
      images: [
        { src: SolaceWelcome, alt: 'Welcome Screen' },
        { src: SolaceSunTimer, alt: 'Sun Timer' },
        { src: SolaceHydration, alt: 'Hydration Tracking' },
        { src: SolaceSleep, alt: 'Sleep Tracking' },
        { src: SolaceDashboard, alt: 'App Dashboard' },
        { src: SolaceInterface, alt: 'App Interface' }
      ]
    }
  ];


  return (
    <section id="projects" className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-transparent overflow-hidden scroll-mt-32">
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-extrabold mb-6 text-[#1C1C1E] tracking-tight"
          >
            SwiftUI Projects
          </motion.h2>
          <p className="text-xl text-[#1C1C1E]/60 font-medium">Building with the Apple Human Interface Guidelines in mind.</p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-12"
        >
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} variants={cardVariants} />
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-white/20 backdrop-blur-[60px] rounded-[3.5rem] p-10 md:p-14 shadow-2xl border border-white/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)]"
        >
          <h3 className="text-3xl font-bold mb-8 text-[#1C1C1E] tracking-tight">Why This Work Fits the Academy</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Built multiple SwiftUI apps with readable MVVM structure",
              "Practiced Git, GitHub, pull requests, and documented project work",
              "Focused on clean UI, accessibility, and Apple-style product polish",
              "Uses DSA practice and debugging to strengthen problem-solving"
            ].map((text, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <ChevronRight className="w-6 h-6 text-blue-500" />
                </div>
                <p className="text-[#1C1C1E]/80 font-semibold leading-snug">{text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

