import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, Layers, MessageSquarePlus } from "lucide-react";
import { Products } from "../components/Products";
import { FloatingActions } from "../components/FloatingActions";
import { StatsBanner } from "../components/StatsBanner";
import { PartnerWithUs, triggerProductInquiryPrefill } from "../components/PartnerWithUs";
import { useCMS } from "../context/CMSContext";

export interface ProductsPageProps {
  onNavigate?: (section: string) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onNavigate }) => {
  const {
    products: productGrades,
    ferrousGrades,
    nonFerrousCopperGrades,
    nonFerrousAluminiumGrades,
    site,
  } = useCMS();
  const productsHero = site?.pages?.products;

  const mainTabs = [
    { id: "all", name: "All Metals", count: productGrades.length },
    { id: "ferrous-scrap", name: "Ferrous Scrap", count: ferrousGrades.length },
    {
      id: "non-ferrous-scrap",
      name: "Non-Ferrous Scrap",
      count: nonFerrousCopperGrades.length + nonFerrousAluminiumGrades.length,
    },
  ];

  const nonFerrousSubTabs = [
    {
      id: "all-non-ferrous",
      name: "All Non-Ferrous",
      count: nonFerrousCopperGrades.length + nonFerrousAluminiumGrades.length,
    },
    { id: "copper", name: "Copper Scrap", count: nonFerrousCopperGrades.length },
    {
      id: "aluminium",
      name: "Aluminium",
      count: nonFerrousAluminiumGrades.length,
    },
  ];

  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSubCategory, setActiveSubCategory] = useState("all-non-ferrous");

  const filteredProducts = productGrades.filter((p) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "ferrous-scrap") {
      return p.mainCategory === "ferrous-scrap";
    }
    if (activeCategory === "non-ferrous-scrap") {
      if (activeSubCategory === "all-non-ferrous")
        return p.mainCategory === "non-ferrous-scrap";
      return p.subCategory === activeSubCategory;
    }
    return true;
  });

  return (
    <div className="w-full bg-white dark:bg-[#07131e] text-gray-900 dark:text-gray-100 select-none transition-colors duration-300">
      {/* 1. Products Page Hero Banner */}
      <section className="relative w-full h-[280px] sm:h-[340px] md:h-[400px] overflow-hidden flex items-center bg-[#072d4b] dark:bg-[#040c14]">
        <img
          src={productsHero?.heroImage || '/copper-scrap-slider.png'}
          alt="Innovix Products Catalog"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.4] dark:brightness-[0.25] contrast-[1.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031526]/95 via-[#07243e]/80 to-transparent dark:from-[#020910]/98 dark:via-[#051624]/90"></div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-sm border border-sky-400/20">
              <Sparkles className="w-3.5 h-3.5" /> {productsHero?.heroBadge || 'Ferrous & Non-Ferrous Scrap Divisions'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">
              {productsHero?.heroTitle || 'Certified Metal Products & Scrap'}
            </h1>
            <p className="text-gray-200 dark:text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {productsHero?.heroSubtitle || 'Explore our complete Ferrous Scrap (HMS 1, CRC & Cast Iron) and Non-Ferrous Scrap (Copper Scrap & Aluminium) range verified to ISRI standards.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Interactive Products Filter Tabs & Grid Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#b65862] dark:text-rose-400">
              Specification Catalog
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#072d4b] dark:text-white mt-1">
              Available Metal Grades
            </h2>
          </div>

          {/* Main Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {mainTabs.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (cat.id === "non-ferrous-scrap") {
                    setActiveSubCategory("all-non-ferrous");
                  }
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer btn-3d ${
                  activeCategory === cat.id
                    ? "bg-[#b65862] dark:bg-rose-600 text-white shadow-md"
                    : "bg-slate-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        {/* Sub-category Pills when Non-Ferrous Scrap is selected */}
        {activeCategory === "non-ferrous-scrap" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center gap-2 mb-10 pb-4 border-b border-slate-200 dark:border-slate-800"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mr-2">
              <Layers className="w-3.5 h-3.5 text-[var(--theme-primary)]" />{" "}
              Non-Ferrous Sub-Sections:
            </span>
            {nonFerrousSubTabs.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setActiveSubCategory(sub.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                  activeSubCategory === sub.id
                    ? "bg-[#072d4b] text-white border-transparent shadow-sm"
                    : "bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 border-slate-200 dark:border-slate-700 hover:border-[var(--theme-primary)]"
                }`}
              >
                {sub.name} ({sub.count})
              </button>
            ))}
          </motion.div>
        )}

        {/* Dynamic Filtered Grid with 3D Depth */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((prod) => (
              <motion.div
                key={prod.slug}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white dark:bg-[#091724] rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between group transition-all card-3d"
              >
                <div>
                  <div
                    onClick={() => onNavigate?.(prod.slug)}
                    className="h-52 overflow-hidden relative bg-slate-100 dark:bg-slate-800 cursor-pointer"
                  >
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-3.5 left-3.5 bg-[#072d4b]/85 backdrop-blur-md px-3 py-1 rounded-full text-sky-200 text-[10px] font-bold uppercase tracking-wider">
                      {prod.subCategoryLabel}
                    </div>
                    <div className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-[11px] font-semibold">
                      {prod.isriCode}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerProductInquiryPrefill({
                          productSlug: prod.slug,
                          productName: prod.name,
                          isriCode: prod.isriCode,
                        });
                      }}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--theme-primary)] hover:bg-[var(--theme-primary-hover)] text-white text-[11px] font-bold shadow-lg transition-all cursor-pointer"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5" />
                      <span>Enquire</span>
                    </button>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/40 px-2.5 py-0.5 rounded-full">
                        {prod.purity}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        {prod.mainCategoryLabel}
                      </span>
                    </div>

                    <h3
                      onClick={() => onNavigate?.(prod.slug)}
                      className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-[#b65862] dark:group-hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      {prod.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm mt-2.5 leading-relaxed">
                      {prod.shortDesc}
                    </p>

                    <ul className="mt-4 space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                      {prod.applications.slice(0, 3).map((app, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-6 pt-0 flex gap-2.5">
                  <button
                    onClick={() => onNavigate?.(prod.slug)}
                    className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#b65862] dark:hover:bg-rose-600 hover:text-white text-[#072d4b] dark:text-gray-200 font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer group/btn btn-3d"
                  >
                    <span>View Specs</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() =>
                      triggerProductInquiryPrefill({
                        productSlug: prod.slug,
                        productName: prod.name,
                        isriCode: prod.isriCode,
                      })
                    }
                    className="px-4 py-2.5 rounded-xl bg-[#072d4b] hover:bg-[var(--theme-primary)] text-white text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" />
                    <span>Enquire</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Alternating Detailed Product Showcase Component with multi-image slider */}
      <div className="border-t border-slate-200 dark:border-slate-800">
        <Products onNavigate={onNavigate} />
      </div>

      {/* 4. Stats Ribbon */}
      <StatsBanner />

      {/* 5. Continuous Services Slider */}
      <FloatingActions />

      {/* 6. Partner / Request Quote Form */}
      <PartnerWithUs />
    </div>
  );
};

export default ProductsPage;
