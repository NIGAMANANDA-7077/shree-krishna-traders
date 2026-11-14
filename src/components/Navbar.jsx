import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LuArrowUpRight, LuMenu, LuX, LuPhone, LuMail, LuMapPin, LuClock } from 'react-icons/lu';
import { companyInfo } from '../data/companyData';

export default function Navbar({ onOpenQuote }) {
  const [open,     setOpen]    = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  const isHome = loc.pathname === '/';
  const toggleRef = useRef(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 18);
    h();
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  useEffect(() => setOpen(false), [loc.pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1280px)');
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  const links = [
    { name: 'Home',     path: '/' },
    { name: 'About',    path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Brands',   path: '/brands' },
    { name: 'Gallery',  path: '/gallery' },
    { name: 'Contact',  path: '/contact' },
  ];
  const isActive = p => p === '/' ? loc.pathname === '/' : loc.pathname.startsWith(p);

  return (
    <>
      {/* ── Top Utility Bar (desktop only) ─────────────────────────── */}
      {!isHome && <div className="hidden xl:flex items-center justify-between bg-[#001134] py-2 px-8 w-full z-50">
        {/* Left: Phone numbers */}
        <div className="flex items-center gap-5">
          <a
            href="tel:+919437564007"
            className="flex items-center gap-1.5 text-xs text-[#cbd5e1] font-['Heebo'] hover:text-white transition-colors"
          >
            <LuPhone className="w-3 h-3 text-[#ff571d] shrink-0" />
            +91 9437564007
          </a>
          <span className="text-[#334155] select-none">|</span>
          <a
            href="tel:+917008585258"
            className="flex items-center gap-1.5 text-xs text-[#cbd5e1] font-['Heebo'] hover:text-white transition-colors"
          >
            <LuPhone className="w-3 h-3 text-[#ff571d] shrink-0" />
            +91 7008585258
            <span className="text-[#64748b] ml-1">Site Support</span>
          </a>
        </div>

        {/* Right: Address, Email, Timing */}
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-1.5 text-xs text-[#cbd5e1] font-['Heebo']">
            <LuMapPin className="w-3 h-3 text-[#ff571d] shrink-0" />
            Madhupatna, Cuttack – 753010
          </span>
          <span className="text-[#334155] select-none">|</span>
          <a
            href="mailto:shreekrishnatraders611@gmail.com"
            className="flex items-center gap-1.5 text-xs text-[#cbd5e1] font-['Heebo'] hover:text-white transition-colors"
          >
            <LuMail className="w-3 h-3 text-[#ff571d] shrink-0" />
            shreekrishnatraders611@gmail.com
          </a>
          <span className="text-[#334155] select-none">|</span>
          <span className="flex items-center gap-1.5 text-xs text-[#cbd5e1] font-['Heebo']">
            <LuClock className="w-3 h-3 text-[#ff571d] shrink-0" />
            Mon–Sat: 9AM – 8PM
          </span>
        </div>
      </div>}

      {/* ── Main Navbar ─────────────────────────────────────────────── */}
      <header className={isHome
        ? `home-header ${scrolled || open ? 'home-header--solid' : ''}`
        : `site-header sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] transition-shadow duration-300 ${scrolled ? 'shadow-[0_2px_16px_rgba(0,17,52,0.08)]' : ''}`
      }>
        <div className={isHome ? 'home-header__inner' : 'site-header__inner flex items-center justify-between py-3 px-6 lg:px-12'}>

          {/* Logo */}
          <Link to="/" onClick={() => setOpen(false)} className={`site-brand group ${isHome ? 'site-brand--home' : ''}`} aria-label="Shree Krishna Traders home">
            <img
              src={companyInfo.emblem}
              alt="Shree Krishna monogram"
              className="site-brand__emblem object-contain transition-transform duration-300 group-hover:scale-105"
              width="64"
              height="64"
            />
            <span className="site-brand__text">
              <span className="site-brand__name">{companyInfo.name}</span>
              <span className="site-brand__tagline">{companyInfo.tagline}</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <nav className={`hidden xl:flex items-center ${isHome ? 'home-header__nav' : 'gap-4 xl:gap-5'}`} aria-label="Main navigation">
            {links.map(l => (
              <Link
                key={l.name}
                to={l.path}
                aria-current={isActive(l.path) ? 'page' : undefined}
                className={isHome ? `home-header__link ${isActive(l.path) ? 'home-header__link--active' : ''}` : `font-['Heebo'] font-semibold text-sm uppercase tracking-wide transition-colors ${
                  isActive(l.path)
                    ? 'text-[#ff571d] border-b-2 border-[#ff571d] pb-0.5'
                    : 'text-[#334155] hover:text-[#ff571d]'
                }`}
              >
                {l.name}
              </Link>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            {isHome ? (
              <a href={`tel:${companyInfo.primaryPhone.replace(/\s+/g, '')}`} className="home-header__call">
                <LuPhone aria-hidden="true" />
                <span>
                  <strong>{companyInfo.primaryPhone}</strong>
                  <span>Make a call</span>
                </span>
              </a>
            ) : <button
              onClick={onOpenQuote}
              className="hidden xl:inline-flex items-center gap-2 bg-[#ff571d] text-white px-6 py-2.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#e04a15] transition-all rounded-sm"
            >
              Get a Quote
              <LuArrowUpRight className="w-4 h-4" />
            </button>}
            <button
              ref={toggleRef}
              onClick={() => setOpen(!open)}
              className={`mobile-nav-toggle xl:hidden hover:text-[#ff571d] transition-colors shrink-0 ${isHome ? 'text-white' : 'text-[#001134]'}`}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? <LuX className="w-5 h-5" /> : <LuMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className={`mobile-navigation xl:hidden border-t shadow-lg px-6 pb-6 pt-4 space-y-3 ${isHome ? 'home-header__drawer' : 'bg-white border-[#E2E8F0]'}`}>
            {links.map(l => (
              <Link
                key={l.name}
                to={l.path}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.path) ? 'page' : undefined}
                className={`block px-4 py-2.5 text-sm font-['Heebo'] font-semibold uppercase tracking-wide transition-all ${
                  isActive(l.path)
                    ? 'text-[#ff571d] border-l-2 border-[#ff571d] pl-3'
                    : `${isHome ? 'text-white' : 'text-[#334155]'} hover:text-[#ff571d] hover:pl-5`
                }`}
              >
                {l.name}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
              <button
                onClick={() => { setOpen(false); onOpenQuote(); }}
                className="w-full flex items-center justify-center gap-2 bg-[#ff571d] text-white px-6 py-3 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#e04a15] transition-all rounded-sm"
              >
                Request a Quotation
                <LuArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${companyInfo.primaryPhone}`}
                className={`w-full flex items-center justify-center gap-2 border-2 px-6 py-2.5 font-['Heebo'] font-semibold text-sm transition-all rounded-sm ${isHome ? 'border-white/30 text-white hover:border-[#ff571d]' : 'border-[#001134] text-[#001134] hover:bg-[#001134] hover:text-white'}`}
              >
                <LuPhone className="w-4 h-4 text-[#ff571d]" />
                {companyInfo.primaryPhone}
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
