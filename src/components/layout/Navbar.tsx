import { Link, useLocale, usePagePath, useTranslation } from '../../i18n/react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { localizedPath, locales, localeNames, type Locale } from '../../i18n/locales';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'Inspiration', href: '/inspiration' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const tr = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const locale = useLocale();
  const path = usePagePath();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 inset-x-0 w-full z-50 transition-all duration-700 px-6 md:px-12 py-8',
        scrolled ? 'bg-brand-beige/95 backdrop-blur-md py-6 border-b border-brand-border' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img src="/logo.png" alt="Ilalang Architect" className="h-8 md:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-8 2xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                'text-[11px] uppercase tracking-[0.25em] font-medium transition-all relative group py-1',
                (link.href === '/' ? path === '/' : path === link.href || path.startsWith(`${link.href}/`))
                  ? 'text-brand-dark border-b border-brand-dark'
                  : 'text-brand-dark hover:text-brand-earth'
              )}
            >
              {tr(link.name)}
            </Link>
          ))}
          <Link
            to="/contact"
            className="whitespace-nowrap px-4 xl:px-8 py-4 bg-brand-dark text-white text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-brand-earth transition-all"
          >
            {tr("Start Project")}
          </Link>
        </div>

        <div className="relative z-50 flex shrink-0 items-center gap-4">
          <label className="relative inline-flex min-h-10 items-center text-brand-dark">
            <Globe className="pointer-events-none absolute start-2.5 h-4 w-4" aria-hidden="true" />
            <span aria-hidden="true" className="pointer-events-none absolute start-8 text-xs font-semibold uppercase">
              {locale}
            </span>
            <select
              aria-label={tr('Language')}
              value={locale}
              onChange={event => navigate({
                pathname: localizedPath(path, event.target.value as Locale),
                search: location.search,
                hash: location.hash,
              })}
              className="min-h-10 w-[78px] cursor-pointer appearance-none rounded-sm border border-brand-border bg-brand-beige ps-8 pe-5 text-xs text-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-earth"
            >
              {locales.map(language => (
                <option key={language} value={language} lang={language} className="text-brand-dark">
                  {localeNames[language]}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute end-1.5 h-3 w-3" aria-hidden="true" />
          </label>
          <button
            type="button"
            className="lg:hidden text-brand-dark"
            aria-label={tr(isOpen ? 'Close menu' : 'Open menu')}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-x-0 top-full z-40 flex max-h-[calc(100dvh-72px)] flex-col items-center gap-6 overflow-y-auto bg-brand-beige px-6 py-10 shadow-sm lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-2xl font-display font-medium text-brand-dark hover:text-brand-earth"
              >
                {tr(link.name)}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-4 px-10 py-4 bg-brand-dark text-brand-beige text-sm uppercase tracking-widest font-bold"
            >
              {tr("Start Project")}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
