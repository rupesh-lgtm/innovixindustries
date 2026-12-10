import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Mail, Phone, MapPin } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

interface FooterProps {
  onNavigate?: (section: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { contact, navigation } = useCMS();

  const ctaHeading = navigation?.ctaHeading || 'Turning Scrap into Sustainable Solutions';
  const ctaButtonLabel = navigation?.ctaButtonLabel || 'Enquiry';
  const quickLinksHeading = navigation?.quickLinksHeading || 'Quick Links';
  const productsHeading = navigation?.productsHeading || 'Products';
  const contactHeading = navigation?.contactHeading || 'Get in Touch';
  const termsLabel = navigation?.termsLabel || 'Terms and Conditions';
  const privacyLabel = navigation?.privacyLabel || 'Privacy Policy';
  const copyright =
    navigation?.copyright || `© ${new Date().getFullYear()} ${contact.companyLegalName}. All rights reserved.`;

  const fallbackQuickLinks = [
    { id: 1, label: 'About Us', target: 'about' },
    { id: 2, label: 'Our Team', target: 'team' },
    { id: 3, label: 'Careers', target: 'careers' },
    { id: 4, label: 'Products', target: 'products' },
    { id: 5, label: 'Contact', target: 'contact' },
  ];
  const fallbackProductLinks = [
    { id: 1, label: 'Ferrous Scrap (HMS 1, CRC & Cast Iron)', target: 'ferrous-scrap' },
    { id: 2, label: 'Non-Ferrous Scrap (Copper & Aluminium)', target: 'non-ferrous-scrap' },
    { id: 3, label: 'Copper Wire & Ingots', target: 'copper-wire' },
    { id: 4, label: 'Aluminium Alloy & 6063', target: 'aluminium-alloy-ingot' },
    { id: 5, label: 'HMS 1 & Cast Iron Scrap', target: 'hms-1-heavy-metals' },
  ];
  const quickLinks = navigation?.quickLinks?.length ? navigation.quickLinks : fallbackQuickLinks;
  const productLinks = navigation?.productLinks?.length ? navigation.productLinks : fallbackProductLinks;
  const scrollToContact = () => {
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLinkClick = (e: React.MouseEvent, target: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(target);
    }
  };

  return (
    <footer className="w-full select-none">
      {/* 1. Top Black CTA Bar */}
      <div className="w-full bg-[#111927] dark:bg-[#060e17] py-4 sm:py-5 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-center">
          <h3 className="text-white text-base sm:text-lg md:text-xl font-bold tracking-tight">
            {ctaHeading}
          </h3>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#b65862] hover:bg-[#a24851] text-white text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer group btn-3d"
          >
            <span>{ctaButtonLabel}</span>
            <span className="w-5 h-5 rounded-full bg-white text-[#b65862] flex items-center justify-center font-bold text-xs group-hover:rotate-90 transition-transform">
              <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          </motion.button>
        </div>
      </div>

      {/* 2. Main Middle Footer Content Bar */}
      <div className="w-full bg-[#e8edf2] dark:bg-[#091522] text-gray-700 dark:text-gray-300 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-gray-300/80 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

            {/* Column 1: Logo & Company Description (4 Cols) */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 space-y-4"
            >
              <div className="flex items-center">
                <img
                  src={contact.logoUrl || '/logo.png'}
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/logo.png';
                  }}
                  alt="Innovix Industries"
                  className="w-32 sm:w-36 md:w-40 h-auto max-h-12 object-contain filter dark:brightness-110"
                />
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
                {contact.footerSummary}
              </p>
            </motion.div>

            {/* Column 2: Quick Links (2.5 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: -35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-2 space-y-3"
            >
              <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight pb-1 border-b-2 border-gray-400/40 dark:border-slate-700 inline-block">
                {quickLinksHeading}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                {quickLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`/${link.target}`}
                      onClick={(e) => handleLinkClick(e, link.target)}
                      className="hover:text-[#b65862] dark:hover:text-rose-400 transition-colors flex items-center gap-1 group cursor-pointer"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 3: Products (2.5 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3 space-y-3"
            >
              <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight pb-1 border-b-2 border-gray-400/40 dark:border-slate-700 inline-block">
                {productsHeading}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                {productLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`/products/${link.target}`}
                      onClick={(e) => handleLinkClick(e, link.target)}
                      className="hover:text-[#b65862] dark:hover:text-rose-400 transition-colors flex items-center gap-1 group cursor-pointer"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 4: Get in Touch (3 Cols) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3 space-y-3"
            >
              <h4 className="text-sm font-bold text-gray-900 dark:text-white tracking-tight pb-1 border-b-2 border-gray-400/40 dark:border-slate-700 inline-block">
                {contactHeading}
              </h4>
              <div className="space-y-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300 pt-1">
                <a
                  href={`mailto:${contact.publicEmail}`}
                  className="flex items-center gap-2.5 hover:text-[#b65862] dark:hover:text-rose-400 transition-colors group"
                >
                  <Mail className="w-4 h-4 text-gray-700 dark:text-gray-400 group-hover:text-[#b65862] dark:group-hover:text-rose-400 shrink-0" />
                  <span>{contact.publicEmail}</span>
                </a>

                <a
                  href={`tel:${contact.directPhone}`}
                  className="flex items-center gap-2.5 hover:text-[#b65862] dark:hover:text-rose-400 transition-colors group"
                >
                  <Phone className="w-4 h-4 text-gray-700 dark:text-gray-400 group-hover:text-[#b65862] dark:group-hover:text-rose-400 shrink-0" />
                  <span>{contact.directPhone}</span>
                </a>

                <div className="flex items-start gap-2.5 text-gray-600 dark:text-gray-400 pt-1">
                  <MapPin className="w-4 h-4 text-gray-700 dark:text-gray-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    Corporate Office : {contact.officeAddress}
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* 3. Bottom Copyright Bar */}
      <div className="w-full bg-[#dfe5eb] dark:bg-[#050c14] py-4 px-4 sm:px-6 lg:px-8 text-xs text-gray-600 dark:text-gray-400 overflow-hidden transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left"
        >
          <p>{copyright}</p>

          <div className="flex items-center space-x-6 text-xs text-gray-600 dark:text-gray-400">
            <a
              href="/terms"
              onClick={(e) => handleLinkClick(e, 'terms')}
              className="hover:text-[#b65862] dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              {termsLabel}
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className="hover:text-[#b65862] dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              {privacyLabel}
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
