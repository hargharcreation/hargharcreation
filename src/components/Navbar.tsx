import { useState, useEffect } from 'react';
import { Menu, X, Phone, Compass } from 'lucide-react';
import { COMPANY_INFO } from '../data';
import Logo from './Logo';

interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Quick active section check
      const sections = ['home', 'about', 'services', 'projects', 'process', 'testimonials', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-luxury-gold/15 py-3 shadow-lg'
          : 'bg-gradient-to-b from-black/80 to-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="flex items-center gap-2 group"
          >
            <Logo className="w-10 h-10 transition-transform group-hover:scale-105 duration-300" />
            <div>
              <span className="block text-sm sm:text-base font-serif font-bold tracking-widest text-white leading-none group-hover:text-luxury-gold transition-colors">
                HAR GHAR CREATION
              </span>
              <span className="block text-[8px] font-mono tracking-widest text-zinc-500 uppercase mt-0.5">
                ARCHITECTURE & INTERIORS
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`text-xs font-mono uppercase tracking-widest transition-all hover:text-luxury-gold relative py-1 ${
                    activeSection === link.id
                      ? 'text-luxury-gold font-medium'
                      : 'text-zinc-400'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute bottom-0 inset-x-0 h-[1.5px] bg-luxury-gold" />
                  )}
                </a>
              ))}
            </div>

            {/* Book CTA */}
            <div className="flex items-center gap-4 border-l border-zinc-800 pl-6">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-luxury-gold transition-colors"
                title="Call support"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">{COMPANY_INFO.phone}</span>
              </a>

              <button
                id="navbar-book-cta"
                onClick={onBookClick}
                className="px-6 py-2.5 border border-[#C5A059] text-[10px] uppercase tracking-widest text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300 cursor-pointer"
              >
                Consultation
              </button>
            </div>
          </div>

          {/* Mobile Menu Controls */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onBookClick}
              className="px-4 py-1.5 border border-[#C5A059] text-[9px] uppercase tracking-widest text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300 cursor-pointer"
            >
              Consult
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1 text-zinc-400 hover:text-luxury-gold transition-colors"
              aria-label="Toggle Navigation Drawer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-zinc-950 border-b border-zinc-800 p-6 flex flex-col gap-5 shadow-2xl animate-fade-in-down">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`text-xs font-mono uppercase tracking-widest py-1 border-b border-zinc-900 ${
                  activeSection === link.id ? 'text-luxury-gold' : 'text-zinc-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="flex items-center justify-center gap-2 py-2.5 rounded border border-zinc-800 text-xs font-mono text-zinc-400 hover:text-luxury-gold transition-colors"
            >
              <Phone className="w-4 h-4" /> {COMPANY_INFO.phone}
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                onBookClick();
              }}
              className="w-full py-3 border border-[#C5A059] text-[10px] uppercase tracking-[0.2em] font-bold text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300 text-center"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
