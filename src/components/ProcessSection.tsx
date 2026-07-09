import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ClipboardList, Compass, Layers, Settings, Gift } from 'lucide-react';
import { DESIGN_PROCESS } from '../data';

const stepIcons = [
  ClipboardList,
  Layers,
  Compass,
  Settings,
  Gift
];

export default function ProcessSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activeStep = DESIGN_PROCESS[activeStepIdx];
  const StepIcon = stepIcons[activeStepIdx] || ClipboardList;

  return (
    <div className="w-full">
      {/* Visual Timeline Header (Large screen stepper, mobile horizontal scroll) */}
      <div className="flex md:grid md:grid-cols-5 gap-4 overflow-x-auto no-scrollbar pb-6 border-b border-zinc-900 mb-8 md:mb-12">
        {DESIGN_PROCESS.map((step, idx) => {
          const Icon = stepIcons[idx] || ClipboardList;
          const isActive = idx === activeStepIdx;
          return (
            <button
              key={step.step}
              onClick={() => setActiveStepIdx(idx)}
              className={`flex-1 min-w-[200px] text-left p-4 rounded-xl border transition-all duration-300 relative group cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-zinc-950 border-luxury-gold shadow-lg shadow-luxury-gold/5'
                  : 'bg-zinc-950/40 border-zinc-900 hover:border-zinc-800'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[10px] font-mono font-bold tracking-widest ${
                  isActive ? 'text-luxury-gold' : 'text-zinc-600 group-hover:text-zinc-400'
                }`}>
                  PHASE {step.step}
                </span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                  isActive
                    ? 'bg-luxury-gold border-luxury-gold text-black'
                    : 'bg-zinc-900 border-zinc-800 text-zinc-500 group-hover:text-zinc-300'
                }`}>
                  <Icon className="w-4.5 h-4.5 stroke-[1.5]" />
                </div>
              </div>

              <h4 className={`text-xs uppercase font-sans tracking-wider font-semibold truncate ${
                isActive ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'
              }`}>
                {step.title}
              </h4>

              {isActive && (
                <span className="absolute bottom-0 inset-x-4 h-[2px] bg-luxury-gold" />
              )}
            </button>
          );
        })}
      </div>

      {/* Process Content Visualizer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStepIdx}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-zinc-950 border border-zinc-900 rounded-2xl p-6 md:p-8"
        >
          {/* Narrative description */}
          <div className="lg:col-span-7 space-y-4 md:space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-serif font-black text-luxury-gold">
                {activeStep.step}
              </span>
              <div className="h-6 w-[1px] bg-zinc-800" />
              <h3 className="text-lg md:text-xl font-serif font-bold text-white tracking-wide uppercase">
                {activeStep.title}
              </h3>
            </div>

            <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
              {activeStep.description}
            </p>

            <div className="pt-4 border-t border-zinc-900">
              <h4 className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase mb-3 font-semibold">
                PHASE DELIVERABLES & DOCUMENTATION
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeStep.deliverables.map((deliv, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-zinc-400">
                    <div className="w-4 h-4 rounded-full bg-luxury-gold/10 flex items-center justify-center text-luxury-gold shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-3" />
                    </div>
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Visual card placeholder with luxury graphic */}
          <div className="lg:col-span-5 bg-zinc-900/40 border border-zinc-800 rounded-xl p-6 flex flex-col justify-center items-center text-center h-[240px] md:h-[280px] relative overflow-hidden">
            {/* Ambient gold glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-gold/5 via-transparent to-transparent pointer-events-none" />
            <div className="w-16 h-16 rounded-full bg-luxury-gold/10 border border-luxury-gold/20 flex items-center justify-center text-luxury-gold mb-4 slider-handle-glow">
              <StepIcon className="w-8 h-8 stroke-[1.2]" />
            </div>
            
            <span className="text-[10px] font-mono text-luxury-gold uppercase tracking-widest mb-1 font-bold">
              ESTIMATED TIMELINE
            </span>
            <p className="text-sm font-semibold text-white">
              {activeStepIdx === 0 ? "1 - 3 Days" : activeStepIdx === 1 ? "1 - 2 Weeks" : activeStepIdx === 2 ? "2 - 3 Weeks" : activeStepIdx === 3 ? "2 - 6 Months" : "1 - 2 Weeks"}
            </p>
            <p className="text-[11px] text-zinc-500 mt-2 max-w-xs leading-relaxed">
              Timelines depend on site accessibility, layout sizing, and client approval velocities.
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
