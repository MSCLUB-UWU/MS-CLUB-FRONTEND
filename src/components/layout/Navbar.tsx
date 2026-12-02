import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { PUBLIC_EVENTS_AND_HACKATHONS_ENABLED } from '../../config/features';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    ...(PUBLIC_EVENTS_AND_HACKATHONS_ENABLED
      ? [
          { name: 'Events', path: '/events' },
          { name: 'Hackathons', path: '/hackathons' },
        ]
      : []),
    { name: 'Articles', path: '/articles' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Our Team', path: '/team' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Official Logo & Brand Title */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group py-1 min-w-0">
            <motion.img
              src="/logo.png"
              alt="MS Club UWU Official Logo"
              className="h-8 sm:h-10 w-auto object-contain shrink-0"
              whileHover={{ scale: 1.08, rotate: [0, -3, 3, 0] }}
              transition={{ duration: 0.3 }}
            />
            <div className="flex flex-col min-w-0">
              <span className="font-black text-sm sm:text-lg tracking-tight text-slate-900 flex items-center gap-1 leading-none truncate">
                MS CLUB <span className="text-[#0078D4]">UWU</span>
              </span>
              <span className="text-[9px] text-slate-500 font-semibold tracking-wider uppercase mt-1 hidden sm:block">
                Uva Wellassa University
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links with Animated Active Indicator */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                link.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.path);

              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 py-2 rounded-lg text-xs font-semibold transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 bg-[#0078D4] rounded-lg shadow-xs -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action & Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {PUBLIC_EVENTS_AND_HACKATHONS_ENABLED && (
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/events"
                  className="inline-flex items-center gap-1.5 bg-[#0078D4] hover:bg-[#106EBE] active:bg-[#005A9E] text-white font-semibold text-[11px] sm:text-xs px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-lg shadow-sm transition-all duration-200"
                >
                  <span className="hidden xs:inline">Explore </span>
                  <span>Events</span>
                  <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
                </Link>
              </motion.div>
            )}

            {/* Mobile menu button */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu with Framer Motion Animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl overflow-hidden"
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05 },
                },
              }}
              className="flex flex-col gap-1.5"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);

                return (
                  <motion.div
                    key={link.path}
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      visible: { opacity: 1, x: 0 },
                    }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-between ${
                        isActive
                          ? 'bg-[#0078D4] text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-white" />}
                    </Link>
                  </motion.div>
                );
              })}
              <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Microsoft Student Club • UWU</span>
                <span className="text-[11px] text-slate-400 font-mono">v2.4 Production</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {location.pathname === '/contact' && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollProgress }}
          className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-[#0078D4] via-cyan-400 to-[#7FBA00]"
        />
      )}
    </header>
  );
};
