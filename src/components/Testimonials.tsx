import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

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
    materialSupplied: 'Aluminium Alloy Ingot & Cast Tense Scrap',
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
  const { testimonials: cmsTestimonials, site } = useCMS();
  const activeTestimonials = cmsTestimonials && cmsTestimonials.length > 0 ? cmsTestimonials : testimonialsData;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = activeIndex % activeTestimonials.length;

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % activeTestimonials.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, activeTestimonials.length]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + activeTestimonials.length) % activeTestimonials.length);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % activeTestimonials.length);
  };

  const handleSelectDot = (idx: number) => {
    setDirection(idx > safeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const currentItem = activeTestimonials[safeIndex];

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
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] text-xs font-bold uppercase tracking-wider mb-3 border border-[var(--theme-primary)]/20">
            <Quote className="w-3.5 h-3.5" />
            <span>Industrial Partner Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#072d4b] dark:text-white tracking-tight">
            {site?.testimonialsHeader.heading || 'Trusted by Foundries, Mills & Manufacturers'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mt-2.5">
            {site?.testimonialsHeader.subheading ||
              'Long-term B2B supply partnerships backed by assay accuracy, certified weighbridge dispatch, and reliable metal recovery.'}
          </p>
        </motion.div>

        {/* Carousel Viewport */}
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Side Prev/Next Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden sm:flex absolute -left-5 lg:-left-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#072d4b] dark:text-gray-200 hover:bg-[var(--theme-primary)] hover:text-white hover:border-transparent items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden sm:flex absolute -right-5 lg:-right-14 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[#072d4b] dark:text-gray-200 hover:bg-[var(--theme-primary)] hover:text-white hover:border-transparent items-center justify-center shadow-lg transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Animated Slide Card */}
          <div className="overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentItem.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 55 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -55 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="relative rounded-3xl p-7 sm:p-10 md:p-12 bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-xl dark:shadow-2xl"
              >
                {/* Top Accent Line */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[var(--theme-primary)] to-transparent opacity-80" />

                {/* Stars + Material Supplied Tag */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: currentItem.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400"
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/70 dark:border-emerald-900/40 px-3 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {currentItem.materialSupplied}
                  </span>
                </div>

                {/* Quote Body */}
                <div className="relative my-3">
                  <Quote className="w-8 h-8 text-[var(--theme-primary)]/20 mb-2 pointer-events-none" />
                  <p className="text-gray-700 dark:text-gray-200 text-base sm:text-lg md:text-xl leading-relaxed font-medium">
                    "{currentItem.quote}"
                  </p>
                </div>

                {/* Author Row */}
                <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#072d4b] to-[var(--theme-primary)] text-white font-bold text-sm flex items-center justify-center shadow-sm shrink-0">
                      {currentItem.name
                        .split(' ')
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((n) => n[0]?.toUpperCase())
                        .join('')}
                    </div>
                    <h4 className="text-base sm:text-lg font-extrabold text-[#072d4b] dark:text-white tracking-tight">
                      {currentItem.name}
                    </h4>
                  </div>

                  <span className="text-xs font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-full">
                    {String(safeIndex + 1).padStart(2, '0')} / {String(activeTestimonials.length).padStart(2, '0')}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Controls + Dot Indicators */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="sm:hidden w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {activeTestimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectDot(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === safeIndex
                      ? 'w-8 bg-[var(--theme-primary)]'
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next slide"
              className="sm:hidden w-9 h-9 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
