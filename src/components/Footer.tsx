import { MapPin, Phone, Mail, Compass, ArrowUp, Instagram } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import Logo from './Logo';

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8 text-zinc-400 font-sans relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core directory grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-zinc-900">
          
          {/* Corporate Profile Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2">
            <Logo className="w-9 h-9" />
              <div>
                <span className="block text-sm font-serif font-bold tracking-widest text-white leading-none">
                  HAR GHAR CREATION
                </span>
                <span className="block text-[7px] font-mono tracking-widest text-zinc-500 uppercase mt-0.5">
                  ARCHITECTURE & INTERIORS
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              We specialize in constructing state-of-the-art residences, luxury villas, boutique commercial spaces, and comprehensive high-fidelity turnkey interior executions. Serving Gurgaon and the wider Delhi NCR area with Vastu compliance.
            </p>

            {/* Social media icons */}
            <div className="flex gap-3 pt-2">
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-luxury-gold hover:border-luxury-gold hover:scale-105 transition-all"
                title="Follow us on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigations */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white mb-4 font-semibold">
              NAVIGATION
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a
                  href="#home"
                  onClick={(e) => { e.preventDefault(); handleLinkClick('#home'); }}
                  className="hover:text-luxury-gold transition-colors"
                >
                  Home Showcase
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => { e.preventDefault(); handleLinkClick('#about'); }}
                  className="hover:text-luxury-gold transition-colors"
                >
                  About Our Firm
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => { e.preventDefault(); handleLinkClick('#services'); }}
                  className="hover:text-luxury-gold transition-colors"
                >
                  Core Expertise
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => { e.preventDefault(); handleLinkClick('#projects'); }}
                  className="hover:text-luxury-gold transition-colors"
                >
                  Featured Work
                </a>
              </li>
              <li>
                <a
                  href="#process"
                  onClick={(e) => { e.preventDefault(); handleLinkClick('#process'); }}
                  className="hover:text-luxury-gold transition-colors"
                >
                  Execution Process
                </a>
              </li>
            </ul>
          </div>

          {/* Core Services directory */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white mb-4 font-semibold">
              SERVICES
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleLinkClick('#services'); }} className="hover:text-luxury-gold transition-colors">
                  Architecture & Villa Blueprints
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleLinkClick('#services'); }} className="hover:text-luxury-gold transition-colors">
                  Luxury Turnkey Interior Design
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleLinkClick('#services'); }} className="hover:text-luxury-gold transition-colors">
                  Vastu Layout Planning
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleLinkClick('#services'); }} className="hover:text-luxury-gold transition-colors">
                  Structural Renovation & Remodels
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); handleLinkClick('#services'); }} className="hover:text-luxury-gold transition-colors">
                  Commercial Offices & Retail Hubs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact coordinates */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white mb-4 font-semibold">
              OFFICE HQ
            </h4>
            
            <div className="flex items-start gap-2.5 text-xs">
              <MapPin className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
              <span className="leading-relaxed text-zinc-400">
                {COMPANY_INFO.address}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-xs">
              <Phone className="w-4 h-4 text-luxury-gold shrink-0" />
              <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-luxury-gold transition-colors">
                {COMPANY_INFO.phone}
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-xs">
              <Mail className="w-4 h-4 text-luxury-gold shrink-0" />
              <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-luxury-gold transition-colors">
                {COMPANY_INFO.email}
              </a>
            </div>

            <button
              onClick={onBookClick}
              className="mt-2 w-full py-2 bg-zinc-900 border border-luxury-gold/20 hover:border-luxury-gold text-[10px] font-mono uppercase tracking-widest text-zinc-300 hover:text-white transition-colors rounded cursor-pointer text-center"
            >
              Request Call Back
            </button>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-[11px] font-mono text-zinc-600">
          <p>© {new Date().getFullYear()} HAR GHAR CREATION. All Rights Reserved. Turnkey Architecture & Interior Solutions.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-luxury-gold transition-colors mt-4 sm:mt-0 cursor-pointer"
            title="Scroll to Top"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
