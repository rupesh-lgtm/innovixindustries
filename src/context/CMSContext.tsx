import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  productGrades as fallbackProductGrades,
  type ProductGradeItem,
} from '../data/productsData';

export interface CMSCategoryMeta {
  slug: string;
  name: string;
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
  sectionLabel?: string;
  sectionTitle?: string;
  sectionDescription?: string;
  imageOnRight?: boolean;
}

export interface CMSStatItem {
  value: string;
  targetNum?: number | null;
  suffix?: string;
  label: string;
}

export interface CMSSustainabilityPillar {
  iconName: string;
  title: string;
  metric: string;
  description: string;
}

export interface CMSOfferCard {
  id: number;
  title: string;
  description: string;
  image: string;
  slug?: string | null;
}

export interface CMSIndustryCard {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface CMSWhyChooseItem {
  id: number;
  title: string;
  content: string;
}

export interface CMSServiceHighlight {
  id: number;
  title: string;
  points: string[];
}

export interface CMSTestimonialItem {
  id: number;
  name: string;
  role: string;
  company: string;
  materialSupplied: string;
  rating: number;
  quote: string;
}

export interface CMSTeamMember {
  id: number;
  name: string;
  role?: string;
  photo?: string;
  linkedinUrl?: string;
}

export interface CMSContactInfo {
  logoUrl: string;
  companyLegalName: string;
  officeAddress: string;
  publicEmail: string;
  supportEmail: string;
  directPhone: string;
  supportPhone: string;
  whatsappUrl: string;
  tradingHours: string;
  footerSummary: string;
  social: {
    facebook: string;
    x: string;
    linkedin: string;
    instagram: string;
  };
}

export interface CMSNavigationLink {
  id: number;
  label: string;
  target: string;
}

export interface CMSNavigation {
  header: CMSNavigationLink[];
  quickLinks: CMSNavigationLink[];
  productLinks: CMSNavigationLink[];
  ctaHeading: string;
  ctaButtonLabel: string;
  quickLinksHeading: string;
  productsHeading: string;
  contactHeading: string;
  termsLabel: string;
  privacyLabel: string;
  copyright: string;
}

export interface CMSAboutFeature {
  id: number;
  title: string;
  iconName: string;
}

export interface CMSCareerPerk {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface CMSProductSection {
  id: number;
  categorySlug: string;
  subCategory: string;
  label: string;
  title: string;
  description: string;
  imageOnRight: boolean;
}

export interface CMSLegalSection {
  id: number;
  number: string;
  title: string;
  bodyHtml: string;
}

export interface CMSPageSEO {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
}

export interface CMSSeoPayload {
  default: CMSPageSEO;
  pages: Record<string, CMSPageSEO>;
  siteUrl?: string;
  defaultOgImage?: string;
  googleVerification?: string;
  bingVerification?: string;
}

export interface CMSSiteContent {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    videoUrl: string;
    posterUrl: string;
  };
  about: {
    heading: string;
    bodyHtml: string;
  };
  stats: CMSStatItem[];
  weoffer?: {
    heading: string;
  };
  productsSection?: {
    kicker: string;
    heading: string;
  };
  industriesSection?: {
    bannerImage: string;
    heading: string;
    subtitle: string;
  };
  whyChooseHeader?: {
    image: string;
    heading: string;
  };
  partnerSection?: {
    heading: string;
    subheading: string;
    directKicker?: string;
    directHeading?: string;
    directBody?: string;
    verifiedBadge?: string;
  };
  sustainability: {
    badge: string;
    heading: string;
    description: string;
    image: string;
    metrics: { value: string; label: string }[];
    pillars: CMSSustainabilityPillar[];
  };
  testimonialsHeader: {
    heading: string;
    subheading: string;
  };
  pages?: {
    about: {
      heroImage: string;
      heroBadge: string;
      heroTitle: string;
      heroSubtitle: string;
      missionTitle: string;
      missionBody: string;
      visionTitle: string;
      visionBody: string;
    };
    products: {
      heroImage: string;
      heroBadge: string;
      heroTitle: string;
      heroSubtitle: string;
    };
    team: {
      heroImage: string;
      heroBadge: string;
      heroTitle: string;
      heroSubtitle: string;
      sectionHeading: string;
      sectionSubheading: string;
    };
    careers: {
      heroImage: string;
      heroBadge: string;
      heroTitle: string;
      heroSubtitle: string;
      cultureKicker: string;
      cultureHeading: string;
      formKicker: string;
      formHeading: string;
      formIntro: string;
      hrEmail: string;
    };
    contact: {
      heroImage: string;
      heroBadge: string;
      heroTitle: string;
      heroSubtitle: string;
    };
    legal: {
      heroImage: string;
      privacy: {
        heroBadge: string;
        heroTitle: string;
        heroSubtitle: string;
        lastUpdated: string;
        summaryHeading: string;
        summaryBody: string;
        contactHeading: string;
        contactBody: string;
      };
      terms: {
        heroBadge: string;
        heroTitle: string;
        heroSubtitle: string;
        lastUpdated: string;
        summaryHeading: string;
        summaryBody: string;
        contactHeading: string;
        contactBody: string;
      };
    };
  };
}

export interface CMSSectionTab {
  tabKey: string;
  title: string;
  eyebrow: string;
  summary: string;
  body: string;
  displayOrder: number;
}

export interface CMSSectionPage {
  sectionKey: string;
  title: string;
  subtitle: string;
  intro: string;
  displayOrder: number;
  tabs: CMSSectionTab[];
}

interface CMSContextValue {
  cmsConnected: boolean;
  sectionPages: Record<string, CMSSectionPage> | null;
  isSectionPublished: (sectionKey: string) => boolean;
  smtpEnabled: boolean;
  site: CMSSiteContent | null;
  contact: CMSContactInfo;
  navigation: CMSNavigation | null;
  aboutFeatures: CMSAboutFeature[] | null;
  careerPerks: CMSCareerPerk[] | null;
  careerAreas: string[] | null;
  inquiryTypes: string[] | null;
  productSections: CMSProductSection[] | null;
  legalSections: { privacy: CMSLegalSection[]; terms: CMSLegalSection[] } | null;
  seo: CMSSeoPayload | null;
  categories: Record<string, CMSCategoryMeta>;
  products: ProductGradeItem[];
  ferrousGrades: ProductGradeItem[];
  nonFerrousCopperGrades: ProductGradeItem[];
  nonFerrousAluminiumGrades: ProductGradeItem[];
  offers: CMSOfferCard[] | null;
  industries: CMSIndustryCard[] | null;
  whyChoose: CMSWhyChooseItem[] | null;
  services: CMSServiceHighlight[] | null;
  testimonials: CMSTestimonialItem[] | null;
  team: CMSTeamMember[] | null;
  refreshCMS: () => Promise<void>;
}

const defaultContactInfo: CMSContactInfo = {
  logoUrl: '/logo.png',
  companyLegalName: 'INNOVIX INDUSTRIES PRIVATE LIMITED',
  officeAddress: 'C-35, 1st Floor, Sector-6, Noida, Uttar Pradesh, India 201301',
  publicEmail: 'info@innovixipl.com',
  supportEmail: 'support@innovixindustries.com',
  directPhone: '01204977413',
  supportPhone: '+91 97170 33816',
  whatsappUrl: 'https://wa.me/919717033816',
  tradingHours: 'Monday – Saturday: 9:00 AM – 7:00 PM IST',
  footerSummary:
    'Leading scrap trading & recycling company specializing in ferrous and non-ferrous metals, committed to sustainability and quality.',
  social: {
    facebook: 'https://www.facebook.com/people/Innovix-Industries-Pvt-Ltd/61582705467406/',
    x: 'https://x.com/InnovixI63112',
    linkedin: 'https://www.linkedin.com/company/innovix-industries-pvt-ltd/',
    instagram: 'https://www.instagram.com/innovixipl/',
  },
};

const CMSContext = createContext<CMSContextValue | undefined>(undefined);

const withApiBase = (url?: string | null): string => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  const apiBase = import.meta.env.VITE_CMS_API_BASE || '';
  return apiBase && (url.startsWith('/media/') || url.startsWith('/documents/')) ? `${apiBase}${url}` : url;
};

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cmsConnected, setCmsConnected] = useState(false);
  const [sectionPages, setSectionPages] = useState<Record<string, CMSSectionPage> | null>(null);
  const [smtpEnabled, setSmtpEnabled] = useState(false);
  const [site, setSite] = useState<CMSSiteContent | null>(null);
  const [contact, setContact] = useState<CMSContactInfo>(defaultContactInfo);
  const [categories, setCategories] = useState<Record<string, CMSCategoryMeta>>({});
  const [products, setProducts] = useState<ProductGradeItem[]>(fallbackProductGrades);
  const [offers, setOffers] = useState<CMSOfferCard[] | null>(null);
  const [industries, setIndustries] = useState<CMSIndustryCard[] | null>(null);
  const [whyChoose, setWhyChoose] = useState<CMSWhyChooseItem[] | null>(null);
  const [services, setServices] = useState<CMSServiceHighlight[] | null>(null);
  const [testimonials, setTestimonials] = useState<CMSTestimonialItem[] | null>(null);
  const [team, setTeam] = useState<CMSTeamMember[] | null>(null);
  const [navigation, setNavigation] = useState<CMSNavigation | null>(null);
  const [aboutFeatures, setAboutFeatures] = useState<CMSAboutFeature[] | null>(null);
  const [careerPerks, setCareerPerks] = useState<CMSCareerPerk[] | null>(null);
  const [careerAreas, setCareerAreas] = useState<string[] | null>(null);
  const [inquiryTypes, setInquiryTypes] = useState<string[] | null>(null);
  const [productSections, setProductSections] = useState<CMSProductSection[] | null>(null);
  const [legalSections, setLegalSections] = useState<{ privacy: CMSLegalSection[]; terms: CMSLegalSection[] } | null>(null);
  const [seo, setSeo] = useState<CMSSeoPayload | null>(null);

  const loadBootstrap = async () => {
    try {
      const CACHE_KEY = 'innovix_cms_bootstrap_v1';
      const CACHE_TTL_MS = 30 * 60 * 1000;
      let data: any = null;

      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.ts && Date.now() - parsed.ts < CACHE_TTL_MS && parsed?.data?.cmsConnected) {
            data = parsed.data;
          }
        }
      } catch {
        // Ignore storage/parse errors
      }

      if (!data) {
        const apiBase = (import.meta.env.VITE_CMS_API_BASE || '').replace(/\/+$/, '');
        if (!(window as any).__innovixBootstrapPromise) {
          (window as any).__innovixBootstrapPromise = fetch(`${apiBase}/api/cms/bootstrap/`, {
            cache: 'no-store',
            headers: { Accept: 'application/json' },
          }).then((r) => (r.ok ? r.json() : null));
        }
        data = await (window as any).__innovixBootstrapPromise;
        if (data?.cmsConnected) {
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
          } catch {
            // Ignore storage quota errors
          }
        }
      }
      if (!data?.cmsConnected) return;

      setCmsConnected(true);
      setSmtpEnabled(Boolean(data.smtpEnabled));
      if (
        data.sectionPages &&
        typeof data.sectionPages === 'object' &&
        Object.keys(data.sectionPages).length > 0
      ) {
        setSectionPages(data.sectionPages);
      } else {
        setSectionPages(null);
      }

      if (data.site) {
        const s = data.site;
        if (s.hero) {
          s.hero.videoUrl = withApiBase(s.hero.videoUrl);
          s.hero.posterUrl = withApiBase(s.hero.posterUrl);
        }
        if (s.industriesSection) {
          s.industriesSection.bannerImage = withApiBase(s.industriesSection.bannerImage);
        }
        if (s.whyChooseHeader) {
          s.whyChooseHeader.image = withApiBase(s.whyChooseHeader.image);
        }
        if (s.sustainability) {
          s.sustainability.image = withApiBase(s.sustainability.image);
        }
        if (s.pages) {
          if (s.pages.about) s.pages.about.heroImage = withApiBase(s.pages.about.heroImage);
          if (s.pages.products) s.pages.products.heroImage = withApiBase(s.pages.products.heroImage);
          if (s.pages.team) s.pages.team.heroImage = withApiBase(s.pages.team.heroImage);
          if (s.pages.careers) s.pages.careers.heroImage = withApiBase(s.pages.careers.heroImage);
          if (s.pages.contact) s.pages.contact.heroImage = withApiBase(s.pages.contact.heroImage);
          if (s.pages.legal) s.pages.legal.heroImage = withApiBase(s.pages.legal.heroImage);
        }
        setSite(s);
      }

      if (data.contact) {
        setContact({
          ...defaultContactInfo,
          ...data.contact,
          logoUrl: withApiBase(data.contact.logoUrl) || '/logo.png',
        });
      }

      if (data.categories) {
        const mappedCats: Record<string, CMSCategoryMeta> = {};
        for (const [slug, cat] of Object.entries<CMSCategoryMeta>(data.categories)) {
          const hero = withApiBase(cat.heroImage);
          const gallery = Array.isArray(cat.galleryImages)
            ? cat.galleryImages.map((g) => withApiBase(g)).filter(Boolean)
            : [];
          mappedCats[slug] = { ...cat, heroImage: hero, galleryImages: gallery.length ? gallery : [hero] };
        }
        setCategories(mappedCats);
      }

      if (Array.isArray(data.products) && data.products.length > 0) {
        setProducts(
          data.products.map((p: ProductGradeItem) => {
            const img = withApiBase(p.image);
            const gallery = Array.isArray(p.galleryImages)
              ? p.galleryImages.map((g) => withApiBase(g)).filter(Boolean)
              : [];
            return { ...p, image: img, galleryImages: gallery.length ? gallery : [img] };
          })
        );
      }
      if (Array.isArray(data.offers) && data.offers.length > 0) {
        setOffers(data.offers.map((o: CMSOfferCard) => ({ ...o, image: withApiBase(o.image) })));
      }
      if (Array.isArray(data.industries) && data.industries.length > 0) {
        setIndustries(data.industries.map((i: CMSIndustryCard) => ({ ...i, image: withApiBase(i.image) })));
      }
      if (Array.isArray(data.whyChoose) && data.whyChoose.length > 0) {
        setWhyChoose(data.whyChoose);
      }
      if (Array.isArray(data.services) && data.services.length > 0) {
        setServices(data.services);
      }
      if (Array.isArray(data.testimonials) && data.testimonials.length > 0) {
        setTestimonials(data.testimonials);
      }
      if (Array.isArray(data.team) && data.team.length > 0) {
        setTeam(data.team);
      }
      if (data.navigation) {
        setNavigation(data.navigation);
      }
      if (Array.isArray(data.aboutFeatures) && data.aboutFeatures.length > 0) {
        setAboutFeatures(data.aboutFeatures);
      }
      if (Array.isArray(data.careerPerks) && data.careerPerks.length > 0) {
        setCareerPerks(data.careerPerks);
      }
      if (Array.isArray(data.careerAreas) && data.careerAreas.length > 0) {
        setCareerAreas(data.careerAreas);
      }
      if (Array.isArray(data.inquiryTypes) && data.inquiryTypes.length > 0) {
        setInquiryTypes(data.inquiryTypes);
      }
      if (Array.isArray(data.productSections) && data.productSections.length > 0) {
        setProductSections(data.productSections);
      }
      if (data.legalSections) {
        setLegalSections(data.legalSections);
      }
      if (data.seo) {
        const mapSeo = (item: CMSPageSEO | undefined) =>
          item ? { ...item, ogImage: item.ogImage ? withApiBase(item.ogImage) : item.ogImage } : item;
        const mappedSeo: CMSSeoPayload = {
          default: mapSeo(data.seo.default) as CMSPageSEO,
          pages: Object.fromEntries(
            Object.entries<CMSPageSEO>(data.seo.pages || {}).map(([key, value]) => [key, mapSeo(value) as CMSPageSEO])
          ),
          siteUrl: data.seo.siteUrl,
          defaultOgImage: data.seo.defaultOgImage ? withApiBase(data.seo.defaultOgImage) : data.seo.defaultOgImage,
          googleVerification: data.seo.googleVerification,
          bingVerification: data.seo.bingVerification,
        };
        setSeo(mappedSeo);
      }
    } catch {
      // Static fallback remains active if Wagtail backend is offline
    }
  };

  useEffect(() => {
    loadBootstrap();
  }, []);

  const ferrousGrades = products.filter((p) => p.mainCategory === 'ferrous-scrap');
  const nonFerrousCopperGrades = products.filter(
    (p) => p.mainCategory === 'non-ferrous-scrap' && p.subCategory === 'copper'
  );
  const nonFerrousAluminiumGrades = products.filter(
    (p) => p.mainCategory === 'non-ferrous-scrap' && p.subCategory === 'aluminium'
  );

  const isSectionPublished = (sectionKey: string) => {
    if (!cmsConnected || !sectionPages || Object.keys(sectionPages).length === 0) return true;
    return Boolean(sectionPages[sectionKey]);
  };

  return (
    <CMSContext.Provider
      value={{
        cmsConnected,
        sectionPages,
        isSectionPublished,
        smtpEnabled,
        site,
        contact,
        navigation,
        aboutFeatures,
        careerPerks,
        careerAreas,
        inquiryTypes,
        productSections,
        legalSections,
        seo,
        categories,
        products,
        ferrousGrades,
        nonFerrousCopperGrades,
        nonFerrousAluminiumGrades,
        offers,
        industries,
        whyChoose,
        services,
        testimonials,
        team,
        refreshCMS: loadBootstrap,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = (): CMSContextValue => {
  const ctx = useContext(CMSContext);
  if (!ctx) {
    throw new Error('useCMS must be used inside CMSProvider');
  }
  return ctx;
};
