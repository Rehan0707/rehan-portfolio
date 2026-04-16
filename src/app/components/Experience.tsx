import { Briefcase, GraduationCap, Award, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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

  const experiences = [
    {
      type: 'Experience',
      title: 'Software Developer Intern',
      company: 'Neuroverse Software Solutions',
      period: 'Jan 2026 - Present',
      icon: Briefcase,
      points: [
        'Contribute to UI and feature development for internal and client applications',
        'Implement Swift and SwiftUI components under senior developer guidance',
        'Collaborate using Git, pull requests, and code reviews',
        'Use Xcode debugging tools and logs to diagnose issues in existing codebases'
      ]
    },
    {
      type: 'Education',
      title: 'B.Tech (First Year)',
      company: 'Sanjay Ghodawat University, Kolhapur',
      period: 'Jun 2025 - Present',
      icon: GraduationCap,
      description: 'Relevant focus: programming fundamentals, OOP, data structures, and basic software engineering concepts.'
    },
    {
      type: 'Accomplishments',
      title: 'Achievements',
      icon: Award,
      points: [
        'Finalist in the OpenAI x NxtWave Buildathon',
        'Gold Medalist in Boxing, showing discipline, resilience, and competitive focus',
        'Active GitHub user with ongoing commits, version control usage, and documented projects',
        'Regular DSA practice to strengthen structured problem-solving'
      ]
    }
  ];

  return (
    <section id="experience" className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-transparent overflow-hidden scroll-mt-32">
      <div className="max-w-5xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-extrabold mb-6 text-[#1C1C1E] tracking-tight"
          >
            Experience & Growth
          </motion.h2>
          <p className="text-xl text-[#1C1C1E]/60 font-medium max-w-2xl mx-auto">
            A track record of professional development, academic excellence, and personal discipline.
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          {experiences.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div 
                key={index}
                variants={cardVariants}
                whileHover={{ y: -5, scale: 1.01, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
                className="group bg-white/10 backdrop-blur-[40px] backdrop-saturate-[150%] rounded-[3.5rem] p-10 md:p-14 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/30 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)] transition-all hover:bg-white/20 relative overflow-hidden"
              >
                {/* Refraction Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex flex-col md:flex-row md:items-start gap-10 relative z-10">
                  <div className="p-6 bg-blue-500/10 rounded-[2.5rem] self-start md:self-auto group-hover:bg-blue-500/20 transition-colors shadow-sm">
                    <Icon className="w-10 h-10 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                      <div>
                        <h3 className="text-4xl font-bold text-[#1C1C1E] tracking-tight">{exp.title}</h3>
                        {exp.company && <p className="text-2xl text-blue-600 font-bold mt-1.5">{exp.company}</p>}
                      </div>
                      {exp.period && (
                        <span className="px-6 py-2.5 bg-white/40 backdrop-blur-md rounded-full text-sm font-bold text-[#1C1C1E]/60 border border-white/40 shadow-sm">
                          {exp.period}
                        </span>
                      )}
                    </div>
                    
                    {exp.points ? (
                      <ul className="grid md:grid-cols-2 gap-x-12 gap-y-5">
                        {exp.points.map((point, pIndex) => (
                          <li key={pIndex} className="flex items-start gap-3 text-lg text-[#1C1C1E]/70 font-medium leading-snug">
                            <ChevronRight className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-2xl text-[#1C1C1E]/70 leading-relaxed font-medium">
                        {exp.description}
                      </p>
                    )}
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
