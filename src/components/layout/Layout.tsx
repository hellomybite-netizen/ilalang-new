import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useLayoutEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import IlalangAdsLanding from '../../pages/IlalangAdsLanding';
import { direction } from '../../i18n/locales';
import { useLocale, usePagePath } from '../../i18n/react';

export default function Layout() {
  const location = useLocation();
  const locale = useLocale();
  const isLuxuryHouseLanding = usePagePath() === '/arsitek-rumah-mewah';

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = direction(locale);
  }, [locale]);

  // Restore the linked section when a visitor changes language with a fragment.
  useEffect(() => {
    const section = location.hash && document.getElementById(location.hash.slice(1));
    if (section) {
      section.scrollIntoView();
      return;
    }
    window.scrollTo(0, 0);
  }, [location]);

  // Only the Indonesian Search Ads landing gets the approved V3 layout.
  if (isLuxuryHouseLanding && locale === "id") return <IlalangAdsLanding />;

  return (
    <div className="flex flex-col min-h-dvh">
      <Navbar />
      <main className="flex-grow pt-24 md:pt-32">
        <Outlet />
      </main>
      {isLuxuryHouseLanding ? (
        <>
          <footer className="border-t border-brand-border bg-brand-beige px-6 py-8 text-center md:hidden">
            <img src="/logo.png" alt="Ilalang Architect" className="mx-auto h-8 w-auto" />
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-dark/50">
              <bdi>Malang</bdi> • <bdi dir="ltr">+62 811-3198-800</bdi>
            </p>
            <p className="mt-3 text-[9px] uppercase tracking-widest text-brand-dark/35">
              © {new Date().getFullYear()} Ilalang Architect
            </p>
          </footer>
          <div className="hidden md:block">
            <Footer />
          </div>
        </>
      ) : (
        <Footer />
      )}
      <WhatsAppButton />
    </div>
  );
}
