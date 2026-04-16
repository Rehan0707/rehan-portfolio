import { motion } from 'framer-motion';

export function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="about" className="relative min-h-screen flex items-center justify-center px-6 py-32 bg-transparent overflow-hidden scroll-mt-32">

      <div className="max-w-6xl mx-auto relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.h2 
            className="text-5xl md:text-7xl font-extrabold mb-6 text-[#1C1C1E] tracking-tight"
          >
            Academy-Focused Profile
          </motion.h2>
          <p className="text-xl text-[#1C1C1E]/60 font-medium max-w-2xl mx-auto">
            A developer's journey driven by curiosity, design, and the desire to build human-centered technology.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white/20 backdrop-blur-[60px] rounded-[3.5rem] p-10 md:p-14 shadow-2xl border border-white/40 shadow-[inset_0_1px_2px_rgba(255,255,255,0.6)]"
          >
            <motion.div variants={itemVariants} className="inline-flex px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-600 text-sm font-bold uppercase tracking-wider mb-6">
              My Motivation
            </motion.div>
            <motion.p variants={itemVariants} className="text-2xl text-[#1C1C1E] mb-8 leading-relaxed font-semibold">
              I am an enthusiastic first-year B.Tech student and iOS developer who learns by building.
              My strongest work sits at the intersection of health, simple interaction design, and
              reliable SwiftUI implementation.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-xl text-[#1C1C1E]/70 mb-12 leading-relaxed font-medium">
              I am applying to the Apple Developer Academy to grow through challenge-based learning,
              collaboration, design thinking, and real product development. My goal is to turn practical
              problems into apps that feel clear, accessible, and useful for everyday people.
            </motion.p>

            <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { label: 'Code', value: 'SwiftUI, MVVM' },
                { label: 'Design', value: 'HIG, Accessibility' },
                { label: 'Mindset', value: 'Discipline, Growth' }
              ].map((stat, i) => (
                <div key={i} className="p-6 bg-white/30 rounded-3xl border border-white/40">
                  <div className="text-sm text-[#1C1C1E]/50 font-bold uppercase mb-1">{stat.label}</div>
                  <div className="text-[#1C1C1E] font-bold">{stat.value}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-[3.5rem] overflow-hidden shadow-2xl border border-white/20 bg-[#1C1C1E]/95 backdrop-blur-2xl p-8 md:p-10 text-sm text-[#E5E5EA] font-mono shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]"
          >
            <div className="flex gap-2 mb-8 pb-6 border-b border-white/10">
              <div className="w-3.5 h-3.5 rounded-full bg-[#FF5F57]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#FEB62C]" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#28C840]" />
              <span className="ml-4 text-white/30 font-medium">PassionView.swift</span>
            </div>
            <pre className="!bg-transparent m-0 overflow-x-auto text-base leading-relaxed">
              <code className="language-swift">
<span className="text-[#F47067]">import</span> SwiftUI<br/><br/>
<span className="text-[#F47067]">struct</span> <span className="text-[#6CB6FF]">PassionView</span>: <span className="text-[#D2A8FF]">View</span> {'{'}<br/>
{'    '}<span className="text-[#D2A8FF]">@State</span> <span className="text-[#F47067]">private var</span> isLearning <span className="text-white">=</span> <span className="text-[#F47067]">true</span><br/><br/>
{'    '}<span className="text-[#F47067]">var</span> body: <span className="text-[#F47067]">some</span> <span className="text-[#D2A8FF]">View</span> {'{'}<br/>
{'        '}<span className="text-[#D2A8FF]">VStack</span>(alignment: .leading, spacing: <span className="text-[#79C0FF]">16</span>) {'{'}<br/>
{'            '}<span className="text-[#D2A8FF]">Text</span>(<span className="text-[#A5D6FF]">"SwiftUI is the future"</span>)<br/>
{'                '}.<span className="text-[#D2A8FF]">font</span>(.title.bold())<br/>
{'                '}.<span className="text-[#D2A8FF]">foregroundStyle</span>(.tint)<br/><br/>
{'            '}<span className="text-[#D2A8FF]">AppleAcademyBadge</span>()<br/>
{'                '}.<span className="text-[#D2A8FF]">scaleEffect</span>(isLearning ? <span className="text-[#79C0FF]">1.1</span> : <span className="text-[#79C0FF]">1.0</span>)<br/>
{'        '}{'}'}<br/>
{'        '}.<span className="text-[#D2A8FF]">onAppear</span> {'{'}<br/>
{'            '}<span className="text-[#D2A8FF]">withAnimation</span>(.spring()) {'{'}<br/>
{'                '}isLearning <span className="text-white">=</span> <span className="text-[#F47067]">true</span><br/>
{'            '}{'}'}<br/>
{'        '}{'}'}<br/>
{'    '}{'}'}<br/>
{'}'}
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

