import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Recycle, ShieldCheck, Zap, Globe2, ArrowUpRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

interface SustainabilityPillar {
  icon: React.FC<{ className?: string }>;
  title: string;
  metric: string;
  description: string;
}

const pillars: SustainabilityPillar[] = [
  {
    icon: Zap,
    title: 'Energy Conservation',
    metric: 'Up to 95% Saved',
    description:
      'Recycling secondary aluminium and copper eliminates energy-intensive primary mining and electrolytic ore reduction.',
  },
  {
    icon: Leaf,
    title: 'Carbon Footprint Cut',
    metric: '85% Lower CO2',
    description:
      'Supplying pre-sorted, furnace-ready feedstock measurably reduces greenhouse gas emissions across induction and arc melts.',
  },
  {
    icon: Recycle,
    title: 'Zero-Landfill Diversion',
    metric: '99% Recovery Rate',
    description:
      'Mechanical stripping, de-oiling, and magnetic separation convert industrial offcuts and end-of-life assets back into circular alloys.',
  },
  {
    icon: ShieldCheck,
    title: 'Traceable Environmental Safety',
    metric: '100% Screened',
    description:
      'Every incoming and outgoing consignment passes radiation portals, OES spectrometry, and hazardous containment checks.',
  },
];

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Zap,
  Leaf,
  Recycle,
  ShieldCheck,
  Globe2,
};

export const Sustainability: React.FC = () => {
  const { site } = useCMS();
  const cmsSust = site?.sustainability;
  const activeMetrics =
    cmsSust?.metrics && cmsSust.metrics.length > 0
      ? cmsSust.metrics
      : [
          { value: '95%', label: 'Less Energy vs. Virgin Aluminium' },
          { value: '85%', label: 'CO2 Emission Reduction' },
          { value: '100%', label: 'Recyclable Metal Circularity' },
        ];
  const activePillars =
    cmsSust?.pillars && cmsSust.pillars.length > 0
      ? cmsSust.pillars.map((p) => ({
          icon: ICON_MAP[p.iconName] || Leaf,
          title: p.title,
          metric: p.metric,
          description: p.description,
        }))
      : pillars;

  return (
    <section
      id="sustainability"
      className="w-full scroll-mt-20 bg-white dark:bg-[#07131e] py-16 sm:py-20 md:py-24 overflow-hidden relative select-none transition-colors duration-300"
    >
      {/* Subtle Background Accent */}
      <div className="absolute -left-24 top-1/4 w-96 h-96 bg-emerald-500/5 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-24 bottom-1/4 w-96 h-96 bg-[var(--theme-primary)]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Two-Column Intro + Feature Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-200/70 dark:border-emerald-800/60">
              <Leaf className="w-3.5 h-3.5" />
              <span>{cmsSust?.badge || 'Sustainability & Circular Metallurgy'}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-[40px] font-extrabold text-[#072d4b] dark:text-white tracking-tight leading-tight">
              {cmsSust?.heading || 'Powering Cleaner Industries Through Closed-Loop Metal Recycling'}
            </h2>

            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
              {cmsSust?.description ||
                'At Innovix Industries, sustainability is built into every tonne we grade and ship. By returning clean copper, aluminium, HMS 1 heavy metals, CRC stampings, and cast iron scrap back into modern foundries, we safeguard finite mineral reserves while cutting industrial energy demand.'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              {activeMetrics.map((m, idx) => (
                <div
                  key={idx}
                  className={`${
                    idx === 2 ? 'col-span-2 sm:col-span-1 ' : ''
                  }p-4 rounded-2xl bg-slate-50 dark:bg-[#091724] border border-slate-200/80 dark:border-slate-800`}
                >
                  <span
                    className={`text-2xl sm:text-3xl font-black block ${
                      idx === 0
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : idx === 1
                        ? 'text-[var(--theme-primary)]'
                        : 'text-[#072d4b] dark:text-white'
                    }`}
                  >
                    {m.value}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-gray-600 dark:text-gray-400 mt-1 block">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-800 h-72 sm:h-96 group">
              <img
                src={cmsSust?.image || '/non-ferrous-scrap-slider.png'}
                alt="Sustainable Circular Metal Recycling Facility"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#031526]/90 via-[#031526]/30 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
                    <Globe2 className="w-3.5 h-3.5" /> Green Supply Commitment
                  </div>
                  <p className="text-sm sm:text-base font-bold leading-snug max-w-md">
                    Responsible scrap segregation preserving natural resources for future industrial generations.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('partner');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#072d4b] text-xs font-semibold backdrop-blur-md border border-white/30 transition-all cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <span>Green Sourcing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4 Sustainability Pillar Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1000">
          {activePillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="p-6 rounded-2xl bg-[#f8fafc] dark:bg-[#091724] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 card-3d flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--theme-primary)] bg-white dark:bg-slate-900 px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#072d4b] dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Sustainability;
