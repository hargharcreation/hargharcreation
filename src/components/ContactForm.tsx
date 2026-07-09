import { useState, FormEvent, useEffect } from 'react';
import { Send, CheckCircle, Smartphone, MapPin, Sparkles, Trash2, Calendar } from 'lucide-react';
import { COMPANY_INFO } from '../data';

interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  propertyType: string;
  area: string;
  budget: string;
  message: string;
  timestamp: string;
  status: 'Pending Review' | 'Consultant Assigned' | 'Scheduled';
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyType: 'Residential Villa',
    area: '',
    budget: 'Premium (50L - 1 Cr)',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>([]);

  // Load existing local bookings for premium local experience
  useEffect(() => {
    try {
      const stored = localStorage.getItem('harghar_bookings');
      if (stored) {
        setSavedBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate luxury API response delay
    setTimeout(() => {
      const newBooking: BookingRecord = {
        id: 'booking-' + Date.now(),
        ...formData,
        timestamp: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: 'Pending Review'
      };

      const updatedBookings = [newBooking, ...savedBookings];
      setSavedBookings(updatedBookings);
      try {
        localStorage.setItem('harghar_bookings', JSON.stringify(updatedBookings));
      } catch (e) {
        console.error(e);
      }

      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Clear form
      setFormData({
        name: '',
        phone: '',
        email: '',
        propertyType: 'Residential Villa',
        area: '',
        budget: 'Premium (50L - 1 Cr)',
        message: ''
      });
    }, 1500);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = savedBookings.filter(b => b.id !== id);
    setSavedBookings(updated);
    try {
      localStorage.setItem('harghar_bookings', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const triggerWhatsAppDirect = () => {
    const textMessage = `Hello HAR GHAR CREATION team, I am interested in booking a luxury design consultation.
- Name: ${formData.name || 'Interested Client'}
- Property Type: ${formData.propertyType}
- Budget Segment: ${formData.budget}
- Area Size: ${formData.area || 'TBD'} Sq. Ft.
Please arrange an introductory call. Thank you!`;
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  const triggerWhatsAppForSaved = (booking: BookingRecord) => {
    const textMessage = `Hello HAR GHAR CREATION team, I have submitted a consultation request on your website. Here are my details:
- Reference ID: ${booking.id}
- Name: ${booking.name}
- Phone: ${booking.phone}
- Property Type: ${booking.propertyType}
- Area: ${booking.area} Sq. Ft.
- Budget: ${booking.budget}
Please check and confirm my slot.`;
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Contact Form Console */}
      <div className="lg:col-span-7 bg-zinc-950/60 backdrop-blur-md border border-zinc-800 rounded-2xl p-6 md:p-8 relative">
        <div className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 rounded bg-luxury-gold/10 border border-luxury-gold/30 text-[10px] font-mono text-luxury-gold uppercase tracking-widest flex items-center gap-1.5">
          <Sparkles className="w-3 h-3 animate-pulse" /> Free site visit included
        </div>

        <h3 className="text-xl md:text-2xl font-serif text-white mb-6 tracking-wide font-semibold">
          Book Design Consultation
        </h3>

        {submitSuccess ? (
          <div className="py-8 text-center flex flex-col items-center justify-center">
            <CheckCircle className="w-16 h-16 text-luxury-gold mb-4 stroke-1 animate-bounce" />
            <h4 className="text-lg font-serif text-white font-medium mb-2">
              Consultation Scheduled Successfully!
            </h4>
            <p className="text-xs text-zinc-400 max-w-md mx-auto mb-6 leading-relaxed">
              Your structural briefing has been archived in local storage. Our Chief Architect will reach out on your phone number within 4 business hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center w-full max-w-sm">
              <button
                type="button"
                onClick={() => setSubmitSuccess(false)}
                className="px-5 py-2.5 rounded-lg border border-zinc-700 text-zinc-300 text-xs font-medium hover:border-white transition-colors"
              >
                Submit Another Request
              </button>
              <button
                type="button"
                onClick={() => {
                  const last = savedBookings[0];
                  if (last) triggerWhatsAppForSaved(last);
                }}
                className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-500 transition-colors flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" /> Instant WhatsApp Sync
              </button>
            </div>
          </div>
        ) : (
          <form id="consultation-form" onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Yadav"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-lg bg-zinc-900/60 border ${
                    errors.name ? 'border-red-500' : 'border-zinc-800 focus:border-luxury-gold'
                  } text-white text-sm outline-none transition-colors font-sans`}
                />
                {errors.name && <span className="text-[10px] text-red-500 mt-1 block">{errors.name}</span>}
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 99991 23456"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-lg bg-zinc-900/60 border ${
                    errors.phone ? 'border-red-500' : 'border-zinc-800 focus:border-luxury-gold'
                  } text-white text-sm outline-none transition-colors font-sans`}
                />
                {errors.phone && <span className="text-[10px] text-red-500 mt-1 block">{errors.phone}</span>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. client@domain.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-lg bg-zinc-900/60 border ${
                    errors.email ? 'border-red-500' : 'border-zinc-800 focus:border-luxury-gold'
                  } text-white text-sm outline-none transition-colors font-sans`}
                />
                {errors.email && <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>}
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                  Property Type
                </label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 focus:border-luxury-gold text-white text-sm outline-none transition-colors font-sans"
                >
                  <option value="Residential Villa">Luxury Residential Villa</option>
                  <option value="Modern Bungalow">Modern Independent Bungalow</option>
                  <option value="Penthouse Renovation">Premium Penthouse</option>
                  <option value="Commercial Office">Boutique Commercial Office</option>
                  <option value="Retail Showroom">Luxury Retail Showroom</option>
                  <option value="Turnkey Construction">Complete Turnkey Construction</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                  Approx Area (Sq. Ft.)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 4500"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 focus:border-luxury-gold text-white text-sm outline-none transition-colors font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                  Estimated Budget Range
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 focus:border-luxury-gold text-white text-sm outline-none transition-colors font-sans"
                >
                  <option value="Premium (50L - 1 Cr)">Premium (₹50 Lakhs - ₹1 Cr)</option>
                  <option value="Luxury (1 Cr - 2.5 Cr)">Luxury (₹1 Cr - ₹2.5 Cr)</option>
                  <option value="Ultra-Luxury (2.5 Cr+)">Ultra-Luxury (₹2.5 Cr+)</option>
                  <option value="Commercial Turnkey">Commercial Turnkey Quotation</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-1.5">
                Design Vision & Spatial Requirements
              </label>
              <textarea
                rows={3}
                placeholder="Briefly describe your vision (e.g., 4 BHK, double-height ceiling, Vastu oriented, Italian marble finishes...)"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800 focus:border-luxury-gold text-white text-sm outline-none transition-colors resize-none font-sans"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-3 bg-[#C5A059] text-black text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:bg-black hover:text-[#C5A059] border border-[#C5A059] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Analyzing Scope...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 stroke-2" /> Book Free Consultation
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={triggerWhatsAppDirect}
                className="px-6 py-3 border border-[#C5A059]/40 hover:border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059]/10 text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Smartphone className="w-4 h-4" /> WhatsApp Connect
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Local Bookings Archival Ledger */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        {/* Office details */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6">
          <h4 className="text-sm font-mono uppercase tracking-widest text-luxury-gold mb-4 font-semibold">
            Corporate Office
          </h4>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-zinc-500 mt-1 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-zinc-200">Gurgaon Hub</p>
                <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                  {COMPANY_INFO.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Smartphone className="w-4 h-4 text-zinc-500 mt-1 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-zinc-200">Consultation Hotline</p>
                <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                  {COMPANY_INFO.phone}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Live consultation ledger (archived states) */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-6 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-mono uppercase tracking-widest text-white font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4 text-luxury-gold" /> Booking Ledger
              </h4>
              <span className="text-[10px] font-mono bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded">
                Local Cache
              </span>
            </div>

            {savedBookings.length === 0 ? (
              <div className="py-8 text-center">
                <p className="text-xs text-zinc-500 leading-relaxed italic">
                  No active consultation slots saved on this device. Use the form to file your first conceptual plan.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[220px] overflow-y-auto no-scrollbar pr-1">
                {savedBookings.map((b) => (
                  <div key={b.id} className="p-3 bg-zinc-900/60 border border-zinc-800 rounded-lg text-xs relative group">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-zinc-200">{b.propertyType}</span>
                      <span className="text-[10px] bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 px-1.5 py-0.5 rounded">
                        {b.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-zinc-400">Client: {b.name} ({b.budget})</p>
                    <p className="text-[9px] text-zinc-500 mt-1">{b.timestamp}</p>
                    
                    <div className="absolute right-2 bottom-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5">
                      <button
                        onClick={() => triggerWhatsAppForSaved(b)}
                        className="text-[10px] bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white px-2 py-1 rounded transition-colors"
                      >
                        Push WA
                      </button>
                      <button
                        onClick={() => handleDeleteBooking(b.id)}
                        className="p-1 text-zinc-500 hover:text-red-400 rounded"
                        title="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {savedBookings.length > 0 && (
            <div className="mt-4 pt-3 border-t border-zinc-900 text-[10px] text-zinc-500 text-center font-mono">
              Your data is secured client-side using localStorage.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
