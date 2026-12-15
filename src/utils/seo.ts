export interface SEOConfig {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  type?: string;
  robots?: string;
  siteName?: string;
}

export const defaultSEO: SEOConfig = {
  title: 'Innovix Industries | Premium Metal Scrap, Ferrous, Non-Ferrous & Recycling Solutions',
  description:
    'INNOVIX INDUSTRIES PRIVATE LIMITED is India’s premier processor and exporter of heavy melting ferrous scrap, bare Millberry copper wire, aluminium extrusions, and secondary foundry metals.',
  keywords:
    'metal scrap supplier, ferrous scrap India, non ferrous scrap, copper wire scrap, millberry copper, aluminium scrap, brass scrap, ISRI grade scrap, recycling materials',
  canonical: 'https://innovixindustries.com/',
  ogImage: 'https://innovixindustries.com/industry-solutions-hero.jpg',
  type: 'website',
  robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
  siteName: 'Innovix Industries',
};

export const pageSEOMap: Record<string, SEOConfig> = {
  home: {
    title: 'Innovix Industries | Premium Metal Scrap, Ferrous, Non-Ferrous & Recycling Materials',
    description:
      'Premier industrial scrap metal supply and secondary raw materials. High-density HMS 1 & 2, bare copper wire, EC aluminium, and precision circular economy alloys.',
    canonical: 'https://innovixindustries.com/',
  },
  about: {
    title: 'About Us | Innovix Industries - Sustainable Metallurgy & Metal Processing',
    description:
      'Discover the legacy of Innovix Industries. Over 15+ years of sustainable metallurgy, sorting excellence, and nationwide scrap supply networks.',
    canonical: 'https://innovixindustries.com/about',
  },
  sustainability: {
    title: 'Sustainability & Circular Metallurgy | Innovix Industries',
    description:
      "Discover Innovix's sustainability pillars: energy conservation, carbon footprint reduction, zero-landfill diversion, and traceable environmental safety across the metal recycling value chain.",
    canonical: 'https://innovixindustries.com/sustainability',
  },
  testimonials: {
    title: 'Client Testimonials | Innovix Industries',
    description:
      'Hear from procurement, operations and supply chain leaders about metal scrap supply, purity, dispatch and ESG results with Innovix Industries.',
    canonical: 'https://innovixindustries.com/testimonials',
  },
  products: {
    title: 'Product Catalog | Ferrous & Non-Ferrous Scrap - Innovix Industries',
    description:
      'Explore our Ferrous Scrap (HMS 1, CRC/End-Cutting & Cast Iron) and Non-Ferrous Scrap (Copper Wire, Refined Copper Ingot, Copper Armature, Tally, AC Pipe & Aluminium Ingot, 6063, Tense, Purja) divisions.',
    canonical: 'https://innovixindustries.com/products',
  },
  team: {
    title: 'Our Team | Innovix Industries',
    description:
      'Meet the team driving Innovix Industries forward: CA Amar Prasad, CA Dheeraj kr Singh, Amandeep Singh, Amar Verma, Mohit Mishra, Vikram Thakur, Irshad Ali, Abhishek Singh, and Sufiyan Mallik.',
    canonical: 'https://innovixindustries.com/team',
  },
  careers: {
    title: 'Careers & Job Openings | Work With Us - Innovix Industries',
    description:
      'Explore career opportunities in industrial secondary metal recycling, international scrap trade, maritime logistics, and metallurgy at Innovix Industries Noida.',
    canonical: 'https://innovixindustries.com/careers',
  },
  career: {
    title: 'Careers & Job Openings | Work With Us - Innovix Industries',
    description:
      'Explore career opportunities in industrial secondary metal recycling, international scrap trade, maritime logistics, and metallurgy at Innovix Industries Noida.',
    canonical: 'https://innovixindustries.com/careers',
  },
  contact: {
    title: 'Contact Us & Request Metal Quotes | Innovix Industries Noida Headquarters',
    description:
      'Connect with Innovix Industries. Head office in Noida Sector 6, UP. Fast quotes for bulk industrial metal scrap orders, logistics support, and certified weighbridge deliveries.',
    canonical: 'https://innovixindustries.com/contact',
  },
  terms: {
    title: 'Terms & Conditions | Innovix Industries Official Trade Policies',
    description:
      'Official commercial terms, weighbridge tolerance, payment terms (LC/RTGS), Incoterms 2020, and legal jurisdiction for INNOVIX INDUSTRIES PRIVATE LIMITED transactions.',
    canonical: 'https://innovixindustries.com/terms',
  },
  privacy: {
    title: 'Privacy Policy | Innovix Industries Data Protection Standards',
    description:
      'Comprehensive data protection standards, client confidentiality, DPDP compliance, and zero-sale policy for corporate trade information at Innovix Industries.',
    canonical: 'https://innovixindustries.com/privacy',
  },
};

export const SITE_URL = 'https://innovixindustries.com';

export const absoluteUrl = (url?: string | null, base: string = SITE_URL): string => {
  if (!url) return `${base.replace(/\/$/, '')}/industry-solutions-hero.jpg`;
  if (/^https?:\/\//i.test(url)) return url;
  return `${base.replace(/\/$/, '')}${url.startsWith('/') ? url : `/${url}`}`;
};

const upsertMeta = (attr: 'name' | 'property', key: string, content?: string) => {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel: string, href: string, extra?: Record<string, string>) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
  if (extra) {
    Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
  }
};

export const updateSEO = (config: SEOConfig) => {
  const canonicalUrl = config.canonical || window.location.href;
  const image = absoluteUrl(config.ogImage);
  const type = config.type || 'website';
  const robots =
    config.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  document.title = config.title;

  upsertMeta('name', 'title', config.title);
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'keywords', config.keywords);
  upsertMeta('name', 'robots', robots);

  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:site_name', config.siteName || 'Innovix Industries');
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:image', image);
  upsertMeta('property', 'og:image:alt', config.title);
  upsertMeta('property', 'og:locale', 'en_US');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:url', canonicalUrl);
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertMeta('name', 'twitter:image', image);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', canonicalUrl, { hreflang: 'en' });
};

/**
 * Replace the page-level JSON-LD block. Global Organization / WebSite data is
 * injected server-side; this adds page-specific BreadcrumbList / Product data.
 */
export const setPageStructuredData = (data: Record<string, unknown> | null) => {
  const id = 'innovix-page-schema';
  const existing = document.getElementById(id);
  if (!data) {
    existing?.remove();
    return;
  }
  const script = (existing as HTMLScriptElement) || document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
};
