import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight, Building2, CheckCircle2 } from 'lucide-react';

interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  company: string;
  materialSupplied: string;
  rating: number;
  quote: string;
}

const testimonialsData: TestimonialItem[] = [
  {
    id: 1,
    name: 'Rajesh Kulkarni',
    role: 'VP Procurement',
    company: 'Precision Die-Cast Foundries Pvt. Ltd.',
    materialSupplied: 'Aluminium Alloy Ingot & Tense Scrap',
    rating: 5,
    quote:
      'Innovix Industries has stabilized our secondary aluminium melt chemistry for over three years. Every lot of ADC-12 Alloy Ingot and Cast Tense arrives with spectro verification and minimal dross loss.',
  },
  {
    id: 2,
    name: 'Ankit Maheshwari',
    role: 'Director of Operations',
    company: 'Vardhman Conductors & Cable Mills',
    materialSupplied: 'Bright Copper Wire & Refined Copper Ingot',
    rating: 5,
    quote:
      'Purity and dispatch punctuality set Innovix apart. Their bright Millberry copper wire and refined copper ingots run cleanly in our continuous rod lines with zero foreign attachments or moisture delays.',
  },
  {
    id: 3,
    name: 'Sandeep Deshmukh',
    role: 'Plant Head — Melting Shop',
    company: 'Shree Ispat Induction Rolling Mills',
    materialSupplied: 'HMS 1 Heavy Metals & CRC End-Cutting',
    rating: 5,
    quote:
      'Consistent cutting dimensions and transparent digital weighbridge documentation make sourcing HMS 1 Heavy Metals and CRC bundles from Innovix completely hassle-free across peak rolling schedules.',
  },
  {
    id: 4,
    name: 'Farhan Siddiqui',
    role: 'Supply Chain Lead',
    company: 'Apex Architectural Extrusions',
    materialSupplied: 'Aluminium 6063 Extrusion & AC Pipe',
    rating: 5,
    quote:
      'Their 6063 extrusion scrap segregation and clean AC copper pipe lots have noticeably improved our billet homogenization yield while helping us hit our annual recycled-content ESG targets.',
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  return (
    <section
      id="testimonials"
      className="w-full scroll-mt-20 bg-[#f8fafc] dark:bg-[#050d15] py-16 sm:py-20 md:py-24 overflow-hidden relative select-none transition-colors duration-300 border-t border-slate-200/70 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-xs font-bold uppercase tracking-wider mb-3 border border-[var(--theme-primary)]/20">
              <Quote className="w-3.5 h-3.5" />
              <span>Industrial Partner Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#072d4b] dark:text-white tracking-tight">
              Trusted by Foundries, Mills & Manufacturers
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mt-2.5 max-w-xl">
              Long-term B2B supply partnerships backed by assay accuracy, certified weighbridge dispatch, and reliable metal recovery.
            </p>
          </div>

          {/* Desktop Carousel Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:bg-[var(--theme-primary)] hover:text-white hover:border-transparent flex items-center justify-center shadow-sm transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:bg-[var(--theme-primary)] hover:text-white hover:border-transparent flex items-center justify-center shadow-sm transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Responsive 2x2 / 4-card Showcase with Highlighted Active Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 perspective-1000">
          {testimonialsData.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -5, scale: 1.01 }}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 cursor-pointer flex flex-col justify-between card-3d border ${
                  isHighlighted
                    ? 'bg-white dark:bg-[#091724] border-[var(--theme-primary)] shadow-xl dark:shadow-2xl'
                    : 'bg-white/85 dark:bg-[#091724]/80 border-slate-200/80 dark:border-slate-800 shadow-md hover:shadow-lg'
                }`}
              >
                <div>
                  {/* Top Row: Stars & Material Tag */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="w-4 h-4 text-amber-400 fill-amber-400"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-900/40 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      {item.materialSupplied}
                    </span>
                  </div>

                  {/* Quote Text */}
                  <div className="relative">
                    <Quote className="w-8 h-8 text-[var(--theme-primary)]/15 absolute -top-1 -left-1 pointer-events-none" />
                    <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-[15px] leading-relaxed relative z-10 pl-3">
                      "{item.quote}"
                    </p>
                  </div>
                </div>

                {/* Author Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#072d4b] dark:text-white">
                      {item.name}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-0.5">
                      <Building2 className="w-3.5 h-3.5 text-[var(--theme-primary)] shrink-0" />
                      <span>
                        {item.role} · {item.company}
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
