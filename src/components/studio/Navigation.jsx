import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import LiveSignal from './LiveSignal';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { labelKey: 'nav_services',  href: '/services' },
    { labelKey: 'nav_studio',    href: '/studio' },
    { labelKey: 'nav_projects',  href: '/portfolio' },
    { labelKey: 'nav_equipment', href: '/equipment' },
    { label: 'Blog', href: '/blog' },
    { label: 'Über uns', href: '/about' },
    { labelKey: 'nav_book',      href: '/booking' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsOpen(false);
    navigate(href);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-background/90 backdrop-blur-xl border-b border-border' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-4">
              <span className="font-heading font-bold text-lg tracking-tight text-foreground">
                CAMPUS<span className="text-primary">.</span>PRODUCTION
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label || link.labelKey}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {link.label || t(link.labelKey)}
                </Link>
              ))}
              <LanguageSwitcher />
              <ThemeToggle />
              <LiveSignal />
            </div>

            <div className="md:hidden flex items-center gap-3">
              <LanguageSwitcher />
              <ThemeToggle />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground p-2"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center gap-10"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.label || link.labelKey}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-heading text-3xl font-bold tracking-tight text-foreground hover:text-primary transition-colors"
                >
                  {link.label || t(link.labelKey)}
                </Link>
              </motion.div>
            ))}
            <LiveSignal />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}