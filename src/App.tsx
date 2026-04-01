import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Video, 
  Palette, 
  Zap, 
  Volume2, 
  Smartphone, 
  Mail, 
  Phone, 
  Instagram, 
  Youtube, 
  ChevronRight,
  MapPin,
  Send,
  Play,
  Layers,
  Sparkles
} from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent. (This is a demo)`);
    setFormData({ name: '', email: '', message: '' });
  };

  const skills = [
    { name: 'Short-form Editing', icon: <Smartphone className="w-6 h-6" />, color: 'from-indigo-500 to-blue-500' },
    { name: 'Color Grading', icon: <Palette className="w-6 h-6" />, color: 'from-violet-500 to-purple-500' },
    { name: 'Motion Graphics', icon: <Zap className="w-6 h-6" />, color: 'from-rose-500 to-orange-500' },
    { name: 'Sound Design', icon: <Volume2 className="w-6 h-6" />, color: 'from-emerald-500 to-teal-500' },
    { name: 'CapCut', icon: <Video className="w-6 h-6" />, color: 'from-blue-500 to-cyan-500' },
    { name: 'Premiere Pro', icon: <Layers className="w-6 h-6" />, color: 'from-purple-500 to-indigo-500' },
    { name: 'DaVinci Resolve', icon: <Sparkles className="w-6 h-6" />, color: 'from-amber-500 to-orange-500' },
  ];

  const projects = [
    {
      title: "Viral TikTok Campaign",
      category: "Short-form",
      description: "Fast-paced editing for a major lifestyle brand.",
      icon: <Smartphone className="w-12 h-12 text-indigo-400/50" />
    },
    {
      title: "Cinematic Travel Reel",
      category: "Cinematic",
      description: "Advanced color grading and sound design.",
      icon: <Palette className="w-12 h-12 text-violet-400/50" />
    },
    {
      title: "Tech Product Launch",
      category: "Motion Graphics",
      description: "Sleek motion graphics and 3D transitions.",
      icon: <Zap className="w-12 h-12 text-rose-400/50" />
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 selection:bg-indigo-500/30">
      {/* Animated Background Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-rose-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-black tracking-tighter text-white flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-gradient-vibrant rounded-xl flex items-center justify-center">
              <Play className="w-5 h-5 fill-white" />
            </div>
            AMO<span className="text-indigo-500">.</span>
          </motion.div>
          <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-[0.2em]">
            {['Work', 'Skills', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-indigo-400 transition-colors relative group">
                {item}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-indigo-500 transition-all group-hover:w-full" />
              </a>
            ))}
          </div>
          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:block px-6 py-2.5 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all"
          >
            Hire Me
          </motion.a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-8">
        <div className="max-w-7xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass mb-10 text-xs font-bold uppercase tracking-[0.2em] text-indigo-300 border-indigo-500/20"
            >
              <MapPin className="w-3.5 h-3.5" /> Based in Ethiopia
            </motion.div>
            <h1 className="text-7xl md:text-[10rem] font-black mb-8 tracking-tighter leading-[0.85]">
              CRAFTING <br />
              <span className="text-gradient">VISUALS</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              Social Media Video Editor turning raw footage into <span className="text-white">high-impact visual stories</span> that dominate the feed.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.a
                href="#work"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 group shadow-xl shadow-white/5"
              >
                View Portfolio
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 glass rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 border-white/10"
              >
                Let's Talk
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-40 px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs uppercase tracking-[0.4em] text-indigo-500 font-black mb-6">Expertise</h2>
              <h3 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">THE TOOLKIT.</h3>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-slate-400 max-w-md text-lg font-medium"
            >
              I use industry-standard software and creative techniques to ensure your content stands out in a crowded digital landscape.
            </motion.p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="glass-card p-10 flex flex-col items-start gap-6 group relative overflow-hidden"
              >
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${skill.color} text-white shadow-lg shadow-indigo-500/10 group-hover:scale-110 transition-transform duration-500`}>
                  {skill.icon}
                </div>
                <span className="text-xl font-black tracking-tight">{skill.name}</span>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-all" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-40 px-8 bg-[#030303]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xs uppercase tracking-[0.4em] text-rose-500 font-black mb-6">Portfolio</h2>
              <h3 className="text-5xl md:text-8xl font-black tracking-tighter leading-none">SELECTED WORK.</h3>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="group relative glass-card overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-white/5 flex items-center justify-center relative">
                  <div className="group-hover:scale-110 transition-transform duration-700 opacity-40">
                    {project.icon}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="w-20 h-20 rounded-full glass flex items-center justify-center cursor-pointer shadow-2xl"
                    >
                      <Play className="w-8 h-8 text-white fill-white" />
                    </motion.div>
                  </div>
                  <div className="absolute top-6 left-6 px-4 py-1.5 glass rounded-full text-[10px] font-black uppercase tracking-widest text-white border-white/10">
                    {project.category}
                  </div>
                </div>
                <div className="p-10 flex-grow">
                  <h4 className="text-2xl font-black mb-4 tracking-tight">{project.title}</h4>
                  <p className="text-slate-400 font-medium leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-40 px-8 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden glass bg-white/5 flex items-center justify-center border-white/10 shadow-3xl">
              <div className="flex flex-col items-center gap-6">
                <div className="w-32 h-32 bg-gradient-vibrant rounded-full blur-2xl opacity-50 animate-pulse" />
                <Video className="w-32 h-32 text-indigo-500/20 absolute" />
                <div className="text-center z-10">
                  <h5 className="text-4xl font-black tracking-tighter">AMO</h5>
                  <p className="text-xs uppercase tracking-[0.3em] font-bold text-slate-500">Video Editor</p>
                </div>
              </div>
            </div>
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-10 glass p-10 rounded-[2rem] border-white/10 shadow-2xl"
            >
              <div className="text-6xl font-black text-indigo-500 mb-2 tracking-tighter">5+</div>
              <div className="text-xs uppercase tracking-[0.2em] font-black text-slate-400">Years of <br />Experience</div>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xs uppercase tracking-[0.4em] text-indigo-500 font-black mb-8">About Me</h2>
            <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-10 leading-none">VISUAL <br />STORYTELLER.</h3>
            <div className="space-y-8 text-xl text-slate-400 font-medium leading-relaxed">
              <p>
                I am a professional social media video editor based in <span className="text-white font-bold underline decoration-indigo-500 underline-offset-8">Ethiopia</span>, dedicated to helping brands and creators grow through high-impact visual content.
              </p>
              <p>
                In today's fast-paced digital world, you only have seconds to capture attention. My passion lies in creating scroll-stopping edits that not only look amazing but also drive engagement and tell a compelling story.
              </p>
              <p>
                Whether it's a high-energy TikTok, a cinematic YouTube vlog, or a polished product showcase, I bring a unique blend of technical skill and creative vision to every project.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 px-8 bg-[#030303]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24">
            <div>
              <h2 className="text-xs uppercase tracking-[0.4em] text-rose-500 font-black mb-8">Get In Touch</h2>
              <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-12 leading-none">LET'S <br />TALK.</h3>
              <p className="text-slate-400 text-xl font-medium mb-16 max-w-md leading-relaxed">
                Have a project in mind? I'm always open to discussing new opportunities and creative collaborations.
              </p>
              
              <div className="space-y-10">
                <a href="tel:0967145146" className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-indigo-400 group-hover:bg-gradient-vibrant group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-indigo-500/20">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-[0.3em] font-black mb-1">Call Me</div>
                    <div className="text-2xl font-black tracking-tight">0967145146</div>
                  </div>
                </a>
                <a href="mailto:jafadessu@gmail.com" className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-indigo-400 group-hover:bg-gradient-vibrant group-hover:text-white transition-all duration-500 shadow-xl group-hover:shadow-indigo-500/20">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-[0.3em] font-black mb-1">Email Me</div>
                    <div className="text-2xl font-black tracking-tight">jafadessu@gmail.com</div>
                  </div>
                </a>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-10 md:p-16 rounded-[3rem] border-white/10 shadow-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full" />
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-4">Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 focus:outline-none focus:border-indigo-500 transition-all font-bold placeholder:text-slate-700"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-4">Email</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 focus:outline-none focus:border-indigo-500 transition-all font-bold placeholder:text-slate-700"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-[0.2em] text-slate-500 mb-4">Message</label>
                  <textarea 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 focus:outline-none focus:border-indigo-500 transition-all font-bold placeholder:text-slate-700 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-6 bg-gradient-vibrant text-white rounded-2xl font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:shadow-2xl hover:shadow-indigo-500/40 transition-all"
                >
                  Send Message <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 relative z-10">
          <div className="text-4xl font-black tracking-tighter flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-vibrant rounded-2xl flex items-center justify-center">
              <Play className="w-6 h-6 fill-white" />
            </div>
            AMO<span className="text-indigo-500">.</span>
          </div>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-widest text-center md:text-left">
            © {new Date().getFullYear()} Amo. All rights reserved. <br className="md:hidden" />
            <span className="text-slate-700 ml-2">Crafted with passion in Ethiopia.</span>
          </p>
          <div className="flex gap-8">
            {[Instagram, Youtube, Smartphone].map((Icon, i) => (
              <motion.a 
                key={i}
                href="#" 
                whileHover={{ y: -5, color: '#6366f1' }}
                className="text-slate-500 transition-colors"
              >
                <Icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[120%] h-40 bg-indigo-500/5 blur-[100px] rounded-full" />
      </footer>
    </div>
  );
}
