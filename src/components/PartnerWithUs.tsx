<<<<<<< HEAD
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  Send,
  Building2,
  FileCheck2,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCMS } from '../context/CMSContext';

export interface PartnerWithUsProps {
  defaultProduct?: string;
}

export interface InquiryPrefillPayload {
  productSlug: string;
  productName?: string;
  isriCode?: string;
}

export const triggerProductInquiryPrefill = (payload: InquiryPrefillPayload) => {
  window.dispatchEvent(
    new CustomEvent<InquiryPrefillPayload>('innovix-prefill-inquiry', {
      detail: payload,
    })
  );
  setTimeout(() => {
    const el = document.getElementById('partner');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, 60);
};

const INQUIRY_TYPES = [
  'Buy Material (Procurement)',
  'Long-Term Supply Contract',
  'Corporate Partnership',
];

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\d{2,10}$/;

type PartnerFieldErrors = Partial<
  Record<'inquiryType' | 'name' | 'companyName' | 'gstin' | 'country' | 'email' | 'phone', string>
>;

const buildAutoMessage = (name?: string, isri?: string) => {
  if (!name) return '';
  return `We are interested in ${name}${isri ? ` (${isri})` : ''}. Please share current pricing per MT, available stock quantity, assay report details, and dispatch timeline.`;
};

export const PartnerWithUs: React.FC<PartnerWithUsProps> = ({ defaultProduct = '' }) => {
  const {
    contact,
    products,
    ferrousGrades,
    nonFerrousCopperGrades,
    nonFerrousAluminiumGrades,
    site,
    inquiryTypes: cmsInquiryTypes,
  } = useCMS();

  const inquiryTypeOptions = cmsInquiryTypes?.length ? cmsInquiryTypes : INQUIRY_TYPES;

  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<PartnerFieldErrors>({});
  const [highlightPrefill, setHighlightPrefill] = useState(false);
  const isCustomMessageRef = useRef(false);

  const initialGrade = products.find((g) => g.slug === defaultProduct);

  const [formData, setFormData] = useState({
    inquiryType: 'Buy Material (Procurement)',
    name: '',
    designation: '',
    companyName: '',
    gstin: '',
    country: 'India',
    cityPort: '',
    phone: '',
    email: '',
    product: defaultProduct,
    quantity: '',
    message: initialGrade ? buildAutoMessage(initialGrade.name, initialGrade.isriCode) : '',
  });

  useEffect(() => {
    if (defaultProduct) {
      const matched = products.find((g) => g.slug === defaultProduct);
      setFormData((prev) => ({
        ...prev,
        product: defaultProduct,
        message:
          !isCustomMessageRef.current && matched
            ? buildAutoMessage(matched.name, matched.isriCode)
            : prev.message,
      }));
    }
  }, [defaultProduct, products]);

  // Listen for Enquire Now clicks from product catalog cards & sliders
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<InquiryPrefillPayload>;
      const { productSlug, productName, isriCode } = customEvent.detail || {};
      if (!productSlug) return;

      const matched = products.find((g) => g.slug === productSlug);
      const resolvedName = productName || matched?.name || productSlug;
      const resolvedIsri = isriCode || matched?.isriCode;

      setFormData((prev) => ({
        ...prev,
        inquiryType: 'Buy Material (Procurement)',
        product: productSlug,
        quantity: prev.quantity || '25 MT / 1 Container',
        message: isCustomMessageRef.current
          ? prev.message
          : buildAutoMessage(resolvedName, resolvedIsri),
      }));

      setHighlightPrefill(true);
      setTimeout(() => setHighlightPrefill(false), 1800);
    };

    window.addEventListener('innovix-prefill-inquiry', handlePrefill);
    return () => window.removeEventListener('innovix-prefill-inquiry', handlePrefill);
  }, [products]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormError(null);

    if (name === 'message') {
      isCustomMessageRef.current = value.trim().length > 0;
    }

    if (name === 'gstin') {
      setFormData((prev) => ({ ...prev, gstin: value.toUpperCase().replace(/\s+/g, '') }));
      setFieldErrors((prev) => ({ ...prev, gstin: undefined }));
      return;
    }

    if (name === 'name' || name === 'companyName' || name === 'country') {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
      return;
    }

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      setFieldErrors((prev) => ({
        ...prev,
        phone:
          digitsOnly.length === 0 || PHONE_REGEX.test(digitsOnly)
            ? undefined
            : 'Phone / WhatsApp Number must be 2 to 10 digits only.',
      }));
      return;
    }

    if (name === 'email') {
      setFormData((prev) => ({ ...prev, email: value }));
      const trimmedEmail = value.trim();
      setFieldErrors((prev) => ({
        ...prev,
        email:
          trimmedEmail.length === 0 ||
          (!trimmedEmail.includes('..') &&
            trimmedEmail.length <= 254 &&
            EMAIL_REGEX.test(trimmedEmail))
            ? undefined
            : prev.email,
      }));
      return;
    }

    if (name === 'product') {
      const matched = products.find((g) => g.slug === value);
      setFormData((prev) => ({
        ...prev,
        product: value,
        message:
          !isCustomMessageRef.current && matched
            ? buildAutoMessage(matched.name, matched.isriCode)
            : prev.message,
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isIndia = formData.country.trim().toLowerCase() === 'india';
  const cleanGstin = formData.gstin.trim().toUpperCase();
  const isValidGstinFormat = GSTIN_REGEX.test(cleanGstin);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedMessage(null);

    const errors: PartnerFieldErrors = {};
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.trim();

    if (!formData.inquiryType) {
      errors.inquiryType = 'Please select a Nature of Inquiry.';
    }

    if (formData.name.trim().length < 2) {
      errors.name = 'Full Name is required (at least 2 characters).';
    }

    if (formData.companyName.trim().length < 2) {
      errors.companyName = 'Registered Company Name is required (at least 2 characters).';
    }

    if (isIndia && (!cleanGstin || !isValidGstinFormat)) {
      errors.gstin = 'Please enter a valid 15-character Indian GSTIN (e.g. 09AABCI1234F1Z5).';
    } else if (!isIndia && cleanGstin.length < 4) {
      errors.gstin = 'Company Tax / VAT Registration Number is required (at least 4 characters).';
    }

    if (formData.country.trim().length < 2) {
      errors.country = 'Country is required.';
    }

    if (cleanEmail && (cleanEmail.length > 254 || cleanEmail.includes('..') || !EMAIL_REGEX.test(cleanEmail))) {
      errors.email = 'Please enter a valid Business Email address.';
    }

    if (!PHONE_REGEX.test(cleanPhone)) {
      errors.phone = 'Phone / WhatsApp Number must be 2 to 10 digits only.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('Please fill all required fields highlighted below.');
      return;
    }

    setFieldErrors({});

    const selectedGradeLabel =
      products.find((g) => g.slug === formData.product)?.name ||
      formData.product ||
      'General Catalog';

    setSubmitting(true);
    try {
      const apiBase = import.meta.env.VITE_CMS_API_BASE || '';
      const response = await fetch(`${apiBase}/api/inquiries/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          email: cleanEmail,
          phone: cleanPhone,
          gstin: cleanGstin,
          productName: selectedGradeLabel,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (response.ok && payload?.ok) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
        });
        setSubmittedMessage('Your inquiry has been sent successfully!');
        setTimeout(() => setSubmittedMessage(null), 6500);
        setSubmitting(false);
        return;
      }

      if (response.status >= 400 && response.status < 500 && payload?.error) {
        setFormError(payload.error);
        setSubmitting(false);
        return;
      }
    } catch {
      // Backend unreachable (static build mode) -> graceful mailto fallback below
    }

    // Fallback mailto when backend API is unavailable
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
    });
    const subject = encodeURIComponent(
      `[${formData.inquiryType}] ${formData.companyName} (${cleanGstin}) — ${selectedGradeLabel}`
    );
    const emailBody = [
      `NEW VERIFIED COMMERCIAL INQUIRY`,
      `======================================`,
      `Inquiry Type       : ${formData.inquiryType}`,
      `Company Name       : ${formData.companyName}`,
      `GSTIN / Tax ID     : ${cleanGstin}`,
      `Full Name          : ${formData.name}`,
      `Designation / Role : ${formData.designation || 'Not specified'}`,
      `Country            : ${formData.country}`,
      `City / Port        : ${formData.cityPort || 'Not specified'}`,
      `Phone / WhatsApp   : ${formData.phone}`,
      `Business Email     : ${formData.email}`,
      `Product / Grade    : ${selectedGradeLabel}`,
      `Estimated Quantity : ${formData.quantity || 'Not specified'}`,
      ``,
      `Message & Technical Specifications:`,
      `${formData.message || 'No additional message'}`,
    ].join('\n');

    const mailtoUrl = `mailto:${contact.publicEmail}?subject=${subject}&body=${encodeURIComponent(
      emailBody
    )}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmittedMessage('Your verified commercial inquiry has been prepared for our trade desk.');
    setTimeout(() => setSubmittedMessage(null), 5500);
    setSubmitting(false);
  };

  return (
    <section
      id="partner"
      className="w-full scroll-mt-20 bg-[#f8fafc] dark:bg-[#050e17] py-16 sm:py-20 md:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 sm:mb-10"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#b65862] dark:text-rose-400 tracking-tight">
            {site?.partnerSection?.heading || 'Partner With Us'}
          </h2>
          <div className="w-14 h-1 bg-emerald-600 dark:bg-emerald-500 mt-2 rounded-full" />
        </motion.div>

        {/* 2-Column Layout: Left Contact Credentials, Right Verified B2B Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch perspective-1000">
          {/* Left: Contact Credentials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="bg-white dark:bg-[#091724] rounded-3xl p-6 sm:p-8 md:p-9 shadow-xl dark:shadow-2xl border border-gray-100 dark:border-slate-800 h-full flex flex-col justify-between card-3d">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#b65862] dark:text-rose-400">
                  {site?.partnerSection?.directKicker || 'Direct Connectivity'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#072d4b] dark:text-white mt-1 mb-3">
                  {site?.partnerSection?.directHeading || 'Inquiries & Global Trade Desk'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {site?.partnerSection?.directBody ||
                    'Collaborate with Innovix Industries for certified secondary metal procurement, reliable international shipment logistics, and long-term recycling partnerships.'}
                </p>

                <div className="space-y-4 pt-1">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-[#b65862] dark:text-rose-400 border border-rose-200 dark:border-rose-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Corporate Office
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 leading-snug mt-0.5">
                        {contact.officeAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-[#072d4b] dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Email Inquiries
                      </h4>
                      <a
                        href={`mailto:${contact.publicEmail}`}
                        className="text-xs sm:text-sm font-semibold text-[#072d4b] dark:text-blue-300 hover:underline block mt-0.5"
                      >
                        {contact.publicEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Direct Desk
                      </h4>
                      <a
                        href={`tel:${contact.directPhone}`}
                        className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#b65862] dark:hover:text-rose-400 block mt-0.5"
                      >
                        {contact.directPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <Clock className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Trading Hours
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 mt-0.5">
                        {contact.tradingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/40 p-3 rounded-2xl border border-emerald-200/80 dark:border-emerald-800/40">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{site?.partnerSection?.verifiedBadge || 'Verified B2B Procurement · GSTIN & Assay Backed Trade'}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Verified B2B Partner Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div
              className={`bg-white dark:bg-[#091724] rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl dark:shadow-2xl border transition-all duration-500 ${
                highlightPrefill
                  ? 'border-[var(--theme-primary)] ring-4 ring-[var(--theme-primary)]/20'
                  : 'border-gray-100 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="text-xs sm:text-sm font-bold text-[#072d4b] dark:text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[var(--theme-primary)]" />
                  <span>{site?.partnerSection?.subheading || 'Verified Company Commercial Inquiry'}</span>
                </p>
                {formData.product && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[var(--theme-primary)] border border-sky-200 dark:border-sky-800/50">
                    Selected: {products.find((g) => g.slug === formData.product)?.name || formData.product}
                  </span>
                )}
              </div>

              {submittedMessage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-5 p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center gap-2.5 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{submittedMessage}</span>
                </motion.div>
              )}

              {formError && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 p-3.5 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded-xl flex items-center gap-2.5 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-medium"
                >
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{formError}</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
                {/* Inquiry Type Selector Pills */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                    Nature of Inquiry <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {inquiryTypeOptions.map((type) => {
                      const active = formData.inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, inquiryType: type }));
                            setFieldErrors((prev) => ({ ...prev, inquiryType: undefined }));
                          }}
                          className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer text-center ${
                            active
                              ? 'bg-[#072d4b] text-white border-transparent shadow-sm'
                              : 'bg-slate-50 dark:bg-slate-900/70 text-gray-600 dark:text-gray-300 border-slate-200 dark:border-slate-700 hover:border-[var(--theme-primary)]'
                          }`}
                        >
                          {type.split('(')[0].trim()}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.inquiryType && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.inquiryType}
                    </p>
                  )}
                </div>

                {/* Row 1: Full Name & Designation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.name)}
                        placeholder="Full Name"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.name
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
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="Designation / Role (e.g. Purchase Manager)"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-[var(--theme-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] text-xs sm:text-sm transition-all"
                  />
                </div>

                {/* Row 2: Company Name & GSTIN / Tax Registration No. */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.companyName)}
                        placeholder="Registered Company Name"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.companyName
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
                    {fieldErrors.companyName && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.companyName}
                      </p>
                    )}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="gstin"
                        maxLength={15}
                        value={formData.gstin}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.gstin)}
                        placeholder={
                          isIndia
                            ? 'GSTIN No. (e.g. 09AABCI1234F1Z5)'
                            : 'Company Tax / VAT Reg. No.'
                        }
                        className={`w-full px-4 py-2.5 sm:py-3 pr-9 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm uppercase tracking-wide transition-all ${
                          fieldErrors.gstin
                            ? 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500'
                            : 'border-gray-300 dark:border-slate-700 focus:border-[var(--theme-primary)] focus:ring-[var(--theme-primary)]'
                        }`}
                      />
                      {cleanGstin.length > 0 ? (
                        <FileCheck2
                          className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 ${
                            isIndia
                              ? isValidGstinFormat
                                ? 'text-emerald-500'
                                : 'text-amber-500'
                              : cleanGstin.length >= 4
                              ? 'text-emerald-500'
                              : 'text-amber-500'
                          }`}
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-red-500 font-bold"
                        >
                          *
                        </span>
                      )}
                    </div>
                    {fieldErrors.gstin && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.gstin}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Country & City / Delivery Port */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.country)}
                        placeholder="Country"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.country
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
                    {fieldErrors.country && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.country}
                      </p>
                    )}
                  </div>
                  <input
                    type="text"
                    name="cityPort"
                    value={formData.cityPort}
                    onChange={handleChange}
                    placeholder="Plant City / Delivery Port (e.g. Noida / Mundra)"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-[var(--theme-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] text-xs sm:text-sm transition-all"
                  />
                </div>

                {/* Row 4: Business Email & Phone / WhatsApp */}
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
=======
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  MapPin,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  Send,
  Building2,
  FileCheck2,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCMS } from '../context/CMSContext';

export interface PartnerWithUsProps {
  defaultProduct?: string;
}

export interface InquiryPrefillPayload {
  productSlug: string;
  productName?: string;
  isriCode?: string;
}

export const triggerProductInquiryPrefill = (payload: InquiryPrefillPayload) => {
  window.dispatchEvent(
    new CustomEvent<InquiryPrefillPayload>('innovix-prefill-inquiry', {
      detail: payload,
    })
  );
  setTimeout(() => {
    const el = document.getElementById('partner');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, 60);
};

const INQUIRY_TYPES = [
  'Buy Material (Procurement)',
  'Sell Scrap / Factory Lot',
  'Long-Term Supply Contract',
  'Corporate Partnership',
];

const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\d{2,10}$/;

type PartnerFieldErrors = Partial<
  Record<'inquiryType' | 'name' | 'companyName' | 'gstin' | 'country' | 'email' | 'phone', string>
>;

const buildAutoMessage = (name?: string, isri?: string) => {
  if (!name) return '';
  return `We are interested in ${name}${isri ? ` (${isri})` : ''}. Please share current pricing per MT, available stock quantity, assay report details, and dispatch timeline.`;
};

export const PartnerWithUs: React.FC<PartnerWithUsProps> = ({ defaultProduct = '' }) => {
  const {
    contact,
    products,
    ferrousGrades,
    nonFerrousCopperGrades,
    nonFerrousAluminiumGrades,
    site,
    inquiryTypes: cmsInquiryTypes,
  } = useCMS();

  const inquiryTypeOptions = cmsInquiryTypes?.length ? cmsInquiryTypes : INQUIRY_TYPES;

  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<PartnerFieldErrors>({});
  const [highlightPrefill, setHighlightPrefill] = useState(false);
  const isCustomMessageRef = useRef(false);

  const initialGrade = products.find((g) => g.slug === defaultProduct);

  const [formData, setFormData] = useState({
    inquiryType: 'Buy Material (Procurement)',
    name: '',
    designation: '',
    companyName: '',
    gstin: '',
    country: 'India',
    cityPort: '',
    phone: '',
    email: '',
    product: defaultProduct,
    quantity: '',
    message: initialGrade ? buildAutoMessage(initialGrade.name, initialGrade.isriCode) : '',
  });

  useEffect(() => {
    if (defaultProduct) {
      const matched = products.find((g) => g.slug === defaultProduct);
      setFormData((prev) => ({
        ...prev,
        product: defaultProduct,
        message:
          !isCustomMessageRef.current && matched
            ? buildAutoMessage(matched.name, matched.isriCode)
            : prev.message,
      }));
    }
  }, [defaultProduct, products]);

  // Listen for Enquire Now clicks from product catalog cards & sliders
  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<InquiryPrefillPayload>;
      const { productSlug, productName, isriCode } = customEvent.detail || {};
      if (!productSlug) return;

      const matched = products.find((g) => g.slug === productSlug);
      const resolvedName = productName || matched?.name || productSlug;
      const resolvedIsri = isriCode || matched?.isriCode;

      setFormData((prev) => ({
        ...prev,
        inquiryType: 'Buy Material (Procurement)',
        product: productSlug,
        quantity: prev.quantity || '25 MT / 1 Container',
        message: isCustomMessageRef.current
          ? prev.message
          : buildAutoMessage(resolvedName, resolvedIsri),
      }));

      setHighlightPrefill(true);
      setTimeout(() => setHighlightPrefill(false), 1800);
    };

    window.addEventListener('innovix-prefill-inquiry', handlePrefill);
    return () => window.removeEventListener('innovix-prefill-inquiry', handlePrefill);
  }, [products]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormError(null);

    if (name === 'message') {
      isCustomMessageRef.current = value.trim().length > 0;
    }

    if (name === 'gstin') {
      setFormData((prev) => ({ ...prev, gstin: value.toUpperCase().replace(/\s+/g, '') }));
      setFieldErrors((prev) => ({ ...prev, gstin: undefined }));
      return;
    }

    if (name === 'name' || name === 'companyName' || name === 'country') {
      setFormData((prev) => ({ ...prev, [name]: value }));
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
      return;
    }

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      setFieldErrors((prev) => ({
        ...prev,
        phone:
          digitsOnly.length === 0 || PHONE_REGEX.test(digitsOnly)
            ? undefined
            : 'Phone / WhatsApp Number must be 2 to 10 digits only.',
      }));
      return;
    }

    if (name === 'email') {
      setFormData((prev) => ({ ...prev, email: value }));
      const trimmedEmail = value.trim();
      setFieldErrors((prev) => ({
        ...prev,
        email:
          trimmedEmail.length === 0 ||
          (!trimmedEmail.includes('..') &&
            trimmedEmail.length <= 254 &&
            EMAIL_REGEX.test(trimmedEmail))
            ? undefined
            : prev.email,
      }));
      return;
    }

    if (name === 'product') {
      const matched = products.find((g) => g.slug === value);
      setFormData((prev) => ({
        ...prev,
        product: value,
        message:
          !isCustomMessageRef.current && matched
            ? buildAutoMessage(matched.name, matched.isriCode)
            : prev.message,
      }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const isIndia = formData.country.trim().toLowerCase() === 'india';
  const cleanGstin = formData.gstin.trim().toUpperCase();
  const isValidGstinFormat = GSTIN_REGEX.test(cleanGstin);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedMessage(null);

    const errors: PartnerFieldErrors = {};
    const cleanEmail = formData.email.trim();
    const cleanPhone = formData.phone.trim();

    if (!formData.inquiryType) {
      errors.inquiryType = 'Please select a Nature of Inquiry.';
    }

    if (formData.name.trim().length < 2) {
      errors.name = 'Full Name is required (at least 2 characters).';
    }

    if (formData.companyName.trim().length < 2) {
      errors.companyName = 'Registered Company Name is required (at least 2 characters).';
    }

    if (isIndia && (!cleanGstin || !isValidGstinFormat)) {
      errors.gstin = 'Please enter a valid 15-character Indian GSTIN (e.g. 09AABCI1234F1Z5).';
    } else if (!isIndia && cleanGstin.length < 4) {
      errors.gstin = 'Company Tax / VAT Registration Number is required (at least 4 characters).';
    }

    if (formData.country.trim().length < 2) {
      errors.country = 'Country is required.';
    }

    if (!cleanEmail || cleanEmail.length > 254 || cleanEmail.includes('..') || !EMAIL_REGEX.test(cleanEmail)) {
      errors.email = 'Please enter a valid Business Email address.';
    }

    if (!PHONE_REGEX.test(cleanPhone)) {
      errors.phone = 'Phone / WhatsApp Number must be 2 to 10 digits only.';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('Please fill all required fields highlighted below.');
      return;
    }

    setFieldErrors({});

    const selectedGradeLabel =
      products.find((g) => g.slug === formData.product)?.name ||
      formData.product ||
      'General Catalog';

    setSubmitting(true);
    try {
      const apiBase = import.meta.env.VITE_CMS_API_BASE || '';
      const response = await fetch(`${apiBase}/api/inquiries/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          email: cleanEmail,
          phone: cleanPhone,
          gstin: cleanGstin,
          productName: selectedGradeLabel,
        }),
      });

      const payload = await response.json().catch(() => null);
      if (response.ok && payload?.ok) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
        });
        setSubmittedMessage('Your inquiry has been sent successfully!');
        setTimeout(() => setSubmittedMessage(null), 6500);
        setSubmitting(false);
        return;
      }

      if (response.status >= 400 && response.status < 500 && payload?.error) {
        setFormError(payload.error);
        setSubmitting(false);
        return;
      }
    } catch {
      // Backend unreachable (static build mode) -> graceful mailto fallback below
    }

    // Fallback mailto when backend API is unavailable
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
    });
    const subject = encodeURIComponent(
      `[${formData.inquiryType}] ${formData.companyName} (${cleanGstin}) — ${selectedGradeLabel}`
    );
    const emailBody = [
      `NEW VERIFIED COMMERCIAL INQUIRY`,
      `======================================`,
      `Inquiry Type       : ${formData.inquiryType}`,
      `Company Name       : ${formData.companyName}`,
      `GSTIN / Tax ID     : ${cleanGstin}`,
      `Full Name          : ${formData.name}`,
      `Designation / Role : ${formData.designation || 'Not specified'}`,
      `Country            : ${formData.country}`,
      `City / Port        : ${formData.cityPort || 'Not specified'}`,
      `Phone / WhatsApp   : ${formData.phone}`,
      `Business Email     : ${formData.email}`,
      `Product / Grade    : ${selectedGradeLabel}`,
      `Estimated Quantity : ${formData.quantity || 'Not specified'}`,
      ``,
      `Message & Technical Specifications:`,
      `${formData.message || 'No additional message'}`,
    ].join('\n');

    const mailtoUrl = `mailto:${contact.publicEmail}?subject=${subject}&body=${encodeURIComponent(
      emailBody
    )}`;

    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmittedMessage('Your verified commercial inquiry has been prepared for our trade desk.');
    setTimeout(() => setSubmittedMessage(null), 5500);
    setSubmitting(false);
  };

  return (
    <section
      id="partner"
      className="w-full scroll-mt-20 bg-[#f8fafc] dark:bg-[#050e17] py-16 sm:py-20 md:py-24 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mb-8 sm:mb-10"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#b65862] dark:text-rose-400 tracking-tight">
            {site?.partnerSection?.heading || 'Partner With Us'}
          </h2>
          <div className="w-14 h-1 bg-emerald-600 dark:bg-emerald-500 mt-2 rounded-full" />
        </motion.div>

        {/* 2-Column Layout: Left Contact Credentials, Right Verified B2B Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch perspective-1000">
          {/* Left: Contact Credentials */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="bg-white dark:bg-[#091724] rounded-3xl p-6 sm:p-8 md:p-9 shadow-xl dark:shadow-2xl border border-gray-100 dark:border-slate-800 h-full flex flex-col justify-between card-3d">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#b65862] dark:text-rose-400">
                  {site?.partnerSection?.directKicker || 'Direct Connectivity'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#072d4b] dark:text-white mt-1 mb-3">
                  {site?.partnerSection?.directHeading || 'Inquiries & Global Trade Desk'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {site?.partnerSection?.directBody ||
                    'Collaborate with Innovix Industries for certified secondary metal procurement, reliable international shipment logistics, and long-term recycling partnerships.'}
                </p>

                <div className="space-y-4 pt-1">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-[#b65862] dark:text-rose-400 border border-rose-200 dark:border-rose-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <MapPin className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Corporate Office
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 leading-snug mt-0.5">
                        {contact.officeAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-[#072d4b] dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <Mail className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Email Inquiries
                      </h4>
                      <a
                        href={`mailto:${contact.publicEmail}`}
                        className="text-xs sm:text-sm font-semibold text-[#072d4b] dark:text-blue-300 hover:underline block mt-0.5"
                      >
                        {contact.publicEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <Phone className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Direct Desk
                      </h4>
                      <a
                        href={`tel:${contact.directPhone}`}
                        className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-[#b65862] dark:hover:text-rose-400 block mt-0.5"
                      >
                        {contact.directPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/40 flex items-center justify-center shrink-0 shadow-sm">
                      <Clock className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                        Trading Hours
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200 mt-0.5">
                        {contact.tradingHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/40 p-3 rounded-2xl border border-emerald-200/80 dark:border-emerald-800/40">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{site?.partnerSection?.verifiedBadge || 'Verified B2B Procurement · GSTIN & Assay Backed Trade'}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Verified B2B Partner Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div
              className={`bg-white dark:bg-[#091724] rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl dark:shadow-2xl border transition-all duration-500 ${
                highlightPrefill
                  ? 'border-[var(--theme-primary)] ring-4 ring-[var(--theme-primary)]/20'
                  : 'border-gray-100 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <p className="text-xs sm:text-sm font-bold text-[#072d4b] dark:text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[var(--theme-primary)]" />
                  <span>{site?.partnerSection?.subheading || 'Verified Company Commercial Inquiry'}</span>
                </p>
                {formData.product && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[var(--theme-primary)] border border-sky-200 dark:border-sky-800/50">
                    Selected: {products.find((g) => g.slug === formData.product)?.name || formData.product}
                  </span>
                )}
              </div>

              {submittedMessage && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-5 p-3.5 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl flex items-center gap-2.5 text-emerald-800 dark:text-emerald-200 text-xs sm:text-sm font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{submittedMessage}</span>
                </motion.div>
              )}

              {formError && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-5 p-3.5 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 rounded-xl flex items-center gap-2.5 text-amber-800 dark:text-amber-200 text-xs sm:text-sm font-medium"
                >
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>{formError}</span>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5 sm:space-y-4">
                {/* Inquiry Type Selector Pills */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                    Nature of Inquiry <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {inquiryTypeOptions.map((type) => {
                      const active = formData.inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, inquiryType: type }));
                            setFieldErrors((prev) => ({ ...prev, inquiryType: undefined }));
                          }}
                          className={`px-2.5 py-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer text-center ${
                            active
                              ? 'bg-[#072d4b] text-white border-transparent shadow-sm'
                              : 'bg-slate-50 dark:bg-slate-900/70 text-gray-600 dark:text-gray-300 border-slate-200 dark:border-slate-700 hover:border-[var(--theme-primary)]'
                          }`}
                        >
                          {type.split('(')[0].trim()}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.inquiryType && (
                    <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.inquiryType}
                    </p>
                  )}
                </div>

                {/* Row 1: Full Name & Designation */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.name)}
                        placeholder="Full Name"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.name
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
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="Designation / Role (e.g. Purchase Manager)"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-[var(--theme-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] text-xs sm:text-sm transition-all"
                  />
                </div>

                {/* Row 2: Company Name & GSTIN / Tax Registration No. */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.companyName)}
                        placeholder="Registered Company Name"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.companyName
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
                    {fieldErrors.companyName && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.companyName}
                      </p>
                    )}
                  </div>
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="gstin"
                        maxLength={15}
                        value={formData.gstin}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.gstin)}
                        placeholder={
                          isIndia
                            ? 'GSTIN No. (e.g. 09AABCI1234F1Z5)'
                            : 'Company Tax / VAT Reg. No.'
                        }
                        className={`w-full px-4 py-2.5 sm:py-3 pr-9 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm uppercase tracking-wide transition-all ${
                          fieldErrors.gstin
                            ? 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500'
                            : 'border-gray-300 dark:border-slate-700 focus:border-[var(--theme-primary)] focus:ring-[var(--theme-primary)]'
                        }`}
                      />
                      {cleanGstin.length > 0 ? (
                        <FileCheck2
                          className={`w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 ${
                            isIndia
                              ? isValidGstinFormat
                                ? 'text-emerald-500'
                                : 'text-amber-500'
                              : cleanGstin.length >= 4
                              ? 'text-emerald-500'
                              : 'text-amber-500'
                          }`}
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-red-500 font-bold"
                        >
                          *
                        </span>
                      )}
                    </div>
                    {fieldErrors.gstin && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.gstin}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Country & City / Delivery Port */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.country)}
                        placeholder="Country"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.country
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
                    {fieldErrors.country && (
                      <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                        {fieldErrors.country}
                      </p>
                    )}
                  </div>
                  <input
                    type="text"
                    name="cityPort"
                    value={formData.cityPort}
                    onChange={handleChange}
                    placeholder="Plant City / Delivery Port (e.g. Noida / Mundra)"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:border-[var(--theme-primary)] focus:outline-none focus:ring-1 focus:ring-[var(--theme-primary)] text-xs sm:text-sm transition-all"
                  />
                </div>

                {/* Row 4: Business Email & Phone / WhatsApp */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        maxLength={254}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(fieldErrors.email)}
                        placeholder="Business Email"
                        className={`w-full px-4 py-2.5 sm:py-3 pr-7 rounded-xl border bg-white dark:bg-slate-900/80 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all ${
                          fieldErrors.email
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
>>>>>>> origin/rupesh_indust
