import { useState } from 'react';
import { motion } from 'motion/react';
import { Building2, Paintbrush, Hammer, Sparkles, Compass, Briefcase, Video, Check } from 'lucide-react';
import { Service } from '../data';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const iconMap = {
  Building2,
  Paintbrush,
  Hammer,
  Sparkles,
  Compass,
  Briefcase,
  Video
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const IconComponent = iconMap[service.iconName] || Building2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden bg-zinc-950 border border-zinc-900 rounded-xl p-6 transition-all duration-300 hover:border-luxury-gold/40 flex flex-col justify-between h-[360px] group"
    >
      {/* Background Graphic Watermark */}
      <div className="absolute top-0 right-0 -translate-y-6 translate-x-6 w-32 h-32 rounded-full bg-luxury-gold/5 blur-2xl group-hover:bg-luxury-gold/10 transition-colors pointer-events-none" />

      <div>
        {/* Architectural Icon Header */}
        <div className="mb-6 flex justify-between items-center">
          <div className="w-12 h-12 rounded-lg bg-zinc-900/60 border border-zinc-800 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-black transition-all duration-300">
            <IconComponent className="w-6 h-6 stroke-[1.5]" />
          </div>
          <span className="text-xs font-mono text-zinc-600 font-semibold">
            0{index + 1}
          </span>
        </div>

        {/* Title & Desc */}
        <h4 className="text-lg font-serif text-white group-hover:text-luxury-gold transition-colors font-semibold tracking-wide mb-3">
          {service.title}
        </h4>
        <p className="text-zinc-400 text-xs leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Deliverables / Checklist - Visible always, highlighted on hover */}
        <ul className="space-y-2 mt-4">
          {service.details.slice(0, 3).map((detail, idx) => (
            <li key={idx} className="flex items-start gap-2 text-[11px] text-zinc-500 group-hover:text-zinc-300 transition-colors">
              <Check className="w-3 h-3 text-luxury-gold/70 mt-0.5 shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
          {service.details.length > 3 && (
            <li className="text-[10px] text-zinc-600 italic font-mono pl-5">
              + and more specifications
            </li>
          )}
        </ul>
      </div>
    </motion.div>
  );
}
