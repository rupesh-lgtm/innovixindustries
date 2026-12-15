<<<<<<< HEAD
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Sparkles, 
  Send, 
  TrendingUp, 
  Globe2, 
  ShieldCheck, 
  HeartHandshake,
  HelpCircle,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Award,
  Factory,
  Leaf,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import confetti from 'canvas-confetti';
import { StatsBanner } from '../components/StatsBanner';
import { FloatingActions } from '../components/FloatingActions';
import { useCMS } from '../context/CMSContext';

const PERK_ICONS: Record<string, LucideIcon> = {
  TrendingUp,
  Globe2,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  Briefcase,
  Award,
  Factory,
  Leaf,
};

const fallbackCulturePerks = [
  {
    iconName: 'TrendingUp',
    title: 'High-Growth Trajectory',
    description: 'Be part of India’s rapidly growing circular economy and secondary metal processing with fast-track merit-based advancement.',
  },
  {
    iconName: 'Globe2',
    title: 'Global Trade Exposure',
    description: 'Gain direct hands-on experience in cross-border commodity trade, maritime shipping, and international secondary scrap brokerage.',
  },
  {
    iconName: 'ShieldCheck',
    title: 'Integrity First Culture',
    description: 'Work in an environment anchored in physical inspection standards, spectroscopic assays, and ethical long-term client relationships.',
  },
  {
    iconName: 'HeartHandshake',
    title: 'Competitive Rewards',
    description: 'Attractive compensation packages, performance-linked trading incentives, and collaborative leadership guidance.',
  },
];

const fallbackFunctionalAreas = [
  'Scrap Trading & Commodity Sourcing',
  'Secondary Metallurgy & Quality Inspection',
  'Maritime Shipping & Customs Logistics',
  'Processing Yard & Plant Operations',
  'Accounts, GST & Financial Compliance',
  'Industrial Foundry & Smelter Sales',
  'Engineering & Machine Maintenance',
  'General Career Inquiry / Other',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\d{2,10}$/;

interface CareerFormData {
  name: string;
  email: string;
  phone: string;
  areaOfInterest: string;
  experience: string;
  location: string;
  linkedin: string;
  inquiryType: 'apply' | 'ask';
  message: string;
}

type CareerFieldErrors = Partial<Record<keyof CareerFormData, string>>;

const INITIAL_FORM_DATA: CareerFormData = {
  name: '',
  email: '',
  phone: '',
  areaOfInterest: '',
  experience: '',
  location: '',
  linkedin: '',
  inquiryType: 'apply',
  message: '',
};

function normalizeSpaces(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

function sanitizeCareerPayload(data: CareerFormData): CareerFormData {
  return {
    inquiryType: data.inquiryType === 'ask' ? 'ask' : 'apply',
    name: normalizeSpaces(data.name),
    email: data.email.trim(),
    phone: data.phone.trim(),
    areaOfInterest: normalizeSpaces(data.areaOfInterest),
    experience: normalizeSpaces(data.experience),
    location: normalizeSpaces(data.location),
    linkedin: data.linkedin.trim(),
    message: data.message.trim(),
  };
}

function validateCareerForm(data: CareerFormData): CareerFieldErrors {
  const errors: CareerFieldErrors = {};
  const isJobApplication = data.inquiryType === 'apply';

  const letterCount = (data.name.match(/[A-Za-z\u00C0-\u024F]/g) || []).length;
  if (!data.name) {
    errors.name = 'Full Name is required.';
  } else if (data.name.length < 2) {
    errors.name = 'Full Name must be at least 2 characters.';
  } else if (data.name.length > 100) {
    errors.name = 'Full Name must not exceed 100 characters.';
  } else if (letterCount < 2) {
    errors.name = 'Full Name must contain at least 2 letters.';
  }

  if (!data.email) {
    errors.email = 'Email Address is required.';
  } else if (data.email.length > 254) {
    errors.email = 'Email Address must not exceed 254 characters.';
  } else if (data.email.includes('..') || !EMAIL_REGEX.test(data.email)) {
    errors.email = 'Please enter a valid Email Address.';
  }

  if (!data.phone) {
    errors.phone = 'Phone Number is required.';
  } else if (!PHONE_REGEX.test(data.phone)) {
    errors.phone = 'Phone Number must be 2 to 10 digits only.';
  }

  if (isJobApplication) {
    if (!data.areaOfInterest) {
      errors.areaOfInterest = 'Area of Expertise is required for a Job Application.';
    } else if (data.areaOfInterest.length < 2) {
      errors.areaOfInterest = 'Area of Expertise must be at least 2 characters.';
    }
  }
  if (data.areaOfInterest.length > 180) {
    errors.areaOfInterest = 'Area of Expertise must not exceed 180 characters.';
  }

  if (isJobApplication) {
    if (!data.experience) {
      errors.experience = 'Experience Level is required for a Job Application.';
    } else if (data.experience.length < 2) {
      errors.experience = 'Experience Level must be at least 2 characters.';
    }
  }
  if (data.experience.length > 120) {
    errors.experience = 'Experience Level must not exceed 120 characters.';
  }

  if (isJobApplication) {
    if (!data.location) {
      errors.location = 'Current Location is required for a Job Application.';
    } else if (data.location.length < 2) {
      errors.location = 'Current Location must be at least 2 characters.';
    }
  }
  if (data.location.length > 140) {
    errors.location = 'Current Location must not exceed 140 characters.';
  }

  if (data.linkedin) {
    if (data.linkedin.length > 300) {
      errors.linkedin = 'LinkedIn / Portfolio URL must not exceed 300 characters.';
    } else if (/\s/.test(data.linkedin)) {
      errors.linkedin = 'URL must not contain spaces.';
    } else {
      try {
        const parsed = new URL(data.linkedin);
        if (
          (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
          !parsed.hostname.includes('.')
        ) {
          errors.linkedin = 'Please enter a valid URL starting with http:// or https://.';
        }
      } catch {
        errors.linkedin = 'Please enter a valid URL starting with http:// or https://.';
      }
    }
  }

  if (!data.message) {
    errors.message = isJobApplication
      ? 'Cover Note / Experience is required.'
      : 'Question / Inquiry is required.';
  } else if (data.message.length < 10) {
    errors.message = 'Message / Cover Note must be at least 10 characters.';
  } else if (data.message.length > 2000) {
    errors.message = 'Message / Cover Note must not exceed 2000 characters.';
  }

  return errors;
}

export const CareersPage: React.FC = () => {
  const { site, contact, careerPerks, careerAreas } = useCMS();
  const careersHero = site?.pages?.careers;
  const culturePerks = careerPerks?.length ? careerPerks : fallbackCulturePerks;
  const functionalAreas = careerAreas?.length ? careerAreas : fallbackFunctionalAreas;
  const hrEmail = careersHero?.hrEmail || contact.supportEmail;
  const cultureKicker = careersHero?.cultureKicker || 'Life At Innovix';
  const cultureHeading = careersHero?.cultureHeading || 'Why Grow With Us';
  const formKicker = careersHero?.formKicker || 'Direct Candidate Desk';
  const formHeading = careersHero?.formHeading || 'Apply For a Job or Inquire';
  const formIntro =
    careersHero?.formIntro ||
    'Whether you wish to apply for an active career opportunity or ask questions about roles at Innovix, please fill out your details below.';
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submittedMsg, setSubmittedMsg] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<CareerFieldErrors>({});
  const [lastSubmittedSignature, setLastSubmittedSignature] = useState<string | null>(null);
  const [formData, setFormData] = useState<CareerFormData>(INITIAL_FORM_DATA);

  const handleFieldChange = <K extends keyof CareerFormData>(field: K, value: CareerFormData[K]) => {
    const nextData: CareerFormData = { ...formData, [field]: value };
    setFormData(nextData);
    setFormError(null);
    if (fieldErrors[field]) {
      const updatedErrors = validateCareerForm(sanitizeCareerPayload(nextData));
      setFieldErrors((prev) => {
        const next = { ...prev };
        if (updatedErrors[field]) {
          next[field] = updatedErrors[field];
        } else {
          delete next[field];
        }
        return next;
      });
    }
  };

  const handleInquiryTypeChange = (type: 'apply' | 'ask') => {
    setFormData((prev) => ({ ...prev, inquiryType: type }));
    setFormError(null);
    if (type === 'ask') {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.areaOfInterest;
        delete next.experience;
        delete next.location;
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setFormError(null);
    const cleaned = sanitizeCareerPayload(formData);
    setFormData(cleaned);

    const errors = validateCareerForm(cleaned);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setFormError('Please fix the highlighted fields before submitting.');
      return;
    }

    const signature = JSON.stringify(cleaned);
    if (lastSubmittedSignature === signature) {
      setFormError('This submission was already sent. Please modify your details before submitting again.');
      return;
    }

    setFieldErrors({});
    const isQuestion = cleaned.inquiryType === 'ask';
    setSubmitting(true);

    try {
      const apiBase = import.meta.env.VITE_CMS_API_BASE || '';
      const response = await fetch(`${apiBase}/api/careers/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleaned),
      });
      const payload = await response.json().catch(() => null);
      if (response.ok && payload?.ok) {
        setLastSubmittedSignature(signature);
        setSubmitted(true);
        setSubmittedMsg(
          isQuestion
            ? 'Your question has been sent successfully!'
            : 'Your application has been sent successfully!'
        );
        confetti({
          particleCount: 85,
          spread: 75,
          origin: { y: 0.65 },
          colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
        });
        setSubmitting(false);
        setTimeout(() => {
          setSubmitted(false);
          setFormData(INITIAL_FORM_DATA);
          setFieldErrors({});
        }, 6000);
        return;
      }

      if (payload?.errors && typeof payload.errors === 'object') {
        setFieldErrors(payload.errors as CareerFieldErrors);
      }
      setFormError(payload?.error || 'Unable to submit your application. Please check your details and try again.');
      setSubmitting(false);
      return;
    } catch {
      // Fallback mailto when backend server is not running
    }

    setLastSubmittedSignature(signature);
    setSubmitted(true);
    setSubmittedMsg('Prepared for dispatch to HR.');
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
    });

    const subjectPrefix = isQuestion ? 'Career Inquiry & Question' : 'Job Application';
    const subject = encodeURIComponent(`${subjectPrefix}: ${cleaned.areaOfInterest || 'General'} - ${cleaned.name}`);
    
    const emailBody = [
      isQuestion ? `CANDIDATE CAREER INQUIRY / QUESTION` : `CANDIDATE JOB APPLICATION`,
      `=================================`,
      `Full Name          : ${cleaned.name}`,
      `Email Address      : ${cleaned.email}`,
      `Phone Number       : ${cleaned.phone}`,
      `Inquiry Type       : ${isQuestion ? 'Asking Question / General Career Guidance' : 'Direct Job Application'}`,
      `Area of Expertise  : ${cleaned.areaOfInterest || 'Not specified'}`,
      `Experience Level   : ${cleaned.experience || 'Not specified'}`,
      `Current Location   : ${cleaned.location || 'Not specified'}`,
      `LinkedIn/Profile   : ${cleaned.linkedin || 'Not provided'}`,
      ``,
      isQuestion ? `Question / Message:` : `Cover Note & Application Message:`,
      `${cleaned.message || 'None provided'}`,
      ``,
      `=================================`,
      `Submitted via Innovix Industries Official Careers Portal`,
      `Timestamp: ${new Date().toLocaleString()}`,
    ].join('\n');

    const mailtoUrl = `mailto:${hrEmail}?subject=${subject}&body=${encodeURIComponent(emailBody)}`;
    
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSubmitting(false);

    setTimeout(() => {
      setSubmitted(false);
      setFormData(INITIAL_FORM_DATA);
      setFieldErrors({});
    }, 6000);
  };

  return (
    <div className="w-full bg-white dark:bg-[#07131e] text-gray-900 dark:text-gray-100 select-none transition-colors duration-300">
      
      {/* 1. Hero Banner */}
      <section className="relative w-full h-[280px] sm:h-[340px] md:h-[400px] overflow-hidden flex items-center bg-[#072d4b] dark:bg-[#040c14]">
        <img
          src={careersHero?.heroImage || '/foundries-smelters.jpg'}
          alt="Careers at Innovix Industries"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.32] dark:brightness-[0.22] contrast-[1.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031526]/95 via-[#07243e]/85 to-[#0284c7]/25 dark:from-[#020910]/98 dark:via-[#051624]/90 dark:to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div 
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--theme-primary)]/20 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-md border border-[var(--theme-primary)]/30 shadow-sm"
              style={{ color: 'var(--theme-primary)' }}
            >
              <Sparkles className="w-3.5 h-3.5" /> {careersHero?.heroBadge || 'Career & Talent Portal'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">
              {careersHero?.heroTitle || 'Build Your Career with Innovix Industries'}
            </h1>
            <p className="text-gray-200 dark:text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {careersHero?.heroSubtitle || 'We welcome skilled professionals, energetic graduates, and industry specialists to explore opportunities and shape the circular metallurgy sector with us.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Stats Strip */}
      <StatsBanner />

      {/* 3. Culture & Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">
            {cultureKicker}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#072d4b] dark:text-white tracking-tight mt-1">
            {cultureHeading}
          </h2>
          <div className="w-16 h-1 bg-[var(--theme-primary)] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 perspective-1000">
          {culturePerks.map((perk, idx) => {
            const Icon = PERK_ICONS[perk.iconName] || Sparkles;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 card-3d flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border border-[var(--theme-primary)]/20 flex items-center justify-center mb-5 shadow-inner">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {perk.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. Applicant Ask & Apply Portal Section */}
      <section id="apply-section" className="w-full bg-[#f8fafc] dark:bg-[#050e17] py-16 sm:py-24 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white dark:bg-[#091724] rounded-3xl p-7 sm:p-10 md:p-12 shadow-2xl border border-slate-200/90 dark:border-slate-800 card-3d relative overflow-hidden">
            
            {/* Header */}
            <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">
                {formKicker}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#072d4b] dark:text-white mt-1">
                {formHeading}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">
                {formIntro}
              </p>

              {/* Inquiry Type Toggle Pills */}
              <div className="inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 mt-5 border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => handleInquiryTypeChange('apply')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    formData.inquiryType === 'apply'
                      ? 'bg-[var(--theme-primary)] text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Apply for a Job</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleInquiryTypeChange('ask')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    formData.inquiryType === 'ask'
                      ? 'bg-[var(--theme-primary)] text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Ask a Question</span>
                </button>
              </div>
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center gap-3 text-emerald-800 dark:text-emerald-200 text-sm font-medium"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  {submittedMsg || 'Thank you! Your details have been submitted to our HR & recruitment desk.'}
                </span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {formError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    aria-invalid={Boolean(fieldErrors.name)}
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors ${
                      fieldErrors.name
                        ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    maxLength={254}
                    aria-invalid={Boolean(fieldErrors.email)}
                    placeholder="rahul@example.com"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors ${
                      fieldErrors.email
                        ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    inputMode="numeric"
                    aria-invalid={Boolean(fieldErrors.phone)}
                    placeholder="e.g. 9876543210"
                    value={formData.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors ${
                      fieldErrors.phone
                        ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                    }`}
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Area of Expertise {formData.inquiryType === 'apply' ? '*' : '(Optional)'}
                  </label>
                  <select
                    required={formData.inquiryType === 'apply'}
                    aria-invalid={Boolean(fieldErrors.areaOfInterest)}
                    value={formData.areaOfInterest}
                    onChange={(e) => handleFieldChange('areaOfInterest', e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors cursor-pointer ${
                      fieldErrors.areaOfInterest
                        ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                    }`}
                  >
                    <option value="">Select a domain...</option>
                    {functionalAreas.map((area, idx) => (
                      <option key={idx} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.areaOfInterest && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.areaOfInterest}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Experience Level {formData.inquiryType === 'apply' ? '*' : '(Optional)'}
                  </label>
                  <select
                    required={formData.inquiryType === 'apply'}
                    aria-invalid={Boolean(fieldErrors.experience)}
                    value={formData.experience}
                    onChange={(e) => handleFieldChange('experience', e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors cursor-pointer ${
                      fieldErrors.experience
                        ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                    }`}
                  >
                    <option value="">Select experience...</option>
                    <option value="Fresher / Entry-Level">Fresher / Graduate</option>
                    <option value="1 - 3 Years">1 - 3 Years</option>
                    <option value="3 - 5 Years">3 - 5 Years</option>
                    <option value="5 - 8 Years">5 - 8 Years</option>
                    <option value="8+ Years (Senior / Leadership)">8+ Years (Senior)</option>
                  </select>
                  {fieldErrors.experience && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.experience}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Current Location {formData.inquiryType === 'apply' ? '*' : '(Optional)'}
                  </label>
                  <input
                    type="text"
                    required={formData.inquiryType === 'apply'}
                    maxLength={140}
                    aria-invalid={Boolean(fieldErrors.location)}
                    placeholder="e.g. Noida / Delhi / Gujarat"
                    value={formData.location}
                    onChange={(e) => handleFieldChange('location', e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors ${
                      fieldErrors.location
                        ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                    }`}
                  />
                  {fieldErrors.location && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.location}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    LinkedIn / Portfolio (Optional)
                  </label>
                  <input
                    type="url"
                    maxLength={300}
                    aria-invalid={Boolean(fieldErrors.linkedin)}
                    placeholder="https://linkedin.com/in/..."
                    value={formData.linkedin}
                    onChange={(e) => handleFieldChange('linkedin', e.target.value)}
                    className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors ${
                      fieldErrors.linkedin
                        ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                    }`}
                  />
                  {fieldErrors.linkedin && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {fieldErrors.linkedin}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                    {formData.inquiryType === 'ask'
                      ? 'Your Question or Inquiry *'
                      : 'Cover Note, Key Achievements & Experience *'}
                  </label>
                  <span className="text-[11px] text-gray-400 dark:text-gray-500">
                    {formData.message.trim().length} / 2000
                  </span>
                </div>
                <textarea
                  rows={4}
                  required
                  maxLength={2000}
                  aria-invalid={Boolean(fieldErrors.message)}
                  placeholder={
                    formData.inquiryType === 'ask'
                      ? 'Ask your question regarding working at Innovix, required skills, work culture, or future openings...'
                      : 'Tell us about your background, relevant industrial experience, accomplishments, or paste a link to your resume...'
                  }
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none transition-colors resize-none ${
                    fieldErrors.message
                      ? 'border-red-500 dark:border-red-500 focus:border-red-500'
                      : 'border-slate-200 dark:border-slate-700 focus:border-[var(--theme-primary)]'
                  }`}
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-[var(--theme-primary)] text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:opacity-95 disabled:opacity-60 transition-all cursor-pointer btn-3d"
                >
                  <Send className="w-5 h-5" />
                  <span>
                    {submitting
                      ? 'Submitting...'
                      : formData.inquiryType === 'ask'
                      ? 'Submit Career Question / Inquiry'
                      : 'Submit Candidate Application'}
                  </span>
                </button>
              </div>
            </form>

            {/* Direct HR Support info */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-gray-500 dark:text-gray-400">
              <span>Have immediate questions? Reach our recruitment team directly at{' '}</span>
              <a
                href={`mailto:${hrEmail}`}
                className="font-bold text-[var(--theme-primary)] hover:underline inline-flex items-center gap-1"
              >
                <Mail className="w-3.5 h-3.5 inline" /> {hrEmail}
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Direct Office Connectivity Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-md card-3d flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Talent Desk</h4>
              <a href={`mailto:${hrEmail}`} className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white hover:text-[var(--theme-primary)] transition-colors">
                {hrEmail}
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-md card-3d flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Phone Support</h4>
              <a href={`tel:${contact.directPhone}`} className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white hover:text-emerald-600 transition-colors">
                {contact.directPhone}
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-md card-3d flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Corporate HQ</h4>
              <p className="text-xs font-semibold text-gray-800 dark:text-white">
                {contact.officeAddress}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Continuous Services Slider */}
      <FloatingActions />
    </div>
  );
};
=======
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Sparkles, 
  Send, 
  TrendingUp, 
  Globe2, 
  ShieldCheck, 
  HeartHandshake,
  HelpCircle,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Award,
  Factory,
  Leaf,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import confetti from 'canvas-confetti';
import { StatsBanner } from '../components/StatsBanner';
import { FloatingActions } from '../components/FloatingActions';
import { useCMS } from '../context/CMSContext';

const PERK_ICONS: Record<string, LucideIcon> = {
  TrendingUp,
  Globe2,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  Briefcase,
  Award,
  Factory,
  Leaf,
};

const fallbackCulturePerks = [
  {
    iconName: 'TrendingUp',
    title: 'High-Growth Trajectory',
    description: 'Be part of India’s rapidly growing circular economy and secondary metal processing with fast-track merit-based advancement.',
  },
  {
    iconName: 'Globe2',
    title: 'Global Trade Exposure',
    description: 'Gain direct hands-on experience in cross-border commodity trade, maritime shipping, and international secondary scrap brokerage.',
  },
  {
    iconName: 'ShieldCheck',
    title: 'Integrity First Culture',
    description: 'Work in an environment anchored in physical inspection standards, spectroscopic assays, and ethical long-term client relationships.',
  },
  {
    iconName: 'HeartHandshake',
    title: 'Competitive Rewards',
    description: 'Attractive compensation packages, performance-linked trading incentives, and collaborative leadership guidance.',
  },
];

const fallbackFunctionalAreas = [
  'Scrap Trading & Commodity Sourcing',
  'Secondary Metallurgy & Quality Inspection',
  'Maritime Shipping & Customs Logistics',
  'Processing Yard & Plant Operations',
  'Accounts, GST & Financial Compliance',
  'Industrial Foundry & Smelter Sales',
  'Engineering & Machine Maintenance',
  'General Career Inquiry / Other',
];

export const CareersPage: React.FC = () => {
  const { site, contact, careerPerks, careerAreas } = useCMS();
  const careersHero = site?.pages?.careers;
  const culturePerks = careerPerks?.length ? careerPerks : fallbackCulturePerks;
  const functionalAreas = careerAreas?.length ? careerAreas : fallbackFunctionalAreas;
  const hrEmail = careersHero?.hrEmail || contact.supportEmail;
  const cultureKicker = careersHero?.cultureKicker || 'Life At Innovix';
  const cultureHeading = careersHero?.cultureHeading || 'Why Grow With Us';
  const formKicker = careersHero?.formKicker || 'Direct Candidate Desk';
  const formHeading = careersHero?.formHeading || 'Apply For a Job or Inquire';
  const formIntro =
    careersHero?.formIntro ||
    'Whether you wish to apply for an active career opportunity or ask questions about roles at Innovix, please fill out your details below.';
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submittedMsg, setSubmittedMsg] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    areaOfInterest: '',
    experience: '',
    location: '',
    linkedin: '',
    inquiryType: 'apply', // 'apply' | 'ask'
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const isQuestion = formData.inquiryType === 'ask';

    if (formData.name.trim().length < 2) {
      setFormError('Please enter your Full Name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormError('Please enter a valid Email Address.');
      return;
    }

    if (formData.phone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a valid Phone Number (at least 7 digits).');
      return;
    }

    if (!isQuestion && !formData.areaOfInterest.trim()) {
      setFormError('Please select an Area of Interest / Function.');
      return;
    }

    if (formData.message.trim().length < 10) {
      setFormError(
        isQuestion
          ? 'Please enter your question (at least 10 characters).'
          : 'Please enter your cover note / experience (at least 10 characters).'
      );
      return;
    }

    setSubmitting(true);

    try {
      const apiBase = import.meta.env.VITE_CMS_API_BASE || '';
      const response = await fetch(`${apiBase}/api/careers/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const payload = await response.json().catch(() => null);
      if (response.ok && payload?.ok) {
        setSubmitted(true);
        setSubmittedMsg(
          isQuestion
            ? 'Your question has been sent successfully!'
            : 'Your application has been sent successfully!'
        );
        confetti({
          particleCount: 85,
          spread: 75,
          origin: { y: 0.65 },
          colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
        });
        setSubmitting(false);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            areaOfInterest: '',
            experience: '',
            location: '',
            linkedin: '',
            inquiryType: 'apply',
            message: '',
          });
        }, 6000);
        return;
      }
    } catch {
      // Fallback mailto when backend server is not running
    }

    setSubmitted(true);
    setSubmittedMsg('Prepared for dispatch to HR.');
    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#0284c7', '#072d4b', '#10b981', '#f59e0b'],
    });

    const subjectPrefix = isQuestion ? 'Career Inquiry & Question' : 'Job Application';
    const subject = encodeURIComponent(`${subjectPrefix}: ${formData.areaOfInterest || 'General'} - ${formData.name}`);
    
    const emailBody = [
      isQuestion ? `CANDIDATE CAREER INQUIRY / QUESTION` : `CANDIDATE JOB APPLICATION`,
      `=================================`,
      `Full Name          : ${formData.name}`,
      `Email Address      : ${formData.email}`,
      `Phone Number       : ${formData.phone}`,
      `Inquiry Type       : ${isQuestion ? 'Asking Question / General Career Guidance' : 'Direct Job Application'}`,
      `Area of Expertise  : ${formData.areaOfInterest || 'Not specified'}`,
      `Experience Level   : ${formData.experience || 'Not specified'}`,
      `Current Location   : ${formData.location || 'Not specified'}`,
      `LinkedIn/Profile   : ${formData.linkedin || 'Not provided'}`,
      ``,
      isQuestion ? `Question / Message:` : `Cover Note & Application Message:`,
      `${formData.message || 'None provided'}`,
      ``,
      `=================================`,
      `Submitted via Innovix Industries Official Careers Portal`,
      `Timestamp: ${new Date().toLocaleString()}`,
    ].join('\n');

    const mailtoUrl = `mailto:${hrEmail}?subject=${subject}&body=${encodeURIComponent(emailBody)}`;
    
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSubmitting(false);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        areaOfInterest: '',
        experience: '',
        location: '',
        linkedin: '',
        inquiryType: 'apply',
        message: '',
      });
    }, 6000);
  };

  return (
    <div className="w-full bg-white dark:bg-[#07131e] text-gray-900 dark:text-gray-100 select-none transition-colors duration-300">
      
      {/* 1. Hero Banner */}
      <section className="relative w-full h-[280px] sm:h-[340px] md:h-[400px] overflow-hidden flex items-center bg-[#072d4b] dark:bg-[#040c14]">
        <img
          src={careersHero?.heroImage || '/foundries-smelters.jpg'}
          alt="Careers at Innovix Industries"
          className="absolute inset-0 w-full h-full object-cover filter brightness-[0.32] dark:brightness-[0.22] contrast-[1.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#031526]/95 via-[#07243e]/85 to-[#0284c7]/25 dark:from-[#020910]/98 dark:via-[#051624]/90 dark:to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-12 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div 
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--theme-primary)]/20 text-xs font-semibold uppercase tracking-wider mb-3 backdrop-blur-md border border-[var(--theme-primary)]/30 shadow-sm"
              style={{ color: 'var(--theme-primary)' }}
            >
              <Sparkles className="w-3.5 h-3.5" /> {careersHero?.heroBadge || 'Career & Talent Portal'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3">
              {careersHero?.heroTitle || 'Build Your Career with Innovix Industries'}
            </h1>
            <p className="text-gray-200 dark:text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl">
              {careersHero?.heroSubtitle || 'We welcome skilled professionals, energetic graduates, and industry specialists to explore opportunities and shape the circular metallurgy sector with us.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Stats Strip */}
      <StatsBanner />

      {/* 3. Culture & Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">
            {cultureKicker}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#072d4b] dark:text-white tracking-tight mt-1">
            {cultureHeading}
          </h2>
          <div className="w-16 h-1 bg-[var(--theme-primary)] mx-auto mt-3 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 perspective-1000">
          {culturePerks.map((perk, idx) => {
            const Icon = PERK_ICONS[perk.iconName] || Sparkles;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 card-3d flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border border-[var(--theme-primary)]/20 flex items-center justify-center mb-5 shadow-inner">
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {perk.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {perk.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 4. Applicant Ask & Apply Portal Section */}
      <section id="apply-section" className="w-full bg-[#f8fafc] dark:bg-[#050e17] py-16 sm:py-24 border-y border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white dark:bg-[#091724] rounded-3xl p-7 sm:p-10 md:p-12 shadow-2xl border border-slate-200/90 dark:border-slate-800 card-3d relative overflow-hidden">
            
            {/* Header */}
            <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[var(--theme-primary)]">
                {formKicker}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#072d4b] dark:text-white mt-1">
                {formHeading}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2">
                {formIntro}
              </p>

              {/* Inquiry Type Toggle Pills */}
              <div className="inline-flex p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 mt-5 border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, inquiryType: 'apply' })}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    formData.inquiryType === 'apply'
                      ? 'bg-[var(--theme-primary)] text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Apply for a Job</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, inquiryType: 'ask' })}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                    formData.inquiryType === 'ask'
                      ? 'bg-[var(--theme-primary)] text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  <span>Ask a Question</span>
                </button>
              </div>
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-center gap-3 text-emerald-800 dark:text-emerald-200 text-sm font-medium"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>
                  {submittedMsg || 'Thank you! Your details have been submitted to our HR & recruitment desk.'}
                </span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {formError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Area of Interest / Function *
                  </label>
                  <select
                    required
                    value={formData.areaOfInterest}
                    onChange={(e) => setFormData({ ...formData, areaOfInterest: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors cursor-pointer"
                  >
                    <option value="">Select a domain...</option>
                    {functionalAreas.map((area, idx) => (
                      <option key={idx} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Experience Level
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors cursor-pointer"
                  >
                    <option value="">Select experience...</option>
                    <option value="Fresher / Entry-Level">Fresher / Graduate</option>
                    <option value="1 - 3 Years">1 - 3 Years</option>
                    <option value="3 - 5 Years">3 - 5 Years</option>
                    <option value="5 - 8 Years">5 - 8 Years</option>
                    <option value="8+ Years (Senior / Leadership)">8+ Years (Senior)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Current Location
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Noida / Delhi / Gujarat"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    LinkedIn / Portfolio URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={formData.linkedin}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  {formData.inquiryType === 'ask' 
                    ? 'Your Question or Inquiry *' 
                    : 'Cover Note, Key Achievements & Experience *'}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={
                    formData.inquiryType === 'ask'
                      ? 'Ask your question regarding working at Innovix, required skills, work culture, or future openings...'
                      : 'Tell us about your background, relevant industrial experience, accomplishments, or paste a link to your resume...'
                  }
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#07131e] border border-slate-200 dark:border-slate-700 text-gray-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-[var(--theme-primary)] transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-[var(--theme-primary)] text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl hover:opacity-95 disabled:opacity-60 transition-all cursor-pointer btn-3d"
                >
                  <Send className="w-5 h-5" />
                  <span>
                    {submitting
                      ? 'Submitting...'
                      : formData.inquiryType === 'ask'
                      ? 'Submit Career Question / Inquiry'
                      : 'Submit Candidate Application'}
                  </span>
                </button>
              </div>
            </form>

            {/* Direct HR Support info */}
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-gray-500 dark:text-gray-400">
              <span>Have immediate questions? Reach our recruitment team directly at{' '}</span>
              <a
                href={`mailto:${hrEmail}`}
                className="font-bold text-[var(--theme-primary)] hover:underline inline-flex items-center gap-1"
              >
                <Mail className="w-3.5 h-3.5 inline" /> {hrEmail}
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Direct Office Connectivity Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-md card-3d flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Talent Desk</h4>
              <a href={`mailto:${hrEmail}`} className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white hover:text-[var(--theme-primary)] transition-colors">
                {hrEmail}
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-md card-3d flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Phone Support</h4>
              <a href={`tel:${contact.directPhone}`} className="text-xs sm:text-sm font-bold text-gray-800 dark:text-white hover:text-emerald-600 transition-colors">
                {contact.directPhone}
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#091724] border border-slate-200/90 dark:border-slate-800 shadow-md card-3d flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Corporate HQ</h4>
              <p className="text-xs font-semibold text-gray-800 dark:text-white">
                {contact.officeAddress}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Continuous Services Slider */}
      <FloatingActions />
    </div>
  );
};
>>>>>>> cdc867f828f1f51ff8beae45a2d539f99af3ebf2
