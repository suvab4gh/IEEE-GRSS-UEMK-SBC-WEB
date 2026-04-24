import { motion } from 'motion/react';
import { ArrowRight, Satellite, Globe2, Radio, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { logos } from '../lib/logos';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-24">
      {/* Hero Section */}
      <section className="relative pt-20 lg:pt-32 flex flex-col items-center justify-center text-center min-h-[70vh] md:min-h-[85vh] overflow-hidden">
        <div className="relative z-20 flex flex-col items-center w-full px-4 mt-8 md:mt-16">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring" }}
          className="w-48 h-48 md:w-64 md:h-64 mb-8 relative flex items-center justify-center group"
        >
          
          <motion.div 
            animate={{ y: [-5, 5, -5] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-full h-full relative z-10"
          >
             {/* Main Student Branch Chapter Logo */}
             <img 
              src={logos.sbc} 
              alt="IEEE GRSS UEMK Logo" 
              className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-500 group-hover:drop-shadow-[0_0_25px_rgba(0,229,255,0.5)]"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            {/* Fallback composition if image is missing */}
            <div className="hidden flex-col items-center justify-center w-full h-full text-center">
              <img src={logos.ieee} className="h-6 md:h-10 invert opacity-90 mb-1.5 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" alt="IEEE" />
              <span className="text-sm md:text-base font-bold text-brand-cyan leading-none mb-0.5 tracking-wider drop-shadow-md">GRSS</span>
              <span className="text-[10px] md:text-xs font-bold text-white leading-none tracking-widest drop-shadow-md">UEMK</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.h1 
          initial="hidden" animate="visible" variants={fadeIn}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tighter mb-6 text-white"
        >
          Exploring Earth Through <br/>
          <span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan to-brand-green"
            style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
          >
            Technology
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl font-light mb-10"
        >
          IEEE Geoscience and Remote Sensing Society (GRSS) Student Branch Chapter at UEM Kolkata.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Link to="/contact" className="group relative inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-medium overflow-hidden hover:scale-105 transition-transform duration-300">
            <span className="relative z-10">Join the Chapter</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-cyan to-brand-green opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </Link>
        </motion.div>
        </div>
      </section>

      {/* About IEEE & GRSS Split */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
          className="glass-card p-8 md:p-12 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Globe2 className="w-32 h-32 text-brand-cyan" />
          </div>
          <h2 className="text-2xl font-display font-semibold mb-4 text-white">About IEEE</h2>
          <p className="text-slate-400 leading-relaxed mb-6 font-light">
            The Institute of Electrical and Electronics Engineers (IEEE) is the world's largest technical professional organization dedicated to advancing technology for the benefit of humanity.
          </p>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-cyan mb-2">Why it matters for students</h3>
          <p className="text-sm text-slate-500 font-light">
            Gain foundational knowledge, connect with global professionals, and access exclusive resources that shape your career before it even begins.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
          className="glass-card p-8 md:p-12 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
            <Map className="w-32 h-32 text-brand-green" />
          </div>
          <h2 className="text-2xl font-display font-semibold mb-4 text-white">About GRSS</h2>
          <p className="text-slate-400 leading-relaxed mb-6 font-light">
            The Geoscience and Remote Sensing Society focuses on the theory, concepts, and techniques of science and engineering as they apply to the remote sensing of the earth, oceans, atmosphere, and space.
          </p>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-green mb-2">Real-world applications</h3>
          <p className="text-sm text-slate-500 font-light">
            Satellite imagery analysis, climate change tracking, disaster management, and global environmental observation.
          </p>
        </motion.div>
      </section>

      {/* Why Join Us */}
      <section className="w-full">
        <div className="text-center mb-16">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-3xl md:text-4xl font-display font-semibold text-white mb-4">
            Why Join the Chapter?
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="text-slate-400 mx-auto max-w-2xl font-light">
            Step beyond the classroom. Engage with real-world technical problems and a community of innovators.
          </motion.p>
        </div>

        <motion.div 
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { title: "Networking", desc: "Connect with industry leaders and like-minded peers.", icon: Globe2 },
            { title: "Research", desc: "Collaborate on cutting-edge geoscience projects.", icon: Satellite },
            { title: "Workshops", desc: "Hands-on training in GIS, remote sensing, and more.", icon: Radio },
            { title: "Exposure", desc: "Showcase your work globally at IEEE conferences.", icon: Map }
          ].map((item, i) => (
            <motion.div key={i} variants={fadeIn} className="p-6 border border-white/5 bg-white/[0.02] rounded-2xl hover:bg-white/[0.04] transition-colors relative">
              <div className="w-12 h-12 bg-brand-cyan/10 rounded-xl flex items-center justify-center mb-6 text-brand-cyan">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-medium text-white mb-2">{item.title}</h3>
              <p className="text-slate-400 text-sm font-light">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Achievements / CTA */}
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-brand-blue/50 to-brand-black p-10 md:p-20 text-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
          <span className="px-4 py-1.5 rounded-full border border-brand-green/30 bg-brand-green/10 text-brand-green text-xs font-semibold tracking-widest uppercase mb-8 inline-block">
            Milestones
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-semibold text-white mb-6">
            Driving Innovation at IEEE GRSS UEMK SBC
          </h2>
          <p className="text-lg text-slate-300 font-light mb-12">
            Our chapter actively participates in organizing major technical symposiums, workshops, and Hackathons, providing a launchpad for future engineers.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-brand-cyan text-brand-blue hover:bg-brand-cyan/90 rounded-full font-semibold transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.4)]">
            Become a Member Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Affiliations & Chapters Marquee / Row */}
      <section className="pt-24 border-t border-white/5 w-full flex flex-col items-center justify-center opacity-60 hover:opacity-100 transition-opacity duration-500">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-8 font-semibold">Affiliated Hubs & Organizations</p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 max-w-5xl mx-auto">
          {/* Using text/styled components acting as logos where precise SVGs were not provided */}
          <a href="https://www.ieee.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
            <img src={logos.ieee} alt="IEEE" className="h-8 md:h-12 object-contain" />
          </a>
          <a href="https://ewh.ieee.org/r10/calcutta/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center justify-center grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all" title="IEEE Kolkata Section">
            <img src={logos.ieee} alt="IEEE" className="h-6 md:h-9 object-contain" />
            <div className="w-full bg-white h-[2px] my-1" />
            <span className="text-white font-bold text-[8px] md:text-[10px] tracking-widest font-sans leading-none uppercase">Kolkata Section</span>
          </a>
          <a href="https://iem.edu.in/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
            <img src={logos.iem} alt="IEM" className="h-10 md:h-14 object-contain" />
          </a>
          <a href="https://uem.edu.in/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
            <img src={logos.uem} alt="UEM" className="h-10 md:h-14 object-contain" />
          </a>
          <a href="https://www.grss-ieee.org" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all">
            <img src={logos.grss} alt="GRSS" className="h-12 md:h-16 object-contain" />
          </a>
        </div>
      </section>
    </div>
  );
}
