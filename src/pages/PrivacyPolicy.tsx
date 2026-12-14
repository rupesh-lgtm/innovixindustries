import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Mail, MapPin } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export const PrivacyPolicyPage: React.FC = () => {
  const { site, contact, legalSections } = useCMS();
  const legal = site?.pages?.legal;
  const page = legal?.privacy;
  const sections = legalSections?.privacy?.length ? legalSections.privacy : [];

  return (
    <div className="w-full bg-white dark:bg-[#07131e] text-slate-800 dark:text-slate-100 select-none transition-colors duration-300">
      {/* 1. Hero Banner */}
      <section className="relative w-full h-[260px] sm:h-[320px] md:h-[360px] overflow-hidden flex items-center bg-[#072d4b] dark:bg-[#04121d]">
        <img
          src={legal?.heroImage || '/industry-solutions-hero.jpg'}
          alt="Privacy Policy - Innovix Industries"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.35] contrast-[1.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031526]/95 via-[#07243e]/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-sm border border-rose-400/25">
              <Shield className="w-3.5 h-3.5 text-rose-300" />
              {page?.heroBadge || 'Data Protection & Privacy Standards'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">
              {page?.heroTitle || 'Privacy Policy'}
            </h1>
            <p className="text-gray-200 dark:text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl">
              {page?.heroSubtitle ||
                'How INNOVIX INDUSTRIES PRIVATE LIMITED collects, uses, safeguards, and respects your business and personal information across our website and trade operations.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Content Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">

        {/* Effective Date & Overview Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
        >
          <div>
            <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
              {page?.summaryHeading || 'Commitment to Client Confidentiality'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 mt-0.5">
              {page?.summaryBody ||
                'We uphold strict data security standards in compliance with the Digital Personal Data Protection Act (DPDP) and international commercial trade norms.'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap self-start sm:self-auto shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Last Updated: {page?.lastUpdated || 'January 2026'}
          </div>
        </motion.div>

        {/* Policy Sections Stack (CMS Rich Text) */}
        <div className="space-y-8 sm:space-y-10 overflow-hidden">
          {sections.map((section, idx) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 hover:border-[#b65862]/40 transition-all shadow-sm hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-[#b65862] dark:text-rose-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-sm border border-rose-200/40 dark:border-rose-900/40">
                  {section.number}
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
                    {section.title}
                  </h3>
                  <div
                    className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-2 [&_p]:leading-relaxed [&_strong]:text-gray-900 dark:[&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1"
                    dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Privacy Officer Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 p-8 rounded-3xl bg-gradient-to-br from-[#072d4b] to-[#041d31] dark:from-slate-900 dark:to-[#072d4b] text-white shadow-2xl relative overflow-hidden border border-white/10 dark:border-slate-800 shadow-3d-card"
        >
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
                {page?.contactHeading || 'Data Privacy & Grievance Contact'}
              </h3>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                {page?.contactBody ||
                  'If you have questions regarding this Privacy Policy or wish to exercise your data rights, please contact our administrative desk:'}
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs sm:text-sm text-gray-200">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-rose-400" />
                  <span>{contact.supportEmail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-rose-400" />
                  <span>{contact.officeAddress}</span>
                </div>
              </div>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <a
                href={`mailto:${contact.supportEmail}`}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-[#b65862] to-[#c76570] hover:from-[#a24851] hover:to-[#b65862] text-white text-xs sm:text-sm font-semibold shadow-lg hover:shadow-xl transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0"
              >
                Email Privacy Team
              </a>
            </div>
          </div>
        </motion.div>

      </section>
    </div>
  );
};

export default PrivacyPolicyPage;
