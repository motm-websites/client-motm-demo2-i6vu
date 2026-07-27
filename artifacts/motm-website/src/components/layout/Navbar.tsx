import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { usePopupForm } from '@/context/PopupFormContext';

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Navbar() {
  const [location] = useLocation();
  const { openPopup } = usePopupForm();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-40 px-4 pointer-events-none">
        <motion.div
          className={`pointer-events-auto mx-auto max-w-6xl w-full flex items-center justify-between rounded-full px-4 py-2 transition-all duration-300 ${
            scrolled ? 'bg-black/60 backdrop-blur-xl border border-white/20 shadow-lg' : 'bg-black/40 backdrop-blur-md border border-white/10'
          }`}
          layout
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5 shrink-0 pl-2">
            <span className="font-heading font-bold text-xl tracking-tight text-white flex items-center">
              MOTM
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] animate-pulse ml-0.5 mb-2 block" />
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 mx-4">
            {NAV_LINKS.map(link => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-colors relative group ${location === link.href ? 'text-white' : 'text-[var(--text-secondary)] hover:text-white'}`}
              >
                {link.label}
                {location === link.href && (
                  <motion.div layoutId="navIndicator" className="absolute bottom-1 left-4 right-4 h-0.5 bg-[var(--accent-cyan)] rounded-full" />
                )}
                {location !== link.href && (
                  <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-white/20 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0 pr-1">
            <button 
              onClick={() => openPopup("Lead Generation")}
              className="flex items-center gap-2 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] hover:bg-[rgba(245,158,11,0.15)] text-[var(--signal-amber)] px-3 py-1.5 rounded-full text-xs font-semibold transition-colors"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--signal-amber)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--signal-amber)]" />
              </span>
              Priority Intake
            </button>
            <button 
              onClick={() => openPopup()}
              className="bg-white text-black hover:bg-gray-200 px-5 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              Book a Strategy Call
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-2 text-white shrink-0"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </motion.div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col"
          >
            <div className="flex items-center justify-between p-6">
              <span className="font-heading font-bold text-xl tracking-tight text-white flex items-center">
                MOTM
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] animate-pulse ml-0.5 mb-2 block" />
              </span>
              <button 
                onClick={() => setMobileOpen(false)}
                className="p-2 text-white"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <nav className="flex-1 flex flex-col items-center justify-center gap-6 p-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link 
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-3xl font-heading font-bold text-white hover:text-[var(--accent-cyan)] transition-colors min-h-[48px] flex items-center"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.1 }}
                className="mt-8 flex flex-col items-center gap-4 w-full max-w-xs"
              >
                <button 
                  onClick={() => { setMobileOpen(false); openPopup("Lead Generation"); }}
                  className="w-full flex items-center justify-center gap-2 bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.2)] text-[var(--signal-amber)] px-4 py-4 rounded-full font-semibold min-h-[48px]"
                >
                  Priority Intake
                </button>
                <button 
                  onClick={() => { setMobileOpen(false); openPopup(); }}
                  className="w-full bg-white text-black px-4 py-4 rounded-full font-semibold min-h-[48px]"
                >
                  Book a Strategy Call
                </button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
