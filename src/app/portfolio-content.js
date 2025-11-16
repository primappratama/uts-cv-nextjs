"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Icons
const IconMenu = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const IconClose = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const IconGitHub = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const IconLinkedIn = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const IconArrowOutward = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
  </svg>
);

const IconEmail = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

// Data
const projects = [
  {
    id: 1,
    title: "Moodly",
    subtitle: "Aplikasi Diary",
    description: "Aplikasi diary lintas-platform untuk mencatat mood dan kegiatan harian dengan UI yang clean dan minimalis.",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
    tags: ["React Native", "Expo", "Mobile", "UI/UX"],
    github: "https://github.com/noah/moodly",
    live: null
  },
  {
    id: 2,
    title: "Arsa Class",
    subtitle: "Website Kelas",
    description: "Sistem informasi kelas yang menampilkan profil anggota, galeri foto, dan jadwal ulang tahun dengan desain modern.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
    tags: ["Next.js", "React", "Tailwind CSS"],
    github: "https://github.com/noah/arsaclass",
    live: "https://arsaclass.com"
  },
  {
    id: 3,
    title: "TaskFlow",
    subtitle: "Productivity App",
    description: "Aplikasi manajemen tugas dengan fitur kanban board, pomodoro timer, dan analytics untuk meningkatkan produktivitas.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
    tags: ["Vue.js", "Firebase", "PWA"],
    github: "https://github.com/noah/taskflow",
    live: "https://taskflow.app"
  },
  {
    id: 4,
    title: "DesignHub",
    subtitle: "Design System",
    description: "Komponen library dan design system untuk mempercepat proses development dengan konsistensi visual yang tinggi.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
    tags: ["React", "Storybook", "TypeScript"],
    github: "https://github.com/noah/designhub",
    live: null
  }
];

// Animation Variants
const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.2 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

// Main Component
export default function ProfessionalPortfolio({ data }) {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Destructure data from props
  const { biodata, pengalaman, pendidikan, skills } = data || {};

  // Handle scroll for navbar
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Detect active section
      const sections = ['home', 'projects', 'skills', 'experience', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' }
  ];

  const scrollToSection = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
              className="relative group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center gap-3">
                <div className="hidden sm:block">
                  <span className="text-lg font-black bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Curriculum Vitae
                  </span>
                </div>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                    activeSection === item.href.slice(1)
                      ? 'text-gray-900'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  {activeSection === item.href.slice(1) && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute inset-0 bg-gray-900/5 rounded-lg -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.a>
              ))}
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden md:flex items-center gap-3">
              <motion.a
                href={`mailto:${biodata?.email || 'email@example.com'}`}
                className="px-6 py-2.5 bg-gradient-to-r from-gray-900 to-black text-white text-sm font-bold rounded-lg shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Hire Me
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-900 hover:bg-gray-100 transition-colors"
              whileTap={{ scale: 0.95 }}
            >
              {mobileMenuOpen ? (
                <IconClose className="w-6 h-6" />
              ) : (
                <IconMenu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200 overflow-hidden"
            >
              <div className="px-6 py-6 space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                    className={`block px-4 py-3 text-base font-semibold rounded-lg transition-all ${
                      activeSection === item.href.slice(1)
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.name}
                  </motion.a>
                ))}
                <motion.a
                  href={`mailto:${biodata?.email || 'email@example.com'}`}
                  className="block px-4 py-3 bg-gradient-to-r from-gray-900 to-black text-white text-base font-bold rounded-lg shadow-lg text-center mt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Hire Me
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, gray 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      <main className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Hero Section */}
        <motion.section 
          id="home"
          className="min-h-screen flex flex-col justify-center py-20 pt-32"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.div variants={cardVariants} className="mb-8">
            {/* Profile Image - Modern with Gradient Border + Floating Animation */}
            <motion.div 
              className="relative inline-block mb-8"
              animate={{ 
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48">
                {/* Animated Gradient Ring */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-600 to-blue-600 rounded-2xl blur-md"
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                    scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                ></motion.div>
                <div className="relative w-full h-full overflow-hidden rounded-2xl ring-4 ring-white shadow-2xl">
                  <motion.img 
                    src={biodata?.foto_profil || '/default-avatar.png'}
                    alt="Profile" 
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                {/* Floating Particles */}
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                    style={{
                      top: `${20 + i * 30}%`,
                      left: `${-10 + i * 5}%`,
                    }}
                    animate={{
                      y: [-20, 20, -20],
                      x: [-10, 10, -10],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 3 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.5
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div variants={cardVariants} className="space-y-4 sm:space-y-6 max-w-4xl">
            {/* Available Badge - Premium Design with Pulse */}
            <motion.div 
              className="inline-flex items-center gap-2.5 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full shadow-lg shadow-emerald-500/30 backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
              animate={{ 
                boxShadow: [
                  "0 10px 30px rgba(16, 185, 129, 0.3)",
                  "0 10px 40px rgba(16, 185, 129, 0.5)",
                  "0 10px 30px rgba(16, 185, 129, 0.3)",
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
              </span>
              <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Available for work</span>
            </motion.div>

            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.1]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.span 
                className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent inline-block"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {biodata?.nama?.split(' ')[0] || 'Prima'}
              </motion.span>{' '}
              <motion.span 
                className="block sm:inline font-light bg-gradient-to-r from-gray-700 to-gray-500 bg-clip-text text-transparent"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {biodata?.nama?.split(' ').slice(1).join(' ') || 'Pratama Putra'}
              </motion.span>
            </motion.h1>

            <motion.p 
              className="text-xl sm:text-xl md:text-2xl font-semibold text-gray-700 tracking-tight leading-snug"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.span
                className="inline-block"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                style={{
                  backgroundImage: "linear-gradient(90deg, #374151, #1f2937, #374151)",
                  backgroundSize: "200% 100%",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                {biodata?.tentang_saya || 'UI/UX Designer & Frontend Developer'}
              </motion.span>
            </motion.p>

            <motion.p 
              className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl border-l-4 border-gradient-to-b from-black to-gray-400 pl-6 py-2"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              Mahasiswa Teknik Informatika Semester 5 dan Ketua Himpunan Mahasiswa Informatika (HMIF). Saya terobsesi membuat produk digital yang bersih, intuitif, dan bermanfaat.
            </motion.p>

            {/* CTA Buttons - Modern & Responsive with Advanced Animations */}
            <motion.div 
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-4 sm:pt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <motion.a
                href={`mailto:${biodata?.email || 'email@example.com'}`}
                className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-black text-white font-bold text-sm sm:text-base uppercase tracking-wider overflow-hidden rounded-lg shadow-xl shadow-black/20 hover:shadow-2xl hover:shadow-black/30 transition-all"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative flex items-center justify-center gap-2">
                  Let&apos;s Talk
                  <motion.div
                    animate={{ 
                      x: [0, 5, 0],
                      y: [0, -5, 0]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <IconArrowOutward className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.div>
                </span>
              </motion.a>

              <motion.a
                href="#projects"
                className="relative px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-bold text-sm sm:text-base uppercase tracking-wider border-2 border-black rounded-lg hover:bg-black hover:text-white transition-all shadow-lg overflow-hidden group"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div
                  className="absolute inset-0 bg-black"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4 }}
                  style={{ originX: 0 }}
                />
                <span className="relative z-10">View Work</span>
              </motion.a>
            </motion.div>

            {/* Social Links - Glassmorphism Style with Stagger Animation */}
            <motion.div 
              className="flex gap-3 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              {[
                { icon: IconGitHub, url: biodata?.github_url || '#', label: "GitHub" },
                { icon: IconLinkedIn, url: biodata?.linkedin_url || '#', label: "LinkedIn" },
                { icon: IconEmail, url: `mailto:${biodata?.email || 'email@example.com'}`, label: "Email" }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative p-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl text-gray-700 transition-all duration-300 shadow-md overflow-hidden group"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 + (index * 0.1) }}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.1,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.15)"
                  }}
                  title={social.label}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black opacity-0 group-hover:opacity-100 transition-opacity"
                    initial={false}
                  />
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="relative z-10 group-hover:text-white transition-colors"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </motion.section>

        {/* Projects Section */}
        <section id="projects" className="py-20 sm:py-32">
          <motion.div {...fadeInUp} className="mb-12 sm:mb-16">
            <span className="inline-block px-4 sm:px-6 py-2 bg-gray-100 text-gray-900 text-xs font-bold uppercase tracking-[0.3em] mb-4 rounded-lg">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-4">
              Featured Projects
            </h2>
            <div className="mt-6 w-20 sm:w-24 h-1 bg-gradient-to-r from-gray-900 to-gray-400 rounded-full"></div>
          </motion.div>

          {/* Project Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true, amount: 0.1 }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                className="h-full"
              >
                <motion.a
                  href={project.live || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block relative h-full"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Card Container - Professional Design */}
                  <div className="relative overflow-hidden bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col border border-gray-100">
                    {/* Image Container with Overlay */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Floating Action Button */}
                      <motion.div
                        className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg opacity-0 group-hover:opacity-100"
                        whileHover={{ scale: 1.1, rotate: 45 }}
                        transition={{ duration: 0.3 }}
                      >
                        <IconArrowOutward className="w-5 h-5 text-gray-900" />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="relative p-6 sm:p-8 bg-white flex-grow flex flex-col">
                      <div className="flex-grow">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-grow">
                            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-gray-900 mb-2 group-hover:text-black transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider">
                              {project.subtitle}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                          {project.description}
                        </p>
                      </div>

                      {/* Tags - Modern Pills */}
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gray-50 text-gray-700 border border-gray-200 group-hover:bg-gray-900 group-hover:text-white group-hover:border-gray-900 transition-all duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Subtle Bottom Accent */}
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-900 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </motion.a>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 sm:py-32 bg-gradient-to-br from-gray-900 via-black to-gray-900 -mx-6 sm:-mx-8 lg:-mx-12 px-6 sm:px-8 lg:px-12">
          <motion.div {...fadeInUp} className="mb-12 sm:mb-16">
            <span className="inline-block px-4 sm:px-6 py-2 bg-white/10 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-[0.3em] mb-4 rounded-lg">
              Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-4">
              Skills & Tools
            </h2>
            <div className="mt-6 w-20 sm:w-24 h-1 bg-gradient-to-r from-white to-gray-400 rounded-full"></div>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            initial="hidden"
            whileInView="visible"
            variants={staggerContainer}
            viewport={{ once: true }}
          >
            {skills && skills.length > 0 ? (
              skills.map((skillGroup, index) => (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className="p-6 sm:p-8 bg-white/5 backdrop-blur-sm text-white rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-xl"
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <h3 className="text-lg sm:text-xl font-black tracking-tight mb-4 sm:mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    {skillGroup.category || skillGroup.nama_kategori}
                  </h3>
                  <div className="space-y-2.5 sm:space-y-3">
                    {(skillGroup.items || skillGroup.skill_items || []).map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className="text-sm sm:text-base font-semibold text-gray-300 hover:text-white transition-colors flex items-center gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span>
                        {skill.nama_skill || skill}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-4 text-center text-white/60 py-12">
                <p>Skill data not available</p>
              </div>
            )}
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 sm:py-32">
          <motion.div {...fadeInUp} className="mb-12 sm:mb-16">
            <span className="inline-block px-4 sm:px-6 py-2 bg-gray-100 text-gray-900 text-xs font-bold uppercase tracking-[0.3em] mb-4 rounded-lg">
              Journey
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-4">
              Experience & Education
            </h2>
            <div className="mt-6 w-20 sm:w-24 h-1 bg-gradient-to-r from-gray-900 to-gray-400 rounded-full"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Experience Column */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-gray-900 to-gray-600 rounded-full"></span>
                Experience
              </h3>
              <motion.div
                className="space-y-4 sm:space-y-6"
                initial="hidden"
                whileInView="visible"
                variants={staggerContainer}
                viewport={{ once: true }}
              >
                {pengalaman && pengalaman.length > 0 ? (
                  pengalaman.map((exp, index) => (
                    <motion.div
                      key={exp.id}
                      variants={cardVariants}
                      className="group relative p-6 sm:p-8 bg-white rounded-2xl border border-gray-200 hover:border-gray-900 hover:shadow-2xl transition-all duration-500"
                      whileHover={{ x: 10, scale: 1.01 }}
                    >
                      {/* Accent Line */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gray-900 to-gray-400 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                          <div className="flex-grow">
                            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 text-gray-900 group-hover:text-black transition-colors">
                              {exp.posisi || exp.position}
                            </h3>
                            <p className="text-base sm:text-lg font-semibold text-gray-600">
                              {exp.nama_kegiatan || exp.organization}
                            </p>
                          </div>
                          <div className="flex flex-row sm:flex-col items-start gap-2">
                            <span className="px-3 sm:px-4 py-1.5 bg-gray-900 text-white group-hover:bg-gray-800 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap">
                              {exp.periode || `${new Date(exp.tanggal_mulai).getFullYear()} - ${exp.tanggal_selesai ? new Date(exp.tanggal_selesai).getFullYear() : 'Sekarang'}`}
                            </span>
                            <span className="px-3 sm:px-4 py-1.5 border-2 border-gray-200 group-hover:border-gray-900 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap">
                              {exp.tipe || exp.type}
                            </span>
                          </div>
                        </div>
                        {exp.deskripsi && (
                          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            {exp.deskripsi}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center text-gray-400 py-12">
                    <p>No experience data available</p>
                  </div>
                )}
              </motion.div>
            </div>

            {/* Education Column */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-gray-900 to-gray-600 rounded-full"></span>
                Education
              </h3>
              <motion.div
                className="space-y-4 sm:space-y-6"
                initial="hidden"
                whileInView="visible"
                variants={staggerContainer}
                viewport={{ once: true }}
              >
                {pendidikan && pendidikan.length > 0 ? (
                  pendidikan.map((edu, index) => (
                    <motion.div
                      key={edu.id}
                      variants={cardVariants}
                      className="group relative p-6 sm:p-8 bg-white rounded-2xl border border-gray-200 hover:border-gray-900 hover:shadow-2xl transition-all duration-500"
                      whileHover={{ x: 10, scale: 1.01 }}
                    >
                      {/* Accent Line */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gray-900 to-gray-400 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="flex flex-col gap-4">
                        <div className="flex flex-col gap-3">
                          <span className="px-3 py-1.5 bg-gray-900 text-white text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap w-fit">
                            {edu.periode || `${edu.tahun_mulai} - ${edu.tahun_selesai}`}
                          </span>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 text-gray-900 group-hover:text-black transition-colors">
                              {edu.nama_institusi || edu.institution}
                            </h3>
                            <p className="text-base sm:text-lg font-semibold text-gray-600">
                              {edu.jenjang && edu.jurusan ? `${edu.jenjang} - ${edu.jurusan}` : edu.degree}
                            </p>
                          </div>
                        </div>
                        {edu.deskripsi && (
                          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                            {edu.deskripsi}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center text-gray-400 py-12">
                    <p>No education data available</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <motion.footer 
          id="contact"
          className="py-20 sm:py-32 text-center border-t border-gray-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="max-w-3xl mx-auto mb-12 px-4">
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-6 leading-tight">
              Let&apos;s Create Something Amazing
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
              Punya project menarik atau hanya ingin ngobrol? Saya selalu terbuka untuk peluang baru dan kolaborasi yang menarik.
            </p>
          </div>

          <motion.a
            href={`mailto:${biodata?.email || 'email@example.com'}`}
            className="inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-gray-900 to-black text-white text-base sm:text-lg md:text-xl font-bold rounded-xl shadow-2xl hover:shadow-gray-900/50 transition-all duration-300 mb-12"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Get In Touch
            <IconArrowOutward className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.a>

          <div className="flex justify-center gap-3 sm:gap-4 mb-12">
            {[
              { icon: IconGitHub, url: biodata?.github_url || '#' },
              { icon: IconLinkedIn, url: biodata?.linkedin_url || '#' },
              { icon: IconEmail, url: `mailto:${biodata?.email || 'email@example.com'}` }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sm:p-5 bg-white border-2 border-gray-200 rounded-xl text-gray-700 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ y: -5, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.a>
            ))}
          </div>

          <div className="pt-8 sm:pt-12 border-t border-gray-200">
            <p className="text-sm sm:text-base text-gray-600 font-semibold">
              Designed & Built by <span className="text-gray-900 font-bold">@primappratama</span> • {new Date().getFullYear()}
            </p>
          </div>
        </motion.footer>
      </main>
    </div>
  );
}