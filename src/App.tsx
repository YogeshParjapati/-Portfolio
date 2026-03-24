import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Layers, 
  Cpu, 
  Send, 
  ChevronRight,
  Terminal,
  User,
  Briefcase,
  MessageSquare
} from 'lucide-react';

const PROJECTS = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack online store with real-time inventory and payment integration.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    link: "#",
    github: "#"
  },
  {
    title: "DevConnect",
    description: "Social network for developers to share snippets and collaborate on projects.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    link: "#",
    github: "#"
  },
  {
    title: "AI Image Generator",
    description: "Web app that generates images from text prompts using stable diffusion APIs.",
    tech: ["React", "Python", "FastAPI", "AWS"],
    link: "#",
    github: "#"
  }
];

const SKILLS = [
  { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "PostgreSQL", "MongoDB", "GraphQL"] },
  { category: "Tools", items: ["Git", "Docker", "AWS", "Vercel", "Linux"] }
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

export default function App() {
  const [activeTab, setActiveTab] = useState('projects');
  const [isScrolled, setIsScrolled] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      if (res.ok) {
        setFormStatus('success');
        setContactForm({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 3000);
      }
    } catch (err) {
      console.error(err);
      setFormStatus('idle');
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            className="font-mono font-bold text-xl tracking-tighter cursor-pointer"
          >
            YOGESH<span className="text-blue-600">.DEV</span>
          </motion.div>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                whileHover={{ y: -2, color: '#2563eb' }}
                className="transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center section-padding relative overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 -z-10 opacity-30"
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100 rounded-full blur-3xl" />
        </motion.div>

        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block py-1 px-3 rounded-full bg-blue-50 text-blue-600 text-xs font-bold tracking-widest uppercase mb-6"
            >
              Full Stack Developer
            </motion.span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9]">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="block"
              >Building digital</motion.span>
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
              >experiences</motion.span> <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >that matter.</motion.span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 1 }}
              className="text-xl text-gray-600 max-w-2xl mb-10 leading-relaxed"
            >
              Hi, I'm Yogesh. I specialize in crafting high-performance web applications 
              using modern technologies. From pixel-perfect frontends to scalable backends.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a 
                href="#projects" 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                View My Work <ChevronRight size={18} />
              </motion.a>
              <div className="flex gap-4 items-center px-4">
                {[Github, Linkedin, Mail].map((Icon, i) => (
                  <motion.a 
                    key={i}
                    href="#" 
                    whileHover={{ y: -5, color: '#2563eb' }}
                    className="p-2 transition-colors"
                  >
                    <Icon size={24} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
            className="aspect-square bg-gray-100 rounded-3xl overflow-hidden relative group shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800&h=800" 
              alt="Yogesh" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="absolute inset-0 border-[16px] border-white/20 m-6 rounded-2xl pointer-events-none" 
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <User className="text-blue-600" />
              </motion.div>
              About Me
            </h2>
            <div className="space-y-6 text-lg text-gray-600">
              <p>
                I am a passionate web developer with over 4 years of experience in the industry. 
                My journey started with a curiosity for how things work on the internet, 
                which led me to dive deep into the world of programming.
              </p>
              <p>
                Today, I focus on building robust applications that solve real-world problems. 
                I believe in clean code, user-centric design, and continuous learning.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <motion.div whileHover={{ x: 5 }}>
                  <h4 className="font-bold text-black mb-2">Location</h4>
                  <p className="text-sm">Remote / Worldwide</p>
                </motion.div>
                <motion.div whileHover={{ x: 5 }}>
                  <h4 className="font-bold text-black mb-2">Experience</h4>
                  <p className="text-sm">4+ Years</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects & Skills Tabs */}
      <section id="projects" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-4">Selected Work</h2>
              <p className="text-gray-500">A collection of projects I've built recently.</p>
            </motion.div>
            <div className="flex p-1 bg-gray-100 rounded-xl">
              <button 
                onClick={() => setActiveTab('projects')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'projects' ? 'bg-white shadow-sm text-black' : 'text-gray-500'}`}
              >
                Projects
              </button>
              <button 
                onClick={() => setActiveTab('skills')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'skills' ? 'bg-white shadow-sm text-black' : 'text-gray-500'}`}
              >
                Skills
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'projects' ? (
              <motion.div 
                key="projects"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                exit={{ opacity: 0, y: -20 }}
                className="grid md:grid-cols-3 gap-8"
              >
                {PROJECTS.map((project, idx) => (
                  <motion.div 
                    key={idx}
                    variants={itemVariants}
                    whileHover={{ 
                      y: -15,
                      boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)"
                    }}
                    className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm transition-all duration-300"
                  >
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-blue-600"
                    >
                      <Terminal size={24} />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tech.map(t => (
                        <span key={t} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-gray-50 rounded-md text-gray-500">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <motion.a 
                        href={project.link} 
                        whileHover={{ x: 5 }}
                        className="text-sm font-bold flex items-center gap-1 hover:text-blue-600"
                      >
                        Live Demo <ExternalLink size={14} />
                      </motion.a>
                      <motion.a 
                        href={project.github} 
                        whileHover={{ scale: 1.2, rotate: 5 }}
                        className="text-gray-400 hover:text-black"
                      >
                        <Github size={20} />
                      </motion.a>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="skills"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                exit={{ opacity: 0, y: -20 }}
                className="grid md:grid-cols-3 gap-12"
              >
                {SKILLS.map((skillGroup, idx) => (
                  <motion.div key={idx} variants={itemVariants}>
                    <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                      {skillGroup.category === 'Frontend' && <Layers size={18} className="text-blue-600" />}
                      {skillGroup.category === 'Backend' && <Cpu size={18} className="text-purple-600" />}
                      {skillGroup.category === 'Tools' && <Code2 size={18} className="text-green-600" />}
                      {skillGroup.category}
                    </h3>
                    <div className="space-y-4">
                      {skillGroup.items.map(skill => (
                        <div key={skill} className="group">
                          <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium">{skill}</span>
                          </div>
                          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: '85%' }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-black group-hover:bg-blue-600 transition-colors"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-black text-white rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-bold mb-8">Let's build <br /> something <motion.span animate={{ color: ['#60a5fa', '#c084fc', '#60a5fa'] }} transition={{ duration: 4, repeat: Infinity }} className="text-blue-400">great</motion.span>.</h2>
            <p className="text-gray-400 text-lg mb-12">
              Currently available for freelance work and full-time opportunities. 
              Have a project in mind? Let's talk.
            </p>
            <div className="space-y-6">
              {[
                { label: 'Email Me', value: 'hello@yogesh.dev', icon: Mail },
                { label: 'Socials', value: 'LinkedIn, Twitter, GitHub', icon: MessageSquare }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{item.label}</p>
                    <p className="text-lg">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit} 
            className="space-y-6"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Name</label>
                <input 
                  type="text" 
                  required
                  value={contactForm.name}
                  onChange={e => setContactForm({...contactForm, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                <input 
                  type="email" 
                  required
                  value={contactForm.email}
                  onChange={e => setContactForm({...contactForm, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Message</label>
              <textarea 
                required
                rows={5}
                value={contactForm.message}
                onChange={e => setContactForm({...contactForm, message: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-blue-400 transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <motion.button 
              type="submit"
              disabled={formStatus !== 'idle'}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-blue-600/20"
            >
              {formStatus === 'idle' && <><Send size={18} /> Send Message</>}
              {formStatus === 'sending' && "Sending..."}
              {formStatus === 'success' && "Message Sent!"}
            </motion.button>
          </motion.form>
        </div>

        <footer className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 pb-12">
          <p className="text-gray-500 text-sm">© 2026 Yogesh. All rights reserved.</p>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </footer>
      </section>
    </div>
  );
}
