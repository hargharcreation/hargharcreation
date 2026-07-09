import { useState, useEffect } from 'react';
import { Smartphone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after a short delay for nice engagement
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppRedirect = () => {
    const textMessage = "Hello HAR GHAR CREATION, I would like to book a free consultation for an upcoming architecture/interior project. Please share available slots.";
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encoded}`, '_blank');
  };

  return (
    <div id="whatsapp-floating-trigger" className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip Notification */}
      {showTooltip && (
        <div className="bg-zinc-950 border border-emerald-500/30 text-white rounded-lg px-3 py-2 text-xs shadow-xl flex items-center gap-2 max-w-xs animate-fade-in-right">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-medium">Chief Architect is online now</span>
          <button 
            onClick={() => setShowTooltip(false)}
            className="p-0.5 text-zinc-500 hover:text-white rounded"
            title="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Button with Pulse Outer Glow */}
      <button
        onClick={handleWhatsAppRedirect}
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-2xl relative transition-transform hover:scale-110 active:scale-95 cursor-pointer group"
        aria-label="Connect via WhatsApp"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-600/30 animate-ping group-hover:animate-none pointer-events-none" />
        <Smartphone className="w-7 h-7 stroke-[1.8] fill-white text-emerald-600" />
      </button>
    </div>
  );
}
