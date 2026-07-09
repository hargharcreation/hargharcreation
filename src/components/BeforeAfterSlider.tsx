import { useState, useRef, useEffect, MouseEvent, TouchEvent } from 'react';
import { ChevronsLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  height?: string;
  title?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  height = "h-[450px]",
  title
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0-100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleTouchStart = () => setIsDragging(true);

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div className="flex flex-col w-full">
      {title && (
        <h4 className="text-sm font-sans uppercase tracking-widest text-luxury-gold mb-3 font-medium text-center">
          {title}
        </h4>
      )}
      <div
        id="before-after-container"
        ref={containerRef}
        className={`relative w-full ${height} overflow-hidden rounded-lg select-none cursor-ew-resize border border-zinc-800`}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* After Image (Full Background) */}
        <img
          src={afterImage}
          alt="Renovation After"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute right-4 bottom-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded text-[10px] md:text-xs font-mono text-zinc-300 border border-white/10 tracking-widest uppercase">
          AFTER
        </div>

        {/* Before Image (Clipped overlay) */}
        <div
          className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt="Renovation Before"
            className="absolute inset-y-0 left-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width || '100vw' }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute left-4 bottom-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded text-[10px] md:text-xs font-mono text-zinc-300 border border-white/10 tracking-widest uppercase">
            BEFORE
          </div>
        </div>

        {/* Separator Slider Bar */}
        <div
          className="absolute inset-y-0 w-[2px] bg-luxury-gold cursor-ew-resize flex items-center justify-center pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Slider Handle Button */}
          <div className="absolute w-10 h-10 rounded-full bg-luxury-charcoal border-2 border-luxury-gold flex items-center justify-center text-luxury-gold slider-handle-glow shadow-xl cursor-ew-resize pointer-events-auto transition-transform hover:scale-110 active:scale-95">
            <ChevronsLeftRight className="w-5 h-5 animate-pulse" />
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-zinc-400 mt-2 font-mono">
        Drag slider left or right to compare structural evolution
      </p>
    </div>
  );
}
