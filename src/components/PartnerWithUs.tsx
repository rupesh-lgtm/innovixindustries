import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export const PartnerWithUs: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    country: '',
    companyName: '',
    phone: '',
    email: '',
    product: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#b65862', '#072d4b', '#10b981', '#f59e0b'],
    });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="partner" className="w-full bg-[#f8fafc] py-16 sm:py-20 md:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading matching screenshot */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 sm:mb-10"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#b65862] tracking-tight">
            Partner With Us
          </h2>
          <div className="w-12 h-1 bg-emerald-600 mt-2 rounded-full" />
        </motion.div>

        {/* 2-Column Layout: Left Image Illustration, Right Form Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left: Illustration Image (Slides from Left) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white group"
            >
              <img
                src="/partner-handshake.jpg"
                alt="Partner With Us Strategic Collaboration"
                className="w-full h-72 sm:h-96 md:h-[430px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </motion.div>
          </motion.div>

          {/* Right: Partner Form Card (Slides from Right) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg border border-gray-100">
              
              <p className="text-xs sm:text-sm font-medium text-[#b65862] mb-6">
                Partner with Innovix Industries to create sustainable solutions.
              </p>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2.5 text-emerald-800 text-xs sm:text-sm font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  Your partnership request has been submitted successfully!
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
                {/* Row 1: First name & Last name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="text"
                    required
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First name"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-400/80 focus:border-[#b65862] focus:outline-none focus:ring-1 focus:ring-[#b65862] text-xs sm:text-sm transition-all"
                  />
                  <input
                    type="text"
                    required
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last name"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-400/80 focus:border-[#b65862] focus:outline-none focus:ring-1 focus:ring-[#b65862] text-xs sm:text-sm transition-all"
                  />
                </div>

                {/* Row 2: Country & Company name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <input
                    type="text"
                    required
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="Country"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-400/80 focus:border-[#b65862] focus:outline-none focus:ring-1 focus:ring-[#b65862] text-xs sm:text-sm transition-all"
                  />
                  <input
                    type="text"
                    required
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    placeholder="Company name"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-400/80 focus:border-[#b65862] focus:outline-none focus:ring-1 focus:ring-[#b65862] text-xs sm:text-sm transition-all"
                  />
                </div>

                {/* Row 3: Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="email"
                        maxLength={254}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.email)}
                        placeholder="Business Email"
                        className={`w-full px-4 py-2.5 sm:py-3 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.email
                            ? 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500'
                            : 'border-gray-300 dark:border-slate-700 focus:border-[var(--theme-primary)] focus:ring-[var(--theme-primary)]'
                        }`}
                      />
                    </div>
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        inputMode="numeric"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        placeholder="Phone / WhatsApp Number (2-10 digits)"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.phone
                            ? 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500'
                            : 'border-gray-300 dark:border-slate-700 focus:border-[var(--theme-primary)] focus:ring-[var(--theme-primary)]'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-red-500 font-bold"
                      >
                        *
                      </span>
                    </div>
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 5: Product Grade & Estimated Quantity */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <select
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white focus:border-[var(--theme-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] text-xs sm:text-sm transition-all"
                  >
                    <option value="">Select Product / Material Grade</option>
                    <optgroup label="Ferrous Scrap">
                      <option value="ferrous-scrap">Ferrous Scrap (General)</option>
                      {ferrousGrades.map((g) => (
                        <option key={g.slug} value={g.slug}>
                          {g.name} ({g.isriCode})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Non-Ferrous Scrap — Copper Scrap">
                      <option value="non-ferrous-scrap">Non-Ferrous Scrap (General)</option>
                      {nonFerrousCopperGrades.map((g) => (
                        <option key={g.slug} value={g.slug}>
                          {g.name} ({g.isriCode})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Non-Ferrous Scrap — Aluminium">
                      {nonFerrousAluminiumGrades.map((g) => (
                        <option key={g.slug} value={g.slug}>
                          {g.name} ({g.isriCode})
                        </option>
                      ))}
                    </optgroup>
                  </select>

                  <input
                    type="text"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Est. Quantity (e.g. 25 MT / 1x20ft Container)"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-[var(--theme-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] text-xs sm:text-sm transition-all"
                  />
                </div>

                {/* Row 6: Message */}
                <div>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Mention required chemical assay, ISRI grade notes, packaging preference, or delivery schedule..."
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-[var(--theme-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] text-xs sm:text-sm transition-all resize-y"
                  ></textarea>
                </div>

                {/* 3D Submit Request Button */}
                <motion.button
                  whileHover={{ scale: 1.015, y: -2 }}
                  whileTap={{ scale: 0.985, y: 1 }}
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-[#072d4b] dark:bg-[var(--theme-primary)] hover:bg-[var(--theme-primary)] dark:hover:bg-[var(--theme-primary-hover)] disabled:opacity-60 text-white font-semibold rounded-xl text-xs sm:text-sm shadow-xl transition-all cursor-pointer tracking-wide flex items-center justify-center gap-2 btn-3d"
                >
                  <span>{submitting ? 'Submitting Inquiry...' : 'Submit Verified Inquiry'}</span>
                  <Send className="w-4 h-4" />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PartnerWithUs;
