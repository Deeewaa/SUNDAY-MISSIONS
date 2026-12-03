import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { MISSIONARY } from '../../data/missionaryData';
import { Button } from './Button';

interface NavLinkItem {
  name: string;
  path: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { name: 'Home', path: '/' },
  { name: 'My Story', path: '/about' },
  { name: 'My Mission', path: '/mission' },
  { name: 'Field Stories', path: '/stories' },
  { name: 'Contact', path: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-black/5 h-20 md:h-24 flex items-center transition-all duration-300 w-full"
        aria-label="Main Navigation"
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 w-full flex justify-between items-center gap-3">
          
          {/* Logo / Identity Lockup - Single horizontal flex layout with protected min-w-0 */}
          <Link
            to="/"
            className="flex flex-col min-w-0 pr-1 group focus-ring py-1 justify-center"
            aria-label="Sunday - Christian Missionary Home"
          >
            <span className="serif text-2xl sm:text-2xl md:text-3xl font-bold tracking-tight text-stone-850 uppercase group-hover:text-brand-primary transition-colors leading-none">
              Sunday
            </span>
            <span className="text-[9px] sm:text-[9.5px] md:text-[10px] text-brand-primary/90 uppercase tracking-wider sm:tracking-[0.2em] md:tracking-[0.3em] font-semibold mt-1 whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px] sm:max-w-none">
              YWAM Missionary · Choma, Zambia
            </span>
          </Link>

          {/* Desktop Navigation Links (>= 1024px) */}
          <div className="hidden lg:flex gap-8 xl:gap-10 items-center shrink-0">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors ${
                    isActive ? 'text-brand-primary' : 'text-stone-400 hover:text-stone-850'
                  } focus-ring py-2`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Prominent but Tasteful "Support My Mission" CTA */}
            <Button to="/support" variant="primary" className="ml-2">
              Support My Mission
            </Button>
          </div>

          {/* Mobile Right Controls (< 1024px) - Stable dimensions, 44-48px touch targets */}
          <div className="flex lg:hidden items-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/support"
              className="bg-brand-primary text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wider sm:tracking-widest px-3 sm:px-4 h-11 flex items-center justify-center active:scale-95 transition-transform shrink-0 whitespace-nowrap shadow-sm"
            >
              Support
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center text-stone-850 hover:text-brand-primary focus-ring border border-stone-200 bg-white shrink-0 active:scale-95 transition-transform"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="fixed inset-0 top-20 z-40 bg-brand-bg flex flex-col justify-between p-6 sm:p-8 border-t border-black/5 lg:hidden overflow-y-auto animate-fade-in"
        >
          <div className="flex flex-col gap-3 sm:gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full text-center border border-stone-850 py-3.5 sm:py-4 text-[11px] font-bold uppercase tracking-[0.3em] transition-all ${
                    isActive
                      ? 'bg-stone-850 text-white'
                      : 'bg-transparent text-stone-850 hover:bg-stone-850 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-6 sm:pt-8 border-t border-stone-850/10 space-y-4">
            <Button
              to="/support"
              variant="primary"
              fullWidth
              onClick={() => setMobileMenuOpen(false)}
            >
              Support My Mission
            </Button>
            <p className="text-center text-[10px] uppercase font-bold tracking-[0.25em] text-stone-400">
              Choma, Southern Province, Zambia
            </p>
          </div>
        </div>
      )}
    </>
  );
};
