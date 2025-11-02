'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useTenant } from '@/contexts/TenantContext';
import Button from '@/components/ui/Button';

export default function Navigation() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { tenant } = useTenant();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t('home') },
    { href: '#services', label: t('services') },
    { href: '#staff', label: t('staff') },
    { href: '#gallery', label: t('gallery') },
    { href: '#testimonials', label: t('testimonials') },
    { href: '#contact', label: t('contact') },
  ];

  const locales = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'ka', label: 'KA' },
  ];

  const switchLocale = (newLocale: string) => {
    const path = pathname.split('/').slice(2).join('/');
    router.push(`/${newLocale}/${path}`);
  };

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      // Close mobile menu first
      setIsMobileMenuOpen(false);
      
      // Small delay to allow menu to close before scrolling
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          // Use native scroll with block: 'start' for better positioning
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('#home')}
            className="flex-shrink-0 hover:opacity-80 transition-opacity"
          >
            <h1 className="text-2xl font-bold text-pink-600">
              {tenant?.name || 'Beauty Salon'}
            </h1>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-gray-900 hover:text-pink-600 transition-colors font-semibold text-base"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side - Language Switcher & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Toggle */}
            <div className="relative">
              <select
                value={locale}
                onChange={(e) => switchLocale(e.target.value)}
                className="appearance-none bg-white border-2 border-gray-300 rounded-lg px-4 py-2 pr-10 font-semibold text-gray-900 hover:border-pink-600 focus:border-pink-600 focus:outline-none cursor-pointer transition-all"
              >
                {locales.map((loc) => (
                  <option key={loc.code} value={loc.code}>
                    {loc.label}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-gray-600" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            <Button
              size="sm"
              onClick={() => router.push(`/${locale}/booking`)}
            >
              {t('bookNow')}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-pink-600 transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="block w-full text-left px-4 py-3 text-gray-900 font-semibold hover:bg-pink-50 hover:text-pink-600 rounded-lg transition-colors text-base"
                >
                  {link.label}
                </button>
              ))}
              
              <div className="pt-4 border-t">
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Language / Язык / ენა
                  </label>
                  <select
                    value={locale}
                    onChange={(e) => {
                      switchLocale(e.target.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full appearance-none bg-white border-2 border-gray-300 rounded-lg px-4 py-3 pr-10 font-semibold text-gray-900 hover:border-pink-600 focus:border-pink-600 focus:outline-none cursor-pointer"
                  >
                    {locales.map((loc) => (
                      <option key={loc.code} value={loc.code}>
                        {loc.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <Button
                  className="w-full"
                  onClick={() => {
                    router.push(`/${locale}/booking`);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {t('bookNow')}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

