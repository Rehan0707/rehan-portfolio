import { Mail, Phone, Github, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

export function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="contact" className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-transparent overflow-hidden scroll-mt-32">
      <div className="max-w-5xl mx-auto w-full text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-extrabold mb-8 text-[#1C1C1E] tracking-tight"
          >
            Let's Build With Purpose
          </motion.h2>
          <p className="text-2xl md:text-3xl text-[#1C1C1E]/70 max-w-3xl mx-auto italic font-medium leading-relaxed">
            "I want to learn with builders, solve meaningful problems, and create iOS experiences that feel simple, useful, and human."
          </p>
        </motion.div>
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white/20 backdrop-blur-[60px] rounded-[3.5rem] p-10 md:p-14 shadow-2xl border border-white/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)]"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { 
                href: "mailto:RehanSanadi0707@gmail.com", 
                icon: Mail, 
                label: "Email", 
                value: "RehanSanadi0707@gmail.com",
                color: "text-blue-500",
                bg: "bg-blue-500/10"
              },
              { 
                href: "tel:+919890786572", 
                icon: Phone, 
                label: "Phone", 
                value: "+91 9890786572",
                color: "text-green-500",
                bg: "bg-green-500/10"
              },
              { 
                href: "https://github.com/Rehan0707", 
                icon: Github, 
                label: "GitHub", 
                value: "github.com/Rehan0707",
                color: "text-[#1C1C1E]",
                bg: "bg-[#1C1C1E]/10"
              },
              { 
                href: "https://linkedin.com/in/rehan-sanadi-559151366", 
                icon: Linkedin, 
                label: "LinkedIn", 
                value: "rehan-sanadi-559151366",
                color: "text-blue-700",
                bg: "bg-blue-700/10"
              }
            ].map((link, i) => (
              <motion.a 
                key={i}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={link.href}
                target={link.href.startsWith('http') ? "_blank" : undefined}
                rel={link.href.startsWith('http') ? "noopener noreferrer" : undefined}
                className="flex items-center gap-6 p-8 bg-white/40 border border-white/60 rounded-[2.5rem] hover:bg-white/60 transition-all shadow-sm group"
              >
                <div className={`p-4 ${link.bg} rounded-[1.5rem] group-hover:scale-110 transition-transform`}>
                  <link.icon className={`w-8 h-8 ${link.color}`} />
                </div>
                <div className="text-left">
                  <div className="text-sm text-[#1C1C1E]/50 font-bold uppercase mb-1 tracking-wider">{link.label}</div>
                  <div className="text-xl text-[#1C1C1E] font-bold break-all">{link.value}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-[#1C1C1E]/40 text-base font-bold tracking-widest uppercase"
        >
          © 2026 Rehan Sanadi • Crafted with passion
        </motion.div>
      </div>
    </section>
  );
}

