import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  Layers,
  Cpu,
  PhoneCall,
  MessageSquarePlus,
} from "lucide-react";
import { StatsBanner } from "../components/StatsBanner";
import { FloatingActions } from "../components/FloatingActions";
import {
  PartnerWithUs,
  triggerProductInquiryPrefill,
} from "../components/PartnerWithUs";
import {
  productGrades,
  type ProductGradeItem,
} from "../data/productsData";
import { useCMS } from "../context/CMSContext";

export interface ProductPageData {
  slug: string;
  name: string;
  isCategory?: boolean;
  parentCategorySlug?: "ferrous-scrap" | "non-ferrous-scrap";
  parentCategoryName?: string;
  subCategoryName?: string;
  isriCode: string;
  badge: string;
  heroImage: string;
  heroSubtitle: string;
  purity: string;
  headline: string;
  fullDescription: string;
  specifications: { label: string; value: string }[];
  applications: string[];
  galleryImages: string[];
}

const categoryEntries: Record<string, ProductPageData> = {
  "ferrous-scrap": {
    slug: "ferrous-scrap",
    name: "Ferrous Scrap",
    isCategory: true,
    isriCode: "HMS 1, CRC / End-Cutting & Cast Iron",
    badge: "3 Heavy Melting & Foundry Grades",
    heroImage: "/products/hms1-heavy-metals-real.jpg",
    heroSubtitle: "HMS 1, CRC / End-Cutting & Cast Iron",
    purity: "ISRI 200-256 Furnace Ready",
    headline:
      "Ferrous Scrap Division — HMS 1 Heavy Metals, CRC / End-Cutting & Cast Iron",
    fullDescription:
      "Our Ferrous Scrap portfolio supplies heavy industrial charge materials including HMS 1 Heavy Metals (6mm+ steel plate & structural beams), prime low-carbon CRC / End-Cutting Scrap stampings, and broken machinery Cast Iron Scrap. Sheared to furnace-ready charging sizes and strictly screened for radiation safety and zero sealed vessels.",
    specifications: [
      {
        label: "Material Grades",
        value: "HMS 1 Heavy Metals, CRC / End-Cutting Scrap, Cast Iron Scrap",
      },
      {
        label: "ISRI Classifications",
        value: "ISRI 200/201 (HMS 1), 208 (Busheling/CRC), 252-256 (Cast Iron)",
      },
      {
        label: "Bulk Density",
        value: "0.90 - 1.25 Metric Tonnes / m³ Furnace Ready",
      },
      {
        label: "Safety & Sorting",
        value: "100% Radiation Screened & Non-Metallic Stripped",
      },
    ],
    applications: [
      "Induction Furnace Direct Melting & Billet Casting",
      "Electric Arc Furnace (EAF) Structural Steel Mills",
      "Grey Iron & SG Ductile Iron Cupola Foundries",
      "TMT Rebar, Bright Bar & Pipe Steel Rolling",
    ],
    galleryImages: ["/products/hms1-heavy-metals-real.jpg"],
  },
  "non-ferrous-scrap": {
    slug: "non-ferrous-scrap",
    name: "Non-Ferrous Scrap",
    isCategory: true,
    isriCode: "Copper Scrap & Aluminium Divisions",
    badge: "11 Certified Scrap & Ingot Grades",
    heroImage: "/Copper-wire.png",
    heroSubtitle: "Copper Scrap & Aluminium Supply",
    purity: "98% - 99.95% Assay Verified",
    headline:
      "Non-Ferrous Scrap Division — Copper Scrap & Aluminium Alloy Grades",
    fullDescription:
      "Our Non-Ferrous Scrap division encompasses two major specialized portfolios: Copper Scrap (Copper Wire, Refined Copper Ingot, Copper Armature Scrap, Tally, and AC Pipe) and Aluminium (Alloy Ingot, Extrusion Scrap 6063, Cast Scrap Tense, Wire & Cable Scrap, Turning & Borings, and Purja). Every consignment undergoes Optical Emission Spectrometry (OES) verification and magnetic separation to deliver consistent melting recovery.",
    specifications: [
      {
        label: "Copper Scrap Range",
        value: "Copper Wire, Refined Copper (Ingot), Armature, Tally, AC Pipe",
      },
      {
        label: "Aluminium Range",
        value:
          "Alloy Ingot, Extrusion (6063), Cast (Tense), Wire & Cable, Turning & Borings, Purja",
      },
      {
        label: "Quality Verification",
        value: "Batch Optical Emission Spectrometry (OES) & Density Inspection",
      }
      // {
      //   label: "Packaging & Dispatch",
      //   value: "Hydraulic compressed bales, notched ingots & 1 MT pallets",
      // },
    ],
    applications: [
      "Continuous Copper Rod (CCR) & Power Cable Mills",
      "Automotive Die-Casting & Alloy Ingot Foundries (ADC-12)",
      "Architectural 6063 Aluminium Extrusion Billets",
      "HVAC Seamless Copper Tubing & Brass Alloy Smelting",
    ],
    galleryImages: ["/Copper-wire.png"],
  },
};

const gradeEntries: Record<string, ProductPageData> = Object.fromEntries(
  productGrades.map((g) => [
    g.slug,
    {
      slug: g.slug,
      name: g.name,
      isCategory: false,
      parentCategorySlug: g.mainCategory,
      parentCategoryName: g.mainCategoryLabel,
      subCategoryName: g.subCategoryLabel,
      isriCode: g.isriCode,
      badge: g.badge,
      heroImage: g.image,
      heroSubtitle: g.subCategoryLabel,
      purity: g.purity,
      headline: g.headline,
      fullDescription: g.fullDescription,
      specifications: g.specifications,
      applications: g.applications,
      galleryImages: g.galleryImages,
    },
  ]),
);

// Legacy aliases so old direct URLs resolve cleanly
const legacyAliases: Record<string, ProductPageData> = {
  "copper-scrap": categoryEntries["non-ferrous-scrap"],
  "aluminium-scrap": gradeEntries["aluminium-purja"],
  "aluminium-wire": gradeEntries["aluminium-wire-cable"],
  "brass-scrap": categoryEntries["non-ferrous-scrap"],
  "recycling-materials": categoryEntries["ferrous-scrap"],
};

export const productCatalogRecord: Record<string, ProductPageData> = {
  ...categoryEntries,
  ...gradeEntries,
  ...legacyAliases,
};

export interface ProductDetailPageProps {
  slug: string;
  onNavigate?: (section: string) => void;
}

const GradeCardsGroup: React.FC<{
  title: string;
  subtitle: string;
  grades: ProductGradeItem[];
  onNavigate?: (section: string) => void;
}> = ({ title, subtitle, grades, onNavigate }) => (
  <div className="mb-14 last:mb-0">
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--theme-primary)]">
          {subtitle}
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#072d4b] dark:text-white mt-0.5">
          {title}
        </h3>
      </div>
      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
        {grades.length} Available Grades
      </span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {grades.map((item, idx) => (
        <motion.div
          key={item.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.35, delay: idx * 0.04 }}
          whileHover={{ y: -6, scale: 1.015 }}
          onClick={() => onNavigate?.(item.slug)}
          className="bg-white dark:bg-[#091724] rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between group cursor-pointer card-3d"
        >
          <div>
            <div className="h-44 overflow-hidden relative bg-slate-100 dark:bg-slate-800">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[10px] font-semibold">
                {item.isriCode}
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerProductInquiryPrefill({
                    productSlug: item.slug,
                    productName: item.name,
                    isriCode: item.isriCode,
                  });
                }}
                className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--theme-primary)] hover:bg-[var(--theme-primary-hover)] text-white text-[11px] font-bold shadow cursor-pointer"
              >
                <MessageSquarePlus className="w-3 h-3" />
                <span>Enquire</span>
              </button>
            </div>
            <div className="p-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/40 px-2.5 py-0.5 rounded-full">
                {item.purity}
              </span>
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white group-hover:text-[var(--theme-primary)] transition-colors mt-2.5">
                {item.name}
              </h4>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1.5 leading-relaxed line-clamp-2">
                {item.shortDesc}
              </p>
            </div>
          </div>
          <div className="px-5 pb-5 pt-1 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#072d4b] dark:text-sky-400 group-hover:text-[var(--theme-primary)] transition-colors">
              <span>Inspect Specifications</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerProductInquiryPrefill({
                  productSlug: item.slug,
                  productName: item.name,
                  isriCode: item.isriCode,
                });
              }}
              className="px-3 py-1.5 rounded-lg bg-[#072d4b] hover:bg-[var(--theme-primary)] text-white text-[11px] font-bold transition-colors cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const {
    products: cmsProducts,
    categories: cmsCategories,
    ferrousGrades,
    nonFerrousCopperGrades,
    nonFerrousAluminiumGrades,
  } = useCMS();

  const liveRecord: Record<string, ProductPageData> = {
    ...productCatalogRecord,
    ...(cmsCategories["ferrous-scrap"]
      ? {
          "ferrous-scrap": { ...cmsCategories["ferrous-scrap"], isCategory: true },
        }
      : {}),
    ...(cmsCategories["non-ferrous-scrap"]
      ? {
          "non-ferrous-scrap": { ...cmsCategories["non-ferrous-scrap"], isCategory: true },
        }
      : {}),
    ...Object.fromEntries(
      cmsProducts.map((g) => {
        const fallbackGrade = productGrades.find((fg) => fg.slug === g.slug);
        const resolvedImage = g.image || fallbackGrade?.image || '/copper-scrap-slider.png';
        const resolvedGallery =
          g.galleryImages?.length && g.galleryImages.some(Boolean)
            ? g.galleryImages
            : fallbackGrade?.galleryImages || [resolvedImage];
        return [
          g.slug,
          {
            slug: g.slug,
            name: g.name,
            isCategory: false,
            parentCategorySlug: g.mainCategory,
            parentCategoryName: g.mainCategoryLabel,
            subCategoryName: g.subCategoryLabel,
            isriCode: g.isriCode,
            badge: g.badge,
            heroImage: resolvedImage,
            heroSubtitle: g.subCategoryLabel,
            purity: g.purity,
            headline: g.headline,
            fullDescription: g.fullDescription,
            specifications: g.specifications,
            applications: g.applications,
            galleryImages: resolvedGallery,
          },
        ] as [string, ProductPageData];
      })
    ),
  };

  const product =
    liveRecord[slug] || liveRecord["ferrous-scrap"];

  const scrollToContact = () => {
    triggerProductInquiryPrefill({
      productSlug: product.slug,
      productName: product.name,
      isriCode: product.isriCode,
    });
  };

  return (
    <div className="w-full pt-16 sm:pt-20 bg-white dark:bg-[#07131e] text-slate-800 dark:text-slate-100 select-none transition-colors duration-300">
      {/* Breadcrumb Navigation Bar */}
      <div className="bg-slate-100/90 dark:bg-[#06121c] border-b border-slate-200/80 dark:border-slate-800 py-3 px-4 sm:px-6 lg:px-8 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <nav
            className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 overflow-x-auto py-0.5"
            aria-label="Breadcrumb"
          >
            <button
              onClick={() => onNavigate?.("home")}
              className="hover:text-[var(--theme-primary)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <button
              onClick={() => onNavigate?.("products")}
              className="hover:text-[var(--theme-primary)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Products
            </button>
            {product.parentCategorySlug && product.parentCategoryName && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <button
                  onClick={() => onNavigate?.(product.parentCategorySlug!)}
                  className="hover:text-[var(--theme-primary)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {product.parentCategoryName}
                </button>
              </>
            )}
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <span className="text-[#072d4b] dark:text-white font-semibold truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>

          <button
            onClick={() =>
              onNavigate?.(product.parentCategorySlug || "products")
            }
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--theme-primary)] hover:underline cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {product.parentCategoryName
                ? `Back to ${product.parentCategoryName}`
                : "All Products"}
            </span>
          </button>
        </div>
      </div>

      {/* 1. Primary Product Showcase: Bright Product Image + Detail Above the Fold */}
      {!product.isCategory ? (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Single Exact Product Image (No Second Image / Thumbnails) */}
            <motion.div
              key={`gallery-${product.slug}`}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 aspect-[4/3] group">
                <img
                  src={product.heroImage}
                  alt={product.name}
                  onError={(e) => {
                    const fallback = productGrades.find((fg) => fg.slug === product.slug)?.image || '/copper-scrap-slider.png';
                    if (e.currentTarget.src !== window.location.origin + fallback) {
                      e.currentTarget.src = fallback;
                    }
                  }}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 bg-[#072d4b]/90 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5 rounded-full border border-white/15 shadow">
                  {product.isriCode}
                </div>
                <div className="absolute top-4 right-4 bg-emerald-600/95 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow">
                  {product.purity}
                </div>
              </div>
            </motion.div>

            {/* Right Column: Complete Product Title, Description, Highlights & Contact Action */}
            <motion.div
              key={`details-${product.slug}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                {product.parentCategoryName && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[var(--theme-primary)] text-xs font-bold uppercase tracking-wider border border-sky-200 dark:border-sky-800/60">
                    <Sparkles className="w-3.5 h-3.5" />
                    {product.parentCategoryName}
                    {product.subCategoryName
                      ? ` · ${product.subCategoryName}`
                      : ""}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-200 dark:border-emerald-800/50">
                  <ShieldCheck className="w-3.5 h-3.5" /> {product.badge}
                </span>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl md:text-[42px] font-black text-[#072d4b] dark:text-white tracking-tight leading-tight">
                  {product.name}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-[var(--theme-primary)] mt-2 leading-snug">
                  {product.headline}
                </p>
              </div>

              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {product.fullDescription}
              </p>

              {/* Compact Quick Specifications Table */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {product.specifications
                  .filter((spec) => !spec.label?.toLowerCase().includes('packaging'))
                  .map((spec, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#091724] border border-slate-200/80 dark:border-slate-800"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block">
                      {spec.label}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#072d4b] dark:text-white mt-0.5 block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons: Contact & Quote */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--theme-primary)] hover:bg-[var(--theme-primary-hover)] text-white text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer btn-3d"
                >
                  <span>Request Quote </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="tel:01204977413"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-[#072d4b] dark:text-white text-xs sm:text-sm font-bold transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-[var(--theme-primary)]" />
                  <span>01204977413</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      ) : (
        /* Category Overview Hero Banner (for Ferrous Scrap & Non-Ferrous Scrap) */
        <section className="relative w-full h-[290px] sm:h-[340px] md:h-[390px] overflow-hidden flex items-center bg-[#072d4b] dark:bg-[#04121d]">
          <img
            src={product.heroImage}
            alt={product.name}
            onError={(e) => {
              const fallback = productGrades.find((fg) => fg.slug === product.slug)?.image || '/copper-scrap-slider.png';
              if (e.currentTarget.src !== window.location.origin + fallback) {
                e.currentTarget.src = fallback;
              }
            }}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.45] contrast-[1.1]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#031526]/95 via-[#07243e]/80 to-transparent"></div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-12 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-sm border border-sky-400/20 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" /> {product.isriCode}
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">
                {product.name}
              </h1>
              <p className="text-gray-200 dark:text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl mb-5">
                {product.headline}
              </p>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--theme-primary)] hover:bg-[var(--theme-primary-hover)] text-white text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer"
              >
                <span>Request Quote </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </section>
      )}

      {/* 2. Stats Strip */}
      <StatsBanner />

      {/* 2B. Category Breakdown Section (when viewing Ferrous Scrap or Non-Ferrous Scrap) */}
      {product.slug === "ferrous-scrap" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">
          <GradeCardsGroup
            title="Ferrous Scrap Grades"
            subtitle="Ferrous Division · Heavy Melting & Cast Iron"
            grades={ferrousGrades}
            onNavigate={onNavigate}
          />
        </section>
      )}

      {product.slug === "non-ferrous-scrap" && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">
          <GradeCardsGroup
            title="Copper Scrap"
            subtitle="Non-Ferrous Division · Copper Portfolio"
            grades={nonFerrousCopperGrades}
            onNavigate={onNavigate}
          />
          <GradeCardsGroup
            title="Aluminium"
            subtitle="Non-Ferrous Division · Aluminium Portfolio"
            grades={nonFerrousAluminiumGrades}
            onNavigate={onNavigate}
          />
        </section>
      )}

      {/* 3. Applications & Detailed Quality Parameters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Prime Industrial Applications */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-[var(--theme-primary)] text-xs font-bold uppercase tracking-wider shadow-sm">
              <Cpu className="w-4 h-4" /> Industrial Utilization
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#072d4b] dark:text-white leading-tight">
              Prime Industrial Applications
            </h2>

            {product.isCategory && (
              <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base leading-relaxed">
                {product.fullDescription}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {product.applications.map((app, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300 bg-slate-50 dark:bg-slate-900/70 p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-800 shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Technical Spec Sheet Box (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#072d4b] dark:bg-slate-900/90 text-white rounded-3xl p-7 sm:p-9 shadow-2xl relative overflow-hidden border border-white/10 dark:border-slate-800 shadow-3d-card">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-2 text-sky-300 text-xs font-bold uppercase tracking-wider mb-2">
                <Layers className="w-4 h-4" /> Technical Parameters
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-6 text-white">
                Quality Specifications
              </h3>

              <div className="space-y-4">
                {product.specifications
                  .filter((spec) => !spec.label?.toLowerCase().includes('packaging'))
                  .map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    className="pb-3 border-b border-white/10 dark:border-slate-800 last:border-0 last:pb-0"
                  >
                    <span className="text-[11px] uppercase tracking-wider text-gray-400 block font-medium">
                      {spec.label}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-white mt-0.5 block">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-4">
                <button
                  onClick={scrollToContact}
                  className="w-full py-3.5 bg-[var(--theme-primary)] hover:bg-[var(--theme-primary-hover)] text-white font-semibold rounded-xl text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <span>Request Quote Below</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Continuous Services Slider */}
      <FloatingActions />

      {/* 5. Contact & Request Quote Form Directly Below Product Details */}
      <PartnerWithUs defaultProduct={product.slug} />
    </div>
  );
};

export default ProductDetailPage;
