import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import {
  ferrousGrades,
  nonFerrousCopperGrades,
  nonFerrousAluminiumGrades,
} from '../data/productsData';

interface NavbarProps {
  onNavigate?: (section: string) => void;
  onOpenOffice?: () => void;
  isTransparent?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, isTransparent = false }) => {
  const [productsOpen, setProductsOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState<'ferrous' | 'non-ferrous' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubCategory, setMobileSubCategory] = useState<'ferrous' | 'non-ferrous' | null>(null);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    if (!isTransparent) return;
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isTransparent]);

  const handleNavClick = (section: string) => {
    if (onNavigate) {
      onNavigate(section);
    }
    setMobileMenuOpen(false);
    setProductsOpen(false);
    setHoveredCategory(null);
    setMobileSubCategory(null);
  };

  const isHeaderTransparent = isTransparent && !scrolled;

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        isHeaderTransparent
          ? 'bg-white/95 dark:bg-[#07131e]/95 backdrop-blur-md border-b border-gray-200/70 dark:border-slate-800/80 text-gray-800 dark:text-gray-100 shadow-sm'
          : 'bg-white dark:bg-[#07131e] border-b border-gray-100 dark:border-slate-800 shadow-sm text-gray-800 dark:text-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo with responsive sizing */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.history.pushState({}, '', '/');
              handleNavClick('home');
            }}
            className="flex items-center cursor-pointer select-none py-1 shrink-0"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center"
            >
              <img
                src="/logo.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/logo_original.png';
                }}
                alt="Innovix Industries Logo"
                className="w-32 sm:w-36 md:w-40 lg:w-44 h-auto max-h-12 sm:max-h-14 object-contain filter dark:brightness-110"
              />
            </motion.div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-7 text-[14px] lg:text-[15px] font-semibold text-gray-800 dark:text-gray-200 transition-colors">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('about')}
              className="hover:text-[var(--theme-primary)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[var(--theme-primary)] after:transition-all cursor-pointer whitespace-nowrap"
            >
              About Us
            </motion.button>

            {/* Products Dropdown with Cascading Submenu on Hover */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => {
                setProductsOpen(false);
                setHoveredCategory(null);
              }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick('products')}
                className="flex items-center gap-1 hover:text-[var(--theme-primary)] py-1 transition-colors group cursor-pointer whitespace-nowrap"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 dark:text-gray-400 group-hover:text-[var(--theme-primary)] transition-transform duration-200 ${
                    productsOpen ? 'rotate-180' : ''
                  }`}
                />
              </motion.button>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 pt-2 z-[110]"
                  >
                    <div className="relative flex items-start">
                      {/* Level 1: Only Two Options (Ferrous & Non-Ferrous Scrap) */}
                      <div className="w-60 bg-white dark:bg-[#0a1b2b] rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 py-2.5 text-sm">
                        {/* Option 1: Ferrous Scrap */}
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredCategory('ferrous')}
                          onClick={() => handleNavClick('ferrous-scrap')}
                          className={`w-full flex items-center justify-between px-4 py-3 text-left font-semibold transition-all cursor-pointer ${
                            hoveredCategory === 'ferrous'
                              ? 'bg-sky-50/90 dark:bg-slate-800/90 text-[var(--theme-primary)] pl-5'
                              : 'text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-bold">Ferrous Scrap</span>
                            <span className="block text-[11px] font-medium text-gray-400 dark:text-gray-400">
                              HMS 1, CRC & Cast Iron
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />
                        </button>

                        {/* Option 2: Non-Ferrous Scrap */}
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredCategory('non-ferrous')}
                          onClick={() => handleNavClick('non-ferrous-scrap')}
                          className={`w-full flex items-center justify-between px-4 py-3 text-left font-semibold transition-all cursor-pointer ${
                            hoveredCategory === 'non-ferrous'
                              ? 'bg-sky-50/90 dark:bg-slate-800/90 text-[var(--theme-primary)] pl-5'
                              : 'text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800/70'
                          }`}
                        >
                          <div>
                            <span className="block text-sm font-bold">Non-Ferrous Scrap</span>
                            <span className="block text-[11px] font-medium text-gray-400 dark:text-gray-400">
                              Copper Scrap & Aluminium
                            </span>
                          </div>
                          <ChevronRight className="w-4 h-4 shrink-0 opacity-70" />
                        </button>
                      </div>

                      {/* Level 2 Flyout on Ferrous Scrap Hover */}
                      <AnimatePresence>
                        {hoveredCategory === 'ferrous' && (
                          <motion.div
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -6 }}
                            transition={{ duration: 0.16 }}
                            className="pl-2"
                          >
                            <div className="w-64 bg-white dark:bg-[#0a1b2b] rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 p-4">
                              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--theme-primary)] pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                                Ferrous Scrap Grades
                              </div>
                              <div className="space-y-1">
                                {ferrousGrades.map((grade) => (
                                  <button
                                    key={grade.slug}
                                    type="button"
                                    onClick={() => handleNavClick(grade.slug)}
                                    className="w-full text-left px-2.5 py-2 rounded-lg text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors cursor-pointer block"
                                  >
                                    {grade.name}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* Level 2 Flyout on Non-Ferrous Scrap Hover */}
                        {hoveredCategory === 'non-ferrous' && (
                          <motion.div
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -6 }}
                            transition={{ duration: 0.16 }}
                            className="pl-2"
                          >
                            <div className="w-[430px] bg-white dark:bg-[#0a1b2b] rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700 p-5 grid grid-cols-2 gap-5">
                              {/* Copper Scrap Sub-Column */}
                              <div>
                                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--theme-primary)] pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                                  Copper Scrap
                                </div>
                                <div className="space-y-1">
                                  {nonFerrousCopperGrades.map((grade) => (
                                    <button
                                      key={grade.slug}
                                      type="button"
                                      onClick={() => handleNavClick(grade.slug)}
                                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors cursor-pointer block"
                                    >
                                      {grade.name}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Aluminium Sub-Column */}
                              <div>
                                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--theme-primary)] pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                                  Aluminium
                                </div>
                                <div className="space-y-1">
                                  {nonFerrousAluminiumGrades.map((grade) => (
                                    <button
                                      key={grade.slug}
                                      type="button"
                                      onClick={() => handleNavClick(grade.slug)}
                                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-[13px] font-medium text-gray-700 dark:text-gray-300 hover:bg-sky-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors cursor-pointer block"
                                    >
                                      {grade.name}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('sustainability')}
              className="hover:text-[var(--theme-primary)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[var(--theme-primary)] after:transition-all cursor-pointer whitespace-nowrap"
            >
              Sustainability
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('testimonials')}
              className="hover:text-[var(--theme-primary)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[var(--theme-primary)] after:transition-all cursor-pointer whitespace-nowrap"
            >
              Testimonials
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('team')}
              className="hover:text-[var(--theme-primary)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[var(--theme-primary)] after:transition-all cursor-pointer whitespace-nowrap"
            >
              Our Team
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('careers')}
              className="hover:text-[var(--theme-primary)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[var(--theme-primary)] after:transition-all cursor-pointer whitespace-nowrap"
            >
              Careers
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleNavClick('contact')}
              className="hover:text-[var(--theme-primary)] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2px] after:bg-[var(--theme-primary)] after:transition-all cursor-pointer whitespace-nowrap"
            >
              Contact Us
            </motion.button>
          </nav>

          {/* Right Action: Mobile Hamburger (Theme Studio, Dark Theme, Home commented out as requested) */}
          <div className="flex items-center space-x-2 sm:space-x-2.5 md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[var(--theme-primary)]" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-white dark:bg-[#07131e] border-b border-gray-200 dark:border-slate-800 px-5 pt-3 pb-6 space-y-1.5 shadow-2xl overflow-y-auto max-h-[82vh]"
          >
            <button
              onClick={() => handleNavClick('about')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors"
            >
              About Us
            </button>

            {/* Mobile Products Nested Accordion */}
            <div className="w-full">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setProductsOpen(!productsOpen);
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                    productsOpen ? 'rotate-180 text-[var(--theme-primary)]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                    className="overflow-hidden pl-3 pr-2 py-2 space-y-1.5 bg-slate-50/80 dark:bg-slate-900/60 rounded-xl mt-1 border border-slate-200/70 dark:border-slate-800"
                  >
                    {/* Ferrous Scrap Accordion */}
                    <div>
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleNavClick('ferrous-scrap')}
                          className="flex-1 text-left px-3 py-2 rounded-lg text-sm font-bold text-[#072d4b] dark:text-white hover:text-[var(--theme-primary)] cursor-pointer"
                        >
                          Ferrous Scrap
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileSubCategory(mobileSubCategory === 'ferrous' ? null : 'ferrous')
                          }
                          aria-label="Expand Ferrous options"
                          className="p-2 text-gray-500 hover:text-[var(--theme-primary)] cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileSubCategory === 'ferrous' ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {mobileSubCategory === 'ferrous' && (
                        <div className="pl-3 pb-2 space-y-1 border-l-2 border-[var(--theme-primary)]/40 ml-3 mt-1">
                          {ferrousGrades.map((grade) => (
                            <button
                              key={grade.slug}
                              type="button"
                              onClick={() => handleNavClick(grade.slug)}
                              className="w-full text-left px-2 py-1.5 rounded-md text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-[var(--theme-primary)] block cursor-pointer"
                            >
                              {grade.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Non-Ferrous Scrap Accordion */}
                    <div>
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleNavClick('non-ferrous-scrap')}
                          className="flex-1 text-left px-3 py-2 rounded-lg text-sm font-bold text-[#072d4b] dark:text-white hover:text-[var(--theme-primary)] cursor-pointer"
                        >
                          Non-Ferrous Scrap
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileSubCategory(
                              mobileSubCategory === 'non-ferrous' ? null : 'non-ferrous'
                            )
                          }
                          aria-label="Expand Non-Ferrous options"
                          className="p-2 text-gray-500 hover:text-[var(--theme-primary)] cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileSubCategory === 'non-ferrous' ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {mobileSubCategory === 'non-ferrous' && (
                        <div className="pl-3 pb-2 space-y-2 border-l-2 border-[var(--theme-primary)]/40 ml-3 mt-1">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--theme-primary)] px-2 block mb-1">
                              Copper Scrap
                            </span>
                            {nonFerrousCopperGrades.map((grade) => (
                              <button
                                key={grade.slug}
                                type="button"
                                onClick={() => handleNavClick(grade.slug)}
                                className="w-full text-left px-2 py-1.5 rounded-md text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-[var(--theme-primary)] block cursor-pointer"
                              >
                                {grade.name}
                              </button>
                            ))}
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--theme-primary)] px-2 block mb-1">
                              Aluminium
                            </span>
                            {nonFerrousAluminiumGrades.map((grade) => (
                              <button
                                key={grade.slug}
                                type="button"
                                onClick={() => handleNavClick(grade.slug)}
                                className="w-full text-left px-2 py-1.5 rounded-md text-xs font-medium text-gray-700 dark:text-gray-300 hover:text-[var(--theme-primary)] block cursor-pointer"
                              >
                                {grade.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={() => handleNavClick('sustainability')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors"
            >
              Sustainability
            </button>
            <button
              onClick={() => handleNavClick('testimonials')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors"
            >
              Testimonials
            </button>
            <button
              onClick={() => handleNavClick('team')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors"
            >
              Our Team
            </button>
            <button
              onClick={() => handleNavClick('careers')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors"
            >
              Careers
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-semibold text-gray-700 dark:text-gray-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-[var(--theme-primary)] transition-colors"
            >
              Contact Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
