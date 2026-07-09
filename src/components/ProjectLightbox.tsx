import { motion } from 'motion/react';
import { X, Calendar, MapPin, AreaChart, User, Star } from 'lucide-react';
import { Project } from '../data';
import BeforeAfterSlider from './BeforeAfterSlider';

interface ProjectLightboxProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  if (!project) return null;

  const isRenovation = project.category === 'renovations' && project.beforeImage && project.afterImage;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/95 overflow-y-auto no-scrollbar">
      {/* Background overlay */}
      <div 
        id="lightbox-overlay"
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        onClick={onClose}
      />

      {/* Lightbox Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-5xl bg-zinc-950 border border-luxury-gold/30 rounded-xl overflow-hidden z-10 shadow-2xl my-8"
      >
        {/* Close Button */}
        <button
          id="close-lightbox"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/60 border border-white/10 text-zinc-300 hover:text-luxury-gold hover:border-luxury-gold/50 transition-colors"
          aria-label="Close Project Details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Left Column: Visual Showcase (Media) */}
          <div className="lg:col-span-7 bg-black flex flex-col justify-center min-h-[300px] md:min-h-[450px]">
            {isRenovation ? (
              <div className="p-4 md:p-6 w-full h-full flex flex-col justify-center bg-zinc-900/50">
                <BeforeAfterSlider 
                  beforeImage={project.beforeImage!} 
                  afterImage={project.afterImage!} 
                  height="h-[250px] sm:h-[350px] md:h-[400px]"
                />
              </div>
            ) : (
              <div className="relative w-full h-full group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover min-h-[300px] md:min-h-[450px] lg:h-[600px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider bg-luxury-gold text-black uppercase">
                    {project.categoryLabel}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Narrative Specifications */}
          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between max-h-[600px] lg:overflow-y-auto no-scrollbar border-t lg:border-t-0 lg:border-l border-zinc-900 bg-zinc-950">
            
            {/* Header Details */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono text-luxury-gold tracking-widest uppercase">
                  {project.location}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif text-white font-semibold leading-tight tracking-wide mb-4">
                {project.title}
              </h3>
              
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Technical Specifications Grid */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-900 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-luxury-gold shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">CLIENT</span>
                    <span className="text-xs font-medium text-zinc-300">{project.client}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-luxury-gold shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">LOCATION</span>
                    <span className="text-xs font-medium text-zinc-300">{project.location.split(',')[0]}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-luxury-gold shrink-0">
                    <AreaChart className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">SPATIAL AREA</span>
                    <span className="text-xs font-medium text-zinc-300">{project.area}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-luxury-gold shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-zinc-500 uppercase">YEAR</span>
                    <span className="text-xs font-medium text-zinc-300">{project.year}</span>
                  </div>
                </div>
              </div>

              {/* Project Highlights / Scope */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3 font-semibold">
                  PROJECT SPECIFICATIONS
                </h4>
                <ul className="space-y-2">
                  {project.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-2 text-xs text-zinc-400 leading-relaxed">
                      <span className="text-luxury-gold mt-1 shrink-0">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Testimonial Panel */}
            {project.testimonial && (
              <div className="mt-4 p-4 rounded-lg bg-zinc-900/40 border border-luxury-gold/10 relative">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(project.testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-luxury-gold text-luxury-gold" />
                  ))}
                </div>
                <p className="text-xs italic text-zinc-400 leading-relaxed mb-2">
                  "{project.testimonial.quote}"
                </p>
                <span className="block text-[10px] font-mono text-zinc-300 font-semibold uppercase">
                  - {project.testimonial.name}
                </span>
              </div>
            )}

          </div>

        </div>
      </motion.div>
    </div>
  );
}
