import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { CMSProvider } from './context/CMSContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { AboutPage as About } from './pages/About';
import { ProductsPage as Products } from './pages/Products';
import { TeamPage as Team } from './pages/Team';
import { CareersPage as Careers } from './pages/Careers';
import { ContactPage as Contact } from './pages/Contact';
import { TermsPage as Terms } from './pages/Terms';
import { PrivacyPolicyPage as PrivacyPolicy } from './pages/PrivacyPolicy';
import { SustainabilityPage } from './pages/Sustainability';
import { TestimonialsPage } from './pages/Testimonials';
import { ProductDetailPage as ProductDetail, productCatalogRecord } from './pages/ProductDetailPage';
import { Footer } from './components/Footer';
import { OfficeDrawer } from './components/OfficeDrawer';
import { QuickContactButtons } from './components/QuickContactButtons';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { updateSEO, pageSEOMap, defaultSEO, setPageStructuredData, absoluteUrl, SITE_URL } from './utils/seo';
import { useCMS } from './context/CMSContext';

const PAGE_LABELS: Record<string, string> = {
  about: 'About Us',
  products: 'Products',
  team: 'Our Team',
  careers: 'Careers',
  contact: 'Contact Us',
  terms: 'Terms & Conditions',
  privacy: 'Privacy Policy',
  sustainability: 'Sustainability',
  testimonials: 'Testimonials',
};

const SEOSync: React.FC<{ currentPage: string; selectedProductSlug: string }> = ({
  currentPage,
  selectedProductSlug,
}) => {
  const { seo, categories, products, contact } = useCMS();

  useEffect(() => {
    const siteUrl = (seo?.siteUrl || SITE_URL).replace(/\/$/, '');
    const companyName = contact.companyLegalName || 'Innovix Industries';
    const cmsPage = seo?.pages?.[currentPage];
    const cmsDefault = seo?.default;
    const fallback = pageSEOMap[currentPage] || defaultSEO;

    const toConfig = (pageItem: typeof cmsPage) => ({
      title: pageItem?.title || fallback.title || cmsDefault?.title || defaultSEO.title,
      description: pageItem?.description || fallback.description || cmsDefault?.description || defaultSEO.description,
      keywords: pageItem?.keywords || fallback.keywords || cmsDefault?.keywords || defaultSEO.keywords,
      canonical:
        pageItem?.canonical ||
        fallback.canonical ||
        (currentPage === 'home' ? `${siteUrl}/` : `${siteUrl}/${currentPage}`),
      ogImage: absoluteUrl(
        pageItem?.ogImage || fallback.ogImage || cmsDefault?.ogImage || seo?.defaultOgImage,
        siteUrl
      ),
      siteName: companyName,
    });

    if (currentPage === 'product-detail') {
      const category = categories?.[selectedProductSlug];
      const product = products?.find((p) => p.slug === selectedProductSlug);
      const productName = category?.name || product?.name;
      if (productName) {
        const canonical = `${siteUrl}/products/${selectedProductSlug}`;
        const image = absoluteUrl(category?.heroImage || product?.image || seo?.defaultOgImage, siteUrl);
        updateSEO({
          title: `${productName} - Specifications & Quote | ${companyName}`,
          description: `High purity ${productName} - ${
            category?.headline || product?.headline || ''
          }. Purity: ${category?.purity || product?.purity || ''}. Standard ISRI classification with zero radiation guarantee.`,
          keywords: `${productName}, ${category?.isriCode || product?.isriCode || ''}, metal scrap, recycled metal, ${companyName}`,
          canonical,
          ogImage: image,
          type: 'product',
          siteName: companyName,
        });
        setPageStructuredData({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Product',
              name: productName,
              description: category?.fullDescription || product?.fullDescription || product?.headline || '',
              image: [image],
              sku: category?.isriCode || product?.isriCode,
              category: category?.name || product?.subCategoryLabel,
              brand: { '@type': 'Brand', name: companyName },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
                { '@type': 'ListItem', position: 2, name: 'Products', item: `${siteUrl}/products` },
                { '@type': 'ListItem', position: 3, name: productName, item: canonical },
              ],
            },
          ],
        });
        return;
      }
    }

    const seoConfig = toConfig(cmsPage);
    updateSEO(seoConfig);

    // Client-side page-level structured data (breadcrumbs + catalog listing).
    // The global Organization/WebSite script (innovix-global-schema) is managed
    // server-side and is intentionally left untouched here.
    const pageGraph: Array<Record<string, unknown>> = [];

    if (currentPage !== 'home') {
      pageGraph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: PAGE_LABELS[currentPage] || currentPage,
            item: seoConfig.canonical,
          },
        ],
      });
    }

    if (currentPage === 'home' || currentPage === 'products') {
      const seenUrls = new Set<string>();
      const entries = [
        ...Object.values(categories || {}).map((c) => ({ name: c.name, url: `${siteUrl}/products/${c.slug}` })),
        ...(products || []).map((p) => ({ name: p.name, url: `${siteUrl}/products/${p.slug}` })),
      ].filter((entry) => {
        if (seenUrls.has(entry.url)) return false;
        seenUrls.add(entry.url);
        return true;
      });
      const listItems = entries.map((entry, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: entry.name,
        url: entry.url,
      }));
      if (listItems.length > 0) {
        pageGraph.push({
          '@type': 'ItemList',
          name: 'Metal Scrap Products Catalog',
          itemListElement: listItems,
        });
      }
    }

    if (pageGraph.length > 0) {
      setPageStructuredData({
        '@context': 'https://schema.org',
        '@graph': pageGraph,
      });
    } else {
      setPageStructuredData(null);
    }
  }, [currentPage, selectedProductSlug, seo, categories, products, contact.companyLegalName]);

  return null;
};

// Helper to resolve route slug from pathname
const getInitialPageFromPath = (): { page: string; productSlug: string } => {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!path || path === 'home') {
    return { page: 'home', productSlug: 'ferrous-scrap' };
  }
  if (path.startsWith('products/')) {
    const slug = path.replace('products/', '');
    if (slug) {
      return { page: 'product-detail', productSlug: slug };
    }
    return { page: 'products', productSlug: 'ferrous-scrap' };
  }
  if (path in productCatalogRecord) {
    return { page: 'product-detail', productSlug: path };
  }
  if (['about', 'products', 'team', 'careers', 'career', 'contact', 'terms', 'privacy', 'sustainability', 'testimonials'].includes(path)) {
    return { page: path === 'career' ? 'careers' : path, productSlug: 'ferrous-scrap' };
  }
  if (path === 'terms-and-conditions') {
    return { page: 'terms', productSlug: 'ferrous-scrap' };
  }
  if (path === 'privacy-policy') {
    return { page: 'privacy', productSlug: 'ferrous-scrap' };
  }
  return { page: 'home', productSlug: 'ferrous-scrap' };
};

const SectionRoutes: React.FC<{
  currentPage: string;
  selectedProductSlug: string;
  handleNavigate: (page: any, slug?: string) => void;
}> = ({ currentPage, selectedProductSlug, handleNavigate }) => {
  const { isSectionPublished } = useCMS();
  return (
    <main className="flex-1">
      {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
      {currentPage === 'about' && (isSectionPublished('about-us') ? <About /> : <Home onNavigate={handleNavigate} />)}
      {currentPage === 'products' && (isSectionPublished('products') ? <Products onNavigate={handleNavigate} /> : <Home onNavigate={handleNavigate} />)}
      {currentPage === 'product-detail' && (
        isSectionPublished('products')
          ? <ProductDetail slug={selectedProductSlug} onNavigate={handleNavigate} />
          : <Home onNavigate={handleNavigate} />
      )}
      {currentPage === 'team' && (isSectionPublished('team') ? <Team /> : <Home onNavigate={handleNavigate} />)}
      {currentPage === 'careers' && (isSectionPublished('careers') ? <Careers /> : <Home onNavigate={handleNavigate} />)}
      {currentPage === 'sustainability' && (isSectionPublished('sustainability') ? <SustainabilityPage /> : <Home onNavigate={handleNavigate} />)}
      {currentPage === 'testimonials' && (isSectionPublished('testimonials') ? <TestimonialsPage /> : <Home onNavigate={handleNavigate} />)}
      {currentPage === 'contact' && (isSectionPublished('contact') ? <Contact /> : <Home onNavigate={handleNavigate} />)}
      {currentPage === 'terms' && <Terms />}
      {currentPage === 'privacy' && <PrivacyPolicy />}
    </main>
  );
};

export const App: React.FC = () => {
  const initial = getInitialPageFromPath();
  const [currentPage, setCurrentPage] = useState<string>(initial.page);
  const [selectedProductSlug, setSelectedProductSlug] = useState<string>(initial.productSlug);
  const [officeDrawerOpen, setOfficeDrawerOpen] = useState(false);

  // Sync with browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const state = getInitialPageFromPath();
      setCurrentPage(state.page);
      setSelectedProductSlug(state.productSlug);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamic SEO Title, Description and Canonical URL Sync is handled by SEOSync inside CMSProvider.

  const handleNavigate = (section: string) => {
    // Normalize path by stripping leading slash
    let cleanSection = section.startsWith('/') ? section.slice(1) : section;
    if (cleanSection.startsWith('products/')) {
      cleanSection = cleanSection.replace('products/', '');
    }

    if (cleanSection in productCatalogRecord) {
      setSelectedProductSlug(cleanSection);
      setCurrentPage('product-detail');
      window.history.pushState({}, '', `/products/${cleanSection}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'about') {
      setCurrentPage('about');
      window.history.pushState({}, '', '/about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'products') {
      setCurrentPage('products');
      window.history.pushState({}, '', '/products');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'team') {
      setCurrentPage('team');
      window.history.pushState({}, '', '/team');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'careers' || cleanSection === 'career') {
      setCurrentPage('careers');
      window.history.pushState({}, '', '/careers');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'sustainability') {
      setCurrentPage('sustainability');
      window.history.pushState({}, '', '/sustainability');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'testimonials') {
      setCurrentPage('testimonials');
      window.history.pushState({}, '', '/testimonials');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'contact') {
      setCurrentPage('contact');
      window.history.pushState({}, '', '/contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'terms' || cleanSection === 'terms-and-conditions') {
      setCurrentPage('terms');
      window.history.pushState({}, '', '/terms');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'privacy' || cleanSection === 'privacy-policy') {
      setCurrentPage('privacy');
      window.history.pushState({}, '', '/privacy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (cleanSection === 'home' || cleanSection === '') {
      setCurrentPage('home');
      window.history.pushState({}, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        window.history.pushState({}, '', `/#${cleanSection}`);
        setTimeout(() => {
          const el = document.getElementById(cleanSection);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 180);
      } else {
        const el = document.getElementById(cleanSection);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <ThemeProvider>
      <CMSProvider>
      <SEOSync currentPage={currentPage} selectedProductSlug={selectedProductSlug} />
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#07131e] text-gray-900 dark:text-gray-100 relative transition-colors duration-300">
        {/* Top Scroll Reading Progress Indicator */}
        <ScrollProgressBar />

        {/* Top Navbar */}
        <Navbar
          onNavigate={handleNavigate}
          onOpenOffice={() => setOfficeDrawerOpen(true)}
          isTransparent={currentPage === 'home'}
        />

        {/* Main Routed Page Content */}
        <SectionRoutes
          currentPage={currentPage}
          selectedProductSlug={selectedProductSlug}
          handleNavigate={handleNavigate}
        />

        {/* Fixed WhatsApp, Phone, Email & Scroll-to-Top Floating Widget */}
        <QuickContactButtons />

        {/* Right-Side "Our Office" Drawer */}
        <OfficeDrawer
          isOpen={officeDrawerOpen}
          onClose={() => setOfficeDrawerOpen(false)}
        />

        {/* Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>
      </CMSProvider>
    </ThemeProvider>
  );
};

export default App;
