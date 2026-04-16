import { motion } from 'framer-motion';
import { Apple, Cpu, Braces, Globe, Github, Layers } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Apple Development',
      icon: Apple,
      items: ['Swift', 'SwiftUI', 'Xcode', 'iOS Simulator', 'Apple HIG']
    },
    {
      title: 'Architecture',
      icon: Layers,
      items: ['MVVM', 'Component-Based Design', 'Local Notifications', 'Basic REST APIs']
    },
    {
      title: 'Programming',
      icon: Braces,
      items: ['Objective-C (Basic)', 'Java', 'C++', 'Python', 'JavaScript']
    },
    {
      title: 'Web Basics',
      icon: Globe,
      items: ['HTML', 'CSS', 'Responsive UI']
    },
    {
      title: 'Professional Skills',
      icon: Github,
      items: ['Git', 'GitHub', 'Debugging', 'Code Reviews', 'Presentation']
    },
    {
      title: 'Core Concepts',
      icon: Cpu,
      items: ['Data Structures', 'Algorithms', 'OOP', 'Problem Solving']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="skills" className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-transparent overflow-hidden scroll-mt-32">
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
            Academy-Ready Skills
          </motion.h2>
          <p className="text-xl text-[#1C1C1E]/60 font-medium max-w-2xl mx-auto">
            A diverse toolkit built on strong fundamentals and a deep passion for the Apple ecosystem.
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div 
                key={index}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
                className="group bg-white/10 backdrop-blur-[40px] backdrop-saturate-[150%] rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/30 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] transition-all hover:bg-white/20 relative overflow-hidden"
              >
                {/* Subtle Refraction Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500/20 transition-colors">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-3xl font-bold text-[#1C1C1E] tracking-tight">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {category.items.map((skill, skillIndex) => (
                      <motion.span 
                        key={skillIndex}
                        whileHover={{ 
                          scale: 1.1, 
                          backgroundColor: 'rgba(255,255,255,0.9)',
                          boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                        }}
                        className="px-5 py-2.5 bg-white/40 backdrop-blur-md border border-white/50 text-[#1C1C1E] rounded-full text-sm font-bold cursor-default shadow-sm transition-all"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}


