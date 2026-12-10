import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Layers, MessageSquarePlus } from 'lucide-react';
import { type ProductGradeItem } from '../data/productsData';
import { triggerProductInquiryPrefill } from './PartnerWithUs';
import { useCMS } from '../context/CMSContext';

interface ProductSectionBlock {
  id: number;
  categoryLabel: string;
  sectionSlug: string;
  title: string;
  description: string;
  grades: ProductGradeItem[];
  imageOnRight: boolean;
}

// Interactive Nested Image Slider synced with grade pills
const ProductImageSlider: React.FC<{
  grades: ProductGradeItem[];
  activeIdx: number;
  onSelectIdx: (idx: number) => void;
  onNavigate?: (slug: string) => void;
}> = ({ grades, activeIdx, onSelectIdx, onNavigate }) => {
  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIdx((activeIdx - 1 + grades.length) % grades.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelectIdx((activeIdx + 1) % grades.length);
  };

  const activeGrade = grades[activeIdx] || grades[0];

  return (
    <div className="w-full flex flex-col items-center">
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ duration: 0.3 }}
        onClick={() => onNavigate?.(activeGrade.slug)}
        className="relative w-full rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl border border-gray-200/80 dark:border-slate-800 bg-gray-900 group card-3d cursor-pointer"
      >
        <div className="relative h-64 sm:h-80 md:h-[340px] lg:h-[360px] w-full overflow-hidden">
          {grades.map((grade, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={grade.slug}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.05,
                  zIndex: isActive ? 10 : 1,
                }}
                transition={{ duration: 0.65, ease: 'easeInOut' }}
                className="absolute inset-0 pointer-events-none"
              >
                <img
                  src={grade.image}
                  alt={grade.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
              </motion.div>
            );
          })}

          {/* Top Left ISRI Badge */}
          <div className="absolute top-3.5 left-3.5 z-20 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-semibold border border-white/15">
            {activeGrade.isriCode}
          </div>

          {/* Bottom Caption Overlay */}
          <div className="absolute bottom-10 left-4 right-4 z-20 flex items-center justify-between gap-2 text-white">
            <div className="pointer-events-none">
              <span className="text-[11px] uppercase tracking-wider text-sky-300 font-bold block">
                {activeGrade.subCategoryLabel}
              </span>
              <span className="text-sm sm:text-base font-extrabold drop-shadow">
                {activeGrade.name}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerProductInquiryPrefill({
                    productSlug: activeGrade.slug,
                    productName: activeGrade.name,
                    isriCode: activeGrade.isriCode,
                  });
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-[var(--theme-primary)] hover:bg-[var(--theme-primary-hover)] text-white px-3.5 py-1.5 rounded-full shadow-lg transition-all cursor-pointer"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                <span>Enquire</span>
              </button>
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 pointer-events-none">
                View Specs <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Left & Right Arrow Navigation */}
        <button
          onClick={handlePrev}
          aria-label="Previous product grade"
          className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/50 hover:bg-[#b65862] text-white flex items-center justify-center backdrop-blur-md shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer btn-3d"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next product grade"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/50 hover:bg-[#b65862] text-white flex items-center justify-center backdrop-blur-md shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer btn-3d"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Carousel Indicator Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-1.5 bg-black/45 backdrop-blur-md px-2.5 py-1 rounded-full">
          {grades.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={(e) => {
                e.stopPropagation();
                onSelectIdx(dotIdx);
              }}
              aria-label={`Select ${grades[dotIdx].name}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                dotIdx === activeIdx
                  ? 'w-5 h-1.5 bg-white shadow-sm'
                  : 'w-1.5 h-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </motion.div>

      <span className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mt-3 text-center tracking-wide">
        {activeGrade.name} · {activeGrade.purity}
      </span>
    </div>
  );
};

const ProductRowBlock: React.FC<{
  product: ProductSectionBlock;
  onNavigate?: (slug: string) => void;
}> = ({ product, onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % product.grades.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [product.grades.length]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, x: product.imageOnRight ? -45 : 45 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`lg:col-span-6 space-y-4 ${
          product.imageOnRight ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-[var(--theme-primary)] text-[11px] font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-700">
          <Layers className="w-3.5 h-3.5" />
          <span>{product.categoryLabel}</span>
        </div>

        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[#b65862] dark:text-rose-400 leading-snug sm:leading-tight tracking-tight">
          {product.title}
        </h3>

        <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm md:text-[14.5px] leading-relaxed text-justify sm:text-left font-normal">
          {product.description}
        </p>

        {/* Interactive Material Grade Pills */}
        <div className="pt-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2.5">
            Available Grades (Click to View Specifications):
          </span>
          <div className="flex flex-wrap gap-2">
            {product.grades.map((grade, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={grade.slug}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => onNavigate?.(grade.slug)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 border ${
                    isSelected
                      ? 'bg-[#b65862] text-white border-transparent shadow-md'
                      : 'bg-slate-50 dark:bg-slate-900/70 text-gray-700 dark:text-gray-300 border-slate-200 dark:border-slate-700 hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)]'
                  }`}
                >
                  <span>{grade.name}</span>
                  <ArrowRight className="w-3 h-3 opacity-80" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => onNavigate?.(product.sectionSlug)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#072d4b] dark:text-sky-400 hover:text-[var(--theme-primary)] transition-colors cursor-pointer group"
          >
            <span>Explore Full {product.categoryLabel.split('·')[0].trim()} Catalog</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>

      {/* Multiple Image Slider Container */}
      <motion.div
        initial={{ opacity: 0, x: product.imageOnRight ? 45 : -45 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
        className={`lg:col-span-6 ${
          product.imageOnRight ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <ProductImageSlider
          grades={product.grades}
          activeIdx={activeIdx}
          onSelectIdx={setActiveIdx}
          onNavigate={onNavigate}
        />
      </motion.div>
    </div>
  );
};

export interface ProductsComponentProps {
  onNavigate?: (slug: string) => void;
}

export const Products: React.FC<ProductsComponentProps> = ({ onNavigate }) => {
  const {
    ferrousGrades,
    nonFerrousCopperGrades,
    nonFerrousAluminiumGrades,
    site,
    productSections,
  } = useCMS();

  const gradesForSubCategory = (subCategory: string): ProductGradeItem[] => {
    if (subCategory === 'ferrous') return ferrousGrades;
    if (subCategory === 'copper') return nonFerrousCopperGrades;
    if (subCategory === 'aluminium') return nonFerrousAluminiumGrades;
    return [...ferrousGrades, ...nonFerrousCopperGrades, ...nonFerrousAluminiumGrades];
  };

  const fallbackSections: ProductSectionBlock[] = [
    {
      id: 1,
      categoryLabel: 'Ferrous Section',
      sectionSlug: 'ferrous-scrap',
      title: 'Ferrous Heavy Metals — HMS 1, CRC / End-Cutting & Cast Iron Scrap',
      description:
        'Our Ferrous Scrap division supplies furnace-ready HMS 1 Heavy Metals (6mm+ structural beams and plate), low-carbon CRC & End-Cutting Scrap stampings, and broken Cast Iron Foundry Scrap. Strictly radiation-screened and sheared to uniform induction and electric arc furnace dimensions.',
      grades: ferrousGrades,
      imageOnRight: true,
    },
    {
      id: 2,
      categoryLabel: 'Non-Ferrous Section · Copper Scrap',
      sectionSlug: 'non-ferrous-scrap',
      title: 'Copper Scrap Solutions — Wire, Refined Ingot, Armature, Tally & AC Pipe',
      description:
        'Under our Non-Ferrous Copper Scrap division, we supply high-conductivity Copper Wire, fire-refined Copper Ingots, Copper Armature Scrap, Copper Tally, and clean AC Pipe tubing. Every lot undergoes rigorous optical spectrometry (OES) and magnetic separation to guarantee clean recovery and reliable melt yield for continuous rod mills, foundries, and industrial refiners.',
      grades: nonFerrousCopperGrades,
      imageOnRight: false,
    },
    {
      id: 3,
      categoryLabel: 'Non-Ferrous Section · Aluminium',
      sectionSlug: 'non-ferrous-scrap',
      title: 'Aluminium Solutions — Alloy Ingot, 6063 Extrusion, Tense, Wire & Purja',
      description:
        'Our Non-Ferrous Aluminium division delivers precision-sorted Alloy Ingots, Extrusion Scrap (6063), Cast Scrap (Tense), Wire & Cable Scrap, de-oiled Turning & Borings, and clean Aluminium Purja. Engineered for automotive die-casting, architectural billet remelting, and steel deoxidation with dependable alloy consistency.',
      grades: nonFerrousAluminiumGrades,
      imageOnRight: true,
    },
  ];

  const productSectionsData: ProductSectionBlock[] = productSections?.length
    ? productSections.map((section) => ({
        id: section.id,
        categoryLabel: section.label,
        sectionSlug: section.categorySlug,
        title: section.title,
        description: section.description,
        grades: gradesForSubCategory(section.subCategory),
        imageOnRight: section.imageOnRight,
      }))
    : fallbackSections;

  return (
    <section
      id="products"
      className="w-full bg-white dark:bg-[#07131e] py-16 sm:py-20 md:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">
            {site?.productsSection?.kicker || 'Two Core Divisions · Ferrous & Non-Ferrous'}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#b65862] dark:text-rose-400 tracking-tight mt-1">
            {site?.productsSection?.heading || 'Products'}
          </h2>
          <div className="w-16 h-1 bg-[#b65862]/30 dark:bg-rose-500/40 mx-auto mt-3 rounded-full" />
        </motion.div>

        {/* Product Items List (Alternating Left & Right Layout) */}
        <div className="space-y-20 sm:space-y-24 md:space-y-28">
          {productSectionsData.map((product) => (
            <ProductRowBlock
              key={product.id}
              product={product}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
