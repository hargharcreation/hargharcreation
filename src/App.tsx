import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  Compass,
  Check,
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
  Phone,
  Mail,
  MapPin,
  Clock,
  ExternalLink
} from 'lucide-react';

import {
  COMPANY_INFO,
  STATISTICS,
  SERVICES,
  PROJECTS,
  DESIGN_PROCESS,
  TESTIMONIALS,
  BLOG_POSTS,
  Project,
  BlogPost
} from './data';

import Navbar from './components/Navbar';
import ServiceCard from './components/ServiceCard';
import ProjectLightbox from './components/ProjectLightbox';
import ProcessSection from './components/ProcessSection';
import ContactForm from './components/ContactForm';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';

// Luxury Carousel images for Hero Ken-Burns slide effect
const HERO_CAROUSEL_IMAGES = [
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=80", // Luxury modern villa pool
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80", // Modern home
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=80", // High-end living room
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"  // Premium workplace
];

export default function App() {
  // Navigation trigger
  const contactSectionRef = useRef<HTMLDivElement>(null);
  
  // App states
  const [heroImageIdx, setHeroImageIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeProjectCategory, setActiveProjectCategory] = useState<string>('all');
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Auto-advance hero carousel backgrounds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroImageIdx((prev) => (prev + 1) % HERO_CAROUSEL_IMAGES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleBookConsultationClick = () => {
    if (contactSectionRef.current) {
      contactSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleViewProjectsClick = () => {
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter projects by category selection
  const filteredProjects = activeProjectCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeProjectCategory);

  const categories = [
    { value: 'all', label: 'All Projects' },
    { value: 'villas', label: 'Luxury Villas' },
    { value: 'homes', label: 'Modern Homes' },
    { value: 'commercial', label: 'Commercial Offices' },
    { value: 'retail', label: 'Retail Spaces' },
    { value: 'renovations', label: 'Before / After Renovations' }
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-300 font-sans selection:bg-luxury-gold selection:text-black overflow-x-hidden">
      
      {/* Sticky Top Navigation Bar */}
      <Navbar onBookClick={handleBookConsultationClick} />

      {/* 1. HERO SHOWCASE SECTION (Full-screen architectural theatrical frame) */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Ken-Burns image carousel */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={heroImageIdx}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1.02 }}
              exit={{ opacity: 0, scale: 1.0 }}
              transition={{ duration: 1.8, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={HERO_CAROUSEL_IMAGES[heroImageIdx]}
                alt="Bespoke Architecture Background"
                className="w-full h-full object-cover filter brightness-[0.55]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>
          {/* Subtle luxurious grid overlays and radial dark masks */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,#000_100%)]" />
        </div>

        {/* Hero Content Console */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 md:space-y-8 mt-12">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {/* Top brand accent */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-luxury-gold/10 border border-luxury-gold/30 text-[10px] md:text-xs font-mono tracking-[0.2em] text-luxury-gold uppercase">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Architecture & Turnkey Interiors Gurgaon
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-white tracking-wide font-black leading-none uppercase">
              {COMPANY_INFO.tagline.split('.')[0]}.<br />
              <span className="text-gradient-gold-full font-serif italic lowercase font-light">
                {COMPANY_INFO.tagline.split('.')[1].trim()}
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-zinc-400 text-xs sm:text-sm lg:text-base max-w-2xl mx-auto leading-relaxed">
              {COMPANY_INFO.subHeadline}
            </p>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button
              id="hero-book-consultation"
              onClick={handleBookConsultationClick}
              className="w-full sm:w-auto px-8 py-4 bg-[#C5A059] text-black text-xs uppercase tracking-widest font-bold flex items-center justify-center hover:bg-black hover:text-white border border-[#C5A059] transition-all duration-300 shadow-xl hover:shadow-luxury-gold/15 cursor-pointer"
            >
              Book Free Consultation
            </button>
            <button
              id="hero-view-projects"
              onClick={handleViewProjectsClick}
              className="w-full sm:w-auto bg-white text-black px-8 py-4 text-xs uppercase tracking-widest font-bold flex items-center justify-center hover:bg-[#C5A059] hover:text-black border border-white hover:border-[#C5A059] transition-colors duration-300 cursor-pointer"
            >
              View Projects
            </button>
          </motion.div>

        </div>

        {/* Scroll Indicator Down */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60">
          <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
            EXPLORE DETAILS
          </span>
          <div className="w-5 h-8 rounded-full border border-zinc-700 flex justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-luxury-gold animate-bounce" />
          </div>
        </div>
      </section>

      {/* 2. ABOUT US SECTION (Architectural history & editorial values) */}
      <section id="about" className="py-24 bg-zinc-950 relative overflow-hidden border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Frame: Corporate Narrative */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-luxury-gold block">
                  CRAFTING LUXURY
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-white font-extrabold tracking-wide uppercase">
                  ABOUT HAR GHAR CREATION
                </h2>
              </div>

              <div className="space-y-4 text-zinc-400 text-xs md:text-sm leading-relaxed">
                <p>
                  Established in Gurgaon, Delhi NCR, <strong className="text-white font-semibold">HAR GHAR CREATION</strong> has emerged as a vanguard of ultra-luxury residential architecture, customized modern interior design, and turnkey construction. Our philosophy centers on creating spatial experiences where minimalist contemporary aesthetics coexist with ancient Vastu Shastra principles.
                </p>
                <p>
                  We recognize that a home is more than just raw steel, stone, and wood; it is an intimate expression of your life's journey and highest achievements. Our dedicated design team collaborates closely with elite families and forward-thinking corporate clients, ensuring every detail—from the initial 2D blueprints to final lighting configurations—is executed with precision.
                </p>
                <p>
                  Under our stress-free turnkey execution model, we manage raw material procurement, structural engineering, in-house premium carpentry, and municipal permissions. You receive an accurate budget estimation with a complete design twin, eliminating unexpected expenditures.
                </p>
              </div>

              {/* Company values / Key Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-900">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Turnkey Contract Model</h4>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">Single window of accountability from structural foundation to custom fabric styling.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Scientific Vastu Compliance</h4>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">Correcting energies, wind directions, and daylight orientation without compromising high-end layout styles.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Frame: Geometric Graphic Collage */}
            <div className="lg:col-span-5 relative h-[380px] md:h-[450px]">
              {/* Outer frame borders mimicking blueprint guidelines */}
              <div className="absolute inset-0 border border-zinc-800 rounded-2xl p-4">
                <div className="w-full h-full border border-luxury-gold/15 rounded-xl overflow-hidden relative group">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                    alt="Luxury Material Board"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                  
                  {/* Floating expertise medal */}
                  <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md border border-luxury-gold/30 rounded-xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-luxury-gold flex items-center justify-center text-black font-serif font-black text-lg">
                      5+
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white uppercase tracking-wider">Years of Elite Practice</span>
                      <span className="block text-[10px] text-zinc-500 font-mono">Delivering high-value turnkeys</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES SECTION (The expertise matrix) */}
      <section id="services" className="py-24 bg-black relative border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-luxury-gold block">
              OUR PROFESSIONAL BOUNDARIES
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-extrabold tracking-wide uppercase">
              CORE TURNKEY SERVICES
            </h2>
            <p className="text-zinc-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              We operate as a single-point architectural execution bureau, eliminating coordination friction between layout draftsmen, masons, fabric experts, and smart appliance vendors.
            </p>
          </div>

          {/* Grid list of services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv, idx) => (
              <ServiceCard key={srv.id} service={srv} index={idx} />
            ))}
          </div>

        </div>
      </section>

      {/* 4. FEATURED PROJECTS GALLERY SECTION (Filtering + Lightbox comparisons) */}
      <section id="projects" className="py-24 bg-zinc-950 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-luxury-gold block">
                PORTFOLIO GALLERY
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-white font-extrabold tracking-wide uppercase">
                FEATURED ARCHITECTURAL WORKS
              </h2>
            </div>
            <p className="text-zinc-500 text-xs md:text-sm max-w-sm leading-relaxed">
              Click on any structural card to review comprehensive construction specifications, interior layouts, materials, and direct client reviews.
            </p>
          </div>

          {/* Filter Categories Selector */}
          <div className="flex overflow-x-auto no-scrollbar gap-2 pb-6 mb-10 border-b border-zinc-900">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveProjectCategory(cat.value)}
                className={`px-4 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeProjectCategory === cat.value
                    ? 'bg-luxury-gold text-black font-semibold shadow-md'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Projects Masonry Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((p) => (
                <motion.div
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedProject(p)}
                  className="group relative h-[380px] rounded-xl overflow-hidden border border-zinc-900 bg-zinc-950 cursor-pointer shadow-lg hover:border-luxury-gold/40 transition-all"
                >
                  {/* Project Showcase Background */}
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.75] group-hover:brightness-[0.9]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Upper Floating Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-2 py-0.5 rounded text-[9px] font-mono tracking-widest bg-black/85 text-luxury-gold border border-luxury-gold/20 uppercase">
                      {p.categoryLabel}
                    </span>
                  </div>

                  {/* Gradient Frame overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                  {/* Narrative details bottom */}
                  <div className="absolute bottom-0 inset-x-0 p-5 space-y-2">
                    <span className="block text-[10px] font-mono text-luxury-gold uppercase tracking-widest">
                      {p.location}
                    </span>
                    <h4 className="text-lg font-serif text-white font-bold leading-tight group-hover:text-luxury-gold transition-colors">
                      {p.title}
                    </h4>
                    
                    <div className="flex items-center gap-3 pt-1 text-[10px] text-zinc-400 font-mono">
                      <span>Area: {p.area}</span>
                      <span>•</span>
                      <span>Year: {p.year}</span>
                    </div>

                    <div className="pt-2 border-t border-zinc-800/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-between">
                      <span className="text-[9px] font-mono text-zinc-400 tracking-wider">
                        EXPLORE ARCHITECTURAL FILE
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-luxury-gold" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* 5. DESIGN PROCESS SECTION (The rigorous execution steps) */}
      <section id="process" className="py-24 bg-black relative border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-luxury-gold block">
              OUR PROTOCOL
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-extrabold tracking-wide uppercase">
              THE METHODICAL DESIGN PROCESS
            </h2>
            <p className="text-zinc-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              We split our turnkey construction into 5 distinct, well-documented phases, ensuring absolute budget protection, design accuracy, and predictable delivery dates.
            </p>
          </div>

          {/* Interactive Stepper container */}
          <ProcessSection />

        </div>
      </section>

      {/* 6. STATISTICS SECTION (The proof in numbers) */}
      <section className="py-16 bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATISTICS.map((stat, i) => (
              <div
                key={i}
                className="text-center space-y-2 p-4 bg-zinc-950/40 border border-zinc-800/40 rounded-xl relative group overflow-hidden"
              >
                {/* Visual subtle glowing corner */}
                <div className="absolute top-0 left-0 w-8 h-[1px] bg-luxury-gold/50" />
                <div className="absolute top-0 left-0 w-[1px] h-8 bg-luxury-gold/50" />

                <span className="block text-3xl md:text-4xl lg:text-5xl font-serif font-black text-white text-gradient-gold">
                  {stat.value}
                </span>
                <span className="block text-xs font-mono text-luxury-gold uppercase tracking-widest">
                  {stat.label}
                </span>
                <p className="text-[10px] text-zinc-500 max-w-[180px] mx-auto leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION (The voice of prestige) */}
      <section id="testimonials" className="py-24 bg-zinc-950 border-b border-zinc-900 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-2 mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-luxury-gold block">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-white font-extrabold uppercase">
              TRUSTED BY ESTEEMED CLIENTS
            </h2>
          </div>

          {/* Large layout Testimonial box */}
          <div className="relative bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 md:p-10 lg:p-12">
            
            {/* Background design accents */}
            <Quote className="absolute top-6 left-6 w-12 h-12 text-zinc-800/40 stroke-1" />
            <Compass className="absolute bottom-6 right-6 w-16 h-16 text-zinc-800/10 stroke-1 rotate-45" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Photo / Initial Monogram */}
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center border-2 border-luxury-gold shrink-0 bg-zinc-900 text-luxury-gold font-serif text-2xl font-bold select-none shadow-lg shadow-black/40">
                {TESTIMONIALS[activeTestimonialIdx].image ? (
                  <img
                    src={TESTIMONIALS[activeTestimonialIdx].image}
                    alt={TESTIMONIALS[activeTestimonialIdx].name}
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>{TESTIMONIALS[activeTestimonialIdx].name.charAt(0).toUpperCase()}</span>
                )}
              </div>

              {/* Review Statement */}
              <div className="flex-1 space-y-4 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-0.5">
                  {[...Array(TESTIMONIALS[activeTestimonialIdx].rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                  ))}
                </div>

                <p className="text-sm md:text-base italic text-zinc-200 leading-relaxed font-sans">
                  "{TESTIMONIALS[activeTestimonialIdx].quote}"
                </p>

                <div>
                  <span className="block text-xs font-mono font-bold uppercase tracking-wider text-white">
                    {TESTIMONIALS[activeTestimonialIdx].name}
                  </span>
                  <span className="block text-[10px] text-zinc-500 font-mono">
                    {TESTIMONIALS[activeTestimonialIdx].role} — {TESTIMONIALS[activeTestimonialIdx].location}
                  </span>
                </div>
              </div>
            </div>

            {/* Stepper buttons */}
            <div className="flex justify-center md:justify-end gap-3 mt-8 border-t border-zinc-800/60 pt-4">
              <button
                onClick={() => setActiveTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded bg-zinc-950 border border-zinc-800 hover:border-luxury-gold text-zinc-400 hover:text-luxury-gold transition-colors flex items-center justify-center cursor-pointer"
                title="Previous feedback"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded bg-zinc-950 border border-zinc-800 hover:border-luxury-gold text-zinc-400 hover:text-luxury-gold transition-colors flex items-center justify-center cursor-pointer"
                title="Next feedback"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 8. BLOG SECTION (Aesthetic design insights with dynamic read panel) */}
      <section id="blog" className="py-24 bg-black border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-luxury-gold block">
                EDITORIAL INSIGHTS
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-white font-extrabold tracking-wide uppercase">
                THE HAR GHAR LEDGER
              </h2>
            </div>
            <p className="text-zinc-500 text-xs md:text-sm max-w-sm leading-relaxed">
              Access curated guidelines on high-end construction materials, Vastu alignments, layout regulations, and upcoming interior design trends.
            </p>
          </div>

          {/* Blogs list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedBlog(post)}
                className="group flex flex-col justify-between h-[450px] bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden cursor-pointer hover:border-luxury-gold/40 transition-all shadow-lg"
              >
                {/* Cover Image */}
                <div className="h-44 w-full overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-0.5 rounded text-[9px] font-mono tracking-widest bg-black text-luxury-gold uppercase">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h4 className="text-base font-serif text-white font-bold leading-tight group-hover:text-luxury-gold transition-colors line-clamp-2">
                      {post.title}
                    </h4>

                    <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  </div>

                  {/* Author profile and CTA */}
                  <div className="pt-4 border-t border-zinc-900 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full overflow-hidden bg-zinc-800">
                        <img
                          src={post.author.image}
                          alt={post.author.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold text-white uppercase tracking-wide">
                          {post.author.name}
                        </span>
                        <span className="block text-[8px] text-zinc-500 font-mono">
                          {post.author.role}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-luxury-gold tracking-widest uppercase">
                      <span>READ</span>
                      <BookOpen className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* 9. CONTACT SECTION (Interactive Form + WhatsApp + Embedded Map) */}
      <section id="contact" ref={contactSectionRef} className="py-24 bg-zinc-950 border-b border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center space-y-3 mb-16">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-luxury-gold block">
              INITIATE PROPOSAL
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white font-extrabold tracking-wide uppercase">
              LET'S DEFINE YOUR SPACE
            </h2>
            <p className="text-zinc-500 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              Book a free spatial audit and introductory layout consultation with our Chief Architect. Secure your slot in our weekly construction planner.
            </p>
          </div>

          {/* Interactive form container with map sidebar */}
          <ContactForm />

          {/* Live grayscale google maps placeholder */}
          <div className="mt-16 rounded-xl overflow-hidden border border-zinc-900 h-[350px] relative">
            <iframe
              src={COMPANY_INFO.mapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="HAR GHAR CREATION Corporate Office Location"
            />
            {/* Elegant overlay panel for mapping */}
            <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-md border border-zinc-800 rounded-lg p-4 max-w-sm hidden sm:block">
              <span className="text-[9px] font-mono text-luxury-gold tracking-widest uppercase">
                GURGAON STUDIO
              </span>
              <p className="text-xs font-bold text-white mt-1">HAR GHAR CREATION HEADQUARTERS</p>
              <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
                Plot 422, Phase V, Udyog Vihar, Sector 19, Gurgaon, Haryana 122016
              </p>
              <div className="flex gap-4 mt-3 pt-3 border-t border-zinc-800/60 text-[10px] font-mono text-zinc-500">
                <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-luxury-gold" /> 10:00 AM - 7:00 PM</span>
                <span className="flex items-center gap-1"><ExternalLink className="w-3 h-3 text-luxury-gold" /> Directions</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 10. EDITORIAL FOOTER */}
      <Footer onBookClick={handleBookConsultationClick} />

      {/* Floating interactive support widgets */}
      <WhatsAppButton />

      {/* Dynamic Overlay Portals (Lightbox specs & Blog editorial panels) */}
      <AnimatePresence>
        
        {/* Project Specification Lightbox Portal */}
        {selectedProject && (
          <ProjectLightbox
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

        {/* Blog Article Editorial Reader Portal */}
        {selectedBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/95 overflow-y-auto no-scrollbar">
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer" onClick={() => setSelectedBlog(null)} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.4 }}
              className="relative w-full max-w-3xl bg-zinc-950 border border-luxury-gold/30 rounded-2xl overflow-hidden z-10 p-6 md:p-8 my-8 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-black border border-zinc-800 text-zinc-400 hover:text-white"
                title="Close read window"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar pr-1">
                {/* Badge & Meta */}
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono tracking-widest bg-luxury-gold/15 text-luxury-gold border border-luxury-gold/20 uppercase">
                    {selectedBlog.category}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    {selectedBlog.date} — {selectedBlog.readTime}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-serif text-white font-extrabold tracking-wide leading-snug">
                  {selectedBlog.title}
                </h3>

                {/* Header Image */}
                <div className="h-64 rounded-xl overflow-hidden">
                  <img
                    src={selectedBlog.image}
                    alt={selectedBlog.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Article Content paragraphs */}
                <div className="space-y-4 text-zinc-300 text-xs md:text-sm leading-relaxed font-sans">
                  {selectedBlog.content.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {/* Author signature footer */}
                <div className="pt-6 border-t border-zinc-900 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-zinc-800">
                      <img
                        src={selectedBlog.author.image}
                        alt={selectedBlog.author.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-white uppercase tracking-wider">
                        {selectedBlog.author.name}
                      </span>
                      <span className="block text-[10px] text-zinc-500 font-mono">
                        {selectedBlog.author.role}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const text = `Hello HAR GHAR CREATION team, I read your article "${selectedBlog.title}" and would love some design advice on a similar concept.`;
                      window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    className="px-4 py-2 rounded bg-zinc-900 border border-zinc-800 hover:border-luxury-gold text-[10px] font-mono text-zinc-400 hover:text-white tracking-wider uppercase transition-colors"
                  >
                    Discuss on WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

      </AnimatePresence>

    </div>
  );
}
