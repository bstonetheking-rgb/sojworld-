import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Home,
  Wrench,
  Crosshair,
  User,
  PhoneCall,
  ChevronRight,
  Menu,
  X,
  FileText,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO } from '../data/logisticsData';

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Services', to: '/services', icon: Wrench },
  { label: 'Tracking', to: '/tracking', icon: Crosshair },
  { label: 'About Us', to: '/about', icon: User },
  { label: 'Contact Us', to: '/contact', icon: PhoneCall },
];

export default function Navbar({ variant = 'subpage' }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHero = variant === 'hero';

  return (
    <header
      className={
        isHero
          ? 'relative z-20 mx-3 sm:mx-5 mt-3 sm:mt-4 rounded-[12px] bg-[#001A38]/55 backdrop-blur-md border border-white/15 px-4 sm:px-6 py-2.5 sm:py-3'
          : 'relative z-20 rounded-[14px] bg-[#001A38] px-4 sm:px-6 py-3 sm:py-3.5 shadow-sm'
      }
    >
      <div className="flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Wordmark */}
        <Link
          to="/"
          className="font-display text-2xl sm:text-[26px] tracking-wider text-white uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD329] rounded"
        >
          {COMPANY_INFO.shortName}
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-8"
        >
          {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD329] rounded ${
                  isActive
                    ? 'text-[#FFD329]'
                    : 'text-white/90 hover:text-white'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.9} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/about"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#FFD329] hover:bg-[#f2c40e] text-[#09264A] font-semibold text-xs sm:text-sm px-4 py-2 rounded-[8px] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>See Details</span>
            <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={2.5} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#FFD329]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden mt-3 pt-3 border-t border-white/15 flex flex-col gap-1"
          >
            {NAV_ITEMS.map(({ label, to, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/15 text-[#FFD329]'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
            <Link
              to="/quote"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-sm font-medium text-white/90 hover:bg-white/10 hover:text-white transition-colors"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>Request a Quote</span>
            </Link>
            <div className="pt-2 flex flex-col sm:hidden">
              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 bg-[#FFD329] text-[#09264A] font-semibold text-sm px-4 py-2.5 rounded-[8px]"
              >
                <span>See Details</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
