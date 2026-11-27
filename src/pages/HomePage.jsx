import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LuArrowUpRight,
  LuArrowRight,
  LuPhone,
  LuMessageSquare,
  LuMapPin,
  LuMaximize2,
  LuMinimize2,
  LuNavigation,
  LuCopy,
  LuCheck,
  LuSparkles,
  LuExternalLink
} from 'react-icons/lu';
import { companyInfo, productCategories, brands } from '../data/companyData';
import HomeHero from '../components/HomeHero';
import CompanyIntroduction from '../components/CompanyIntroduction';
import FeaturesSection from '../components/FeaturesSection';
import ProductMarqueeGallery from '../components/ProductMarqueeGallery';
import FaqSection from '../components/FaqSection';
import CategoryCard from '../components/CategoryCard';
import QuotationForm from '../components/QuotationForm';
import AnimatedCounter from '../components/AnimatedCounter';
import { useInView } from '../hooks/useInView';
import { useHomeMotion } from '../hooks/useHomeMotion';
import '../components/HomeMotion.css';

export default function HomePage({ onOpenQuote }) {
  const motionRef = useHomeMotion();
  const [mapExpanded, setMapExpanded] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(companyInfo.address.full);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2200);
  };

  const [mapRef, mapInView] = useInView({ threshold: 0.1 });
  const [aboutRef, aboutInView] = useInView({ threshold: 0.1 });
  const [productsRef, productsInView] = useInView({ threshold: 0.08 });
  const [quoteRef, quoteInView] = useInView({ threshold: 0.08 });
  const [marqueeRef, marqueeInView] = useInView({ threshold: 0.2 });

  return (
    <div ref={motionRef} className="home-page min-h-screen">
      <div className="home-scroll-track" aria-hidden="true"><span /></div>

      {/* ─── 1. HERO (Full Viewport Height Screen 1) ───────────────── */}
      <HomeHero />

      {/* ─── 1B. INTERACTIVE GOOGLE MAP LOCATION SHOWCASE ─────────────── */}
      <section ref={mapRef} className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#F4F6F9] border-t border-[#E2E8F0] overflow-hidden w-full max-w-full relative">
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#ff571d]/5 rounded-full blur-3xl pointer-events-none" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 space-y-6 sm:space-y-8">
          {/* Section Header */}
          <div className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 reveal d1 ${mapInView ? 'visible' : ''}`}>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="block w-8 h-[3px] bg-[#ff571d]" />
                <span className="font-['Raleway'] font-bold text-xs uppercase tracking-[0.15em] text-[#ff571d]">
                  REACH OUT TO US
                </span>
              </div>
              <h2 className="font-['Oswald'] font-bold uppercase text-3xl sm:text-5xl lg:text-6xl text-[#001134] leading-[0.95]">
                VISIT OUR DESTINATION WITH YOUR PERCEPTION.
              </h2>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <a
                href={companyInfo.googleMapsDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-['Oswald'] font-semibold uppercase tracking-wider text-[#ff571d] hover:underline flex items-center space-x-1.5 bg-white px-4 py-2.5 rounded-sm border border-[#E2E8F0] hover:border-[#ff571d] transition-colors shadow-sm"
              >
                <span>Open in Google Maps</span>
                <LuExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Google Map Showcase Container */}
          <div
            className={`relative rounded-3xl overflow-hidden border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group reveal-scale d2 ${mapInView ? 'visible' : ''} ${
              mapExpanded
                ? 'border-[#F45F02]/50 shadow-[0_32px_90px_-20px_rgba(244,95,2,0.35)] ring-4 ring-[#F45F02]/25'
                : 'border-[rgba(30,22,21,0.12)] shadow-[0_24px_80px_-20px_rgba(30,22,21,0.15)] hover:border-[#F45F02]/30'
            }`}
          >
            <div
              className={`relative w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                mapExpanded
                  ? 'h-[640px] sm:h-[720px] lg:h-[780px]'
                  : 'h-[380px] sm:h-[490px] lg:h-[540px]'
              }`}
            >
              {/* Google Maps Embed Iframe */}
              <iframe
                title="Shree Krishna Traders Madhupatna Cuttack Location"
                src={companyInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full filter saturate-[1.1] contrast-[1.02]"
              />

              {/* Floating Top Bar Control */}
              <div className="absolute top-4 left-4 right-4 flex flex-col items-start sm:flex-row sm:items-center justify-between pointer-events-none z-10 gap-2">
                {/* Live GPS Beacon Pill */}
                <div className="pointer-events-auto max-w-full min-h-11 flex items-center space-x-2 px-3 sm:px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[rgba(30,22,21,0.12)] shadow-md">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F45F02] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F45F02]"></span>
                  </span>
                  <span className="text-[11px] font-mono font-bold tracking-wider text-[#2D241C]">
                    MADHUPATNA, CUTTACK
                  </span>
                  <span className="hidden md:inline-block text-[10px] font-mono text-[#9A8470] border-l border-[rgba(30,22,21,0.12)] pl-2">
                    {companyInfo.address.coordinates}
                  </span>
                </div>

                {/* Animated Expand / Minimize Button */}
                <button
                  type="button"
                  onClick={() => setMapExpanded(!mapExpanded)}
                  className={`pointer-events-auto min-h-11 flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 shadow-lg ${
                    mapExpanded
                      ? 'bg-[#2D241C] text-white hover:bg-[#F45F02]'
                      : 'bg-[#F45F02] text-white hover:bg-[#E05300] hover:scale-105 active:scale-95'
                  }`}
                  aria-label={mapExpanded ? "Minimize map" : "Expand interactive map"}
                >
                  {mapExpanded ? (
                    <>
                      <LuMinimize2 className="w-3.5 h-3.5" />
                      <span>Minimize Map</span>
                    </>
                  ) : (
                    <>
                      <LuSparkles className="hidden sm:block w-3.5 h-3.5 animate-pulse text-amber-200" />
                      <span className="font-semibold"><span className="sm:hidden">Expand Map</span><span className="hidden sm:inline">Expand Live Map</span></span>
                      <LuMaximize2 className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>

              {/* Expanded Mode: High-Tech Full HUD Dock at bottom */}
              {mapExpanded && (
                <div className="absolute bottom-4 left-4 right-4 max-h-[65%] overflow-y-auto sm:bottom-6 sm:left-6 sm:right-6 bg-white/98 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-[rgba(30,22,21,0.12)] p-4 sm:p-6 shadow-2xl transition-all animate-in fade-in slide-in-from-bottom-6 duration-500 z-20">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    {/* Address & Coordinates */}
                    <div className="md:col-span-6 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F45F02]/10 text-[#F45F02] text-[10px] font-mono font-bold uppercase">
                          📍 Our Location
                        </span>
                        <span className="text-xs font-mono text-[#9A8470]">
                          Prop: <strong className="text-[#2D241C]">{companyInfo.proprietor}</strong>
                        </span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-[#2D241C] leading-snug">
                        {companyInfo.address.full}
                      </h4>
                      <p className="text-xs text-[#5C4D3E] flex flex-wrap items-center gap-2">
                        <span className="max-w-full break-words font-mono text-[10px] sm:text-[11px] bg-[#F5EDD8] px-2 py-0.5 rounded text-[#2D241C]">
                          GPS: {companyInfo.address.coordinates}
                        </span>
                        <span className="text-[#9A8470]">· Open Mon–Sat 9AM–8PM</span>
                      </p>
                    </div>

                    {/* Action Hub */}
                    <div className="md:col-span-6 flex flex-wrap items-center justify-start md:justify-end gap-2.5 pt-2 md:pt-0 border-t md:border-t-0 border-[rgba(30,22,21,0.08)]">
                      {/* Copy Address Button */}
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="px-3.5 py-2.5 rounded-xl border border-[rgba(30,22,21,0.12)] bg-[#FFF7EC] hover:bg-[#F5EDD8] text-[#2D241C] text-xs font-medium flex items-center space-x-1.5 transition-colors shadow-sm"
                        title="Copy full address to clipboard"
                      >
                        {copiedAddress ? (
                          <>
                            <LuCheck className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700 font-bold">Address Copied!</span>
                          </>
                        ) : (
                          <>
                            <LuCopy className="w-3.5 h-3.5 text-[#5C4D3E]" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>

                      {/* Google Maps Turn-by-Turn Navigation */}
                      <a
                        href={companyInfo.googleMapsDirectLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cssbuttons-io text-xs shadow-md"
                      >
                        <span>
                          <LuNavigation className="w-3.5 h-3.5 mr-1" />
                          Start GPS Directions
                          <LuExternalLink className="w-3 h-3 ml-1 opacity-75" />
                        </span>
                      </a>

                      {/* Call Button with Uiverse Bubbles */}
                      <a
                        href={`tel:${companyInfo.primaryPhone.replace(/\s+/g, '')}`}
                        className="btn-bubbles text-xs"
                      >
                        <span /><span /><span /><span /><span />
                        <span>
                          <LuPhone className="w-3.5 h-3.5" />
                          {companyInfo.primaryPhone}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. BRAND MARQUEE ────────────────────────────────────── */}
      <section ref={marqueeRef} className="py-12 border-y border-[#E2E8F0] bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className={`flex items-center gap-3 reveal d1 ${marqueeInView ? 'visible' : ''}`}>
            <span className="block w-6 h-[2px] bg-[#ff571d]" />
            <span className="font-['Arial'] font-semibold text-sm text-[#001134]">
              Brands We Supply
            </span>
          </div>
          <Link to="/brands" className={`font-['Arial'] text-sm text-[#ff571d] hover:text-[#001134] flex items-center space-x-1 reveal d2 ${marqueeInView ? 'visible' : ''}`}>
            <span>View All Brands</span>
            <LuArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>
        </div>
        <div className="home-brand-window relative w-full overflow-hidden">
          <div className="marquee-track gap-5">
            {[...brands, ...brands].map((brand, idx) => (
              <a
                key={idx} 
                href={brand.website}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#E2E8F0] rounded-sm px-6 py-4 min-w-[220px] sm:min-w-[260px] h-[115px] sm:h-[125px] flex items-center justify-center text-center shrink-0 group hover:border-[#ff571d] hover:shadow-[0_12px_32px_-8px_rgba(0,17,52,0.15)] transition-all"
                title={brand.name + ' official website'}
                aria-label={'Visit ' + brand.name + ' official website (opens in a new tab)'}
                aria-hidden={idx >= brands.length ? true : undefined}
                tabIndex={idx >= brands.length ? -1 : undefined}
              >
                {brand.logo ? (
                  <img 
                    src={brand.logo} 
                    alt={brand.name + ' logo'}
                    className="h-[76px] sm:h-[84px] w-[180px] sm:w-[210px] object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
                    }}
                  />
                ) : null}
                <span 
                  className={`font-['Arial'] font-semibold text-lg text-[#001134] ${brand.logo ? 'hidden' : 'block'}`}
                >
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS COUNTER BAR ─────────────────────────────── */}
      <section style={{background: '#001134'}} className="home-stats py-16 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
            {[
              { target: 25, suffix: '+', label: 'Years Serving Odisha', sub: 'Trusted Since Day One' },
              { target: 500, suffix: '+', label: 'Active Project Clients', sub: 'Contractors & Plants' },
              { target: 10000, suffix: '+', label: 'SKUs In Stock', sub: 'Fasteners, Anchors & More' },
              { target: 24, suffix: 'H', label: 'Site Dispatch', sub: 'Across Cuttack, BBSR & Odisha' },
            ].map((stat, i) => (
              <div key={i} data-motion-reveal="rise" style={{ '--motion-delay': `${i * 80}ms` }} className="flex flex-col items-center lg:items-start text-center lg:text-left lg:px-10">
                <div className="font-['Oswald'] font-bold text-5xl lg:text-6xl text-[#ff571d] leading-none">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </div>
                <div className="font-['Heebo'] font-semibold text-sm text-white uppercase tracking-wider mt-3">{stat.label}</div>
                <div className="font-['Heebo'] text-xs text-[#64748b] mt-1">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT ─────────────────────────────────────────── */}
      <section className="py-20 lg:py-28" style={{background: '#F4F6F9'}} id="about">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div ref={aboutRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left: Image with floating badge */}
            <div className={`relative reveal-left ${aboutInView ? 'visible' : ''}`}>
              <div className="relative">
                <div className="home-motion__image-frame"><img
                  src="/images/products/foundation-fabrication.jpg"
                  alt="Shree Krishna Traders Warehouse & Supply Operations"
                  className="w-full h-[420px] lg:h-[520px] object-cover"
                  style={{filter: 'contrast(1.05) saturate(1.1)'}}
                  data-motion-parallax="44"
                /></div>
                {/* Floating experience badge */}
                <div className="home-about-badge absolute -bottom-6 -right-6 bg-[#ff571d] text-white p-6 shadow-2xl" style={{minWidth: '140px'}}>
                  <div className="font-['Oswald'] font-bold text-5xl leading-none">25<span className="text-3xl">+</span></div>
                  <div className="font-['Heebo'] text-xs uppercase tracking-widest mt-1">Years of Industrial Supply</div>
                </div>
              </div>
            </div>

            {/* Right: Content */}
            <div className={`space-y-6 reveal-right ${aboutInView ? 'visible' : ''}`}>
              {/* Eyebrow */}
              <div className="flex items-center gap-3">
                <span className="block w-8 h-[3px] bg-[#ff571d]" />
                <span className="font-['Raleway'] font-bold text-xs uppercase tracking-[0.15em] text-[#ff571d]">ABOUT SHREE KRISHNA TRADERS</span>
              </div>

              <h2 className="font-['Oswald'] font-bold uppercase text-4xl lg:text-5xl xl:text-6xl text-[#001134] leading-[0.95]">
                {companyInfo.headline}
              </h2>

              <div className="space-y-4 font-['Heebo'] text-sm sm:text-base text-[#475569] leading-relaxed">
                <CompanyIntroduction />
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4 pt-2">
                <Link to="/about" data-motion-magnetic className="inline-flex items-center gap-2 bg-[#001134] text-white px-7 py-3.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#ff571d] transition-all">
                  Our Story <LuArrowRight className="w-4 h-4" />
                </Link>
                <a href="tel:+919437564007" className="inline-flex items-center gap-2 border-2 border-[#001134] text-[#001134] px-7 py-3.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#001134] hover:text-white transition-all">
                  <LuPhone className="w-4 h-4" /> +91 9437564007
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 4. FEATURES ─────────────────────────────────────────── */}
      <FeaturesSection />

      {/* ─── 5. PRODUCTS ─────────────────────────────────────────── */}
      <section className="py-24 bg-white border-t border-[#E2E8F0]" id="products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={productsRef} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <div className={`flex items-center gap-3 reveal d1 ${productsInView ? 'visible' : ''}`}>
                <span className="block w-8 h-[3px] bg-[#ff571d]" />
                <span className="font-['Raleway'] font-bold text-xs uppercase tracking-[0.15em] text-[#ff571d]">
                  {productCategories.length} Product Divisions
                </span>
              </div>
              <h2 className={`font-['Oswald'] font-bold uppercase text-2xl sm:text-3xl lg:text-4xl text-[#001134] max-w-4xl leading-[1.2] reveal d2 ${productsInView ? 'visible' : ''}`}>
                {productCategories.map(category => category.title).join(', ')}
              </h2>
              <p className={`font-['Heebo'] text-sm sm:text-base text-[#64748b] max-w-xl reveal d3 ${productsInView ? 'visible' : ''}`}>
                {companyInfo.supplyStatement}
              </p>
            </div>
            <Link
              to="/products"
              className={`inline-flex items-center gap-2 border-2 border-[#001134] text-[#001134] px-7 py-3.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#001134] hover:text-white transition-all shrink-0 reveal d4 ${productsInView ? 'visible' : ''}`}
            >
              <span>View All {productCategories.length} Divisions</span>
              <LuArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((category, i) => (
              <div key={category.id} className={`reveal d${Math.min(i % 3 + 1, 6)} ${productsInView ? 'visible' : ''}`}>
                <div className="home-product-tilt" data-motion-tilt>
                  <CategoryCard category={category} onQuoteClick={(t) => onOpenQuote(t)} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8. PRODUCT SCROLLING GALLERY (RIGHT TO LEFT) ─────────── */}
      <ProductMarqueeGallery onOpenQuote={onOpenQuote} />

      {/* ─── 9. FAQ ──────────────────────────────────────────────── */}
      <FaqSection />

      {/* ─── 11. QUOTATION ───────────────────────────────────────── */}
      <section className="py-24 bg-white border-t border-[#E2E8F0]" id="quote">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={quoteRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Left prompt */}
            <div className="lg:col-span-5 space-y-6">
              <div className={`flex items-center gap-3 reveal d1 ${quoteInView ? 'visible' : ''}`}>
                <span className="block w-8 h-[3px] bg-[#ff571d]" />
                <span className="font-['Raleway'] font-bold text-xs uppercase tracking-[0.15em] text-[#ff571d]">
                  PROJECT PROCUREMENT DESK
                </span>
              </div>
              <h2 className={`font-['Oswald'] font-bold uppercase text-4xl sm:text-5xl text-[#001134] leading-[0.95] reveal d2 ${quoteInView ? 'visible' : ''}`}>
                HAVE AN INDUSTRIAL OR PROJECT REQUIREMENT?
              </h2>
              <p className={`font-['Heebo'] text-base text-[#475569] leading-relaxed reveal d3 ${quoteInView ? 'visible' : ''}`}>
                Share your BOQ, specifications, quantities and project location. Our Cuttack desk will analyse your requirements, provide an itemized quotation and coordinate procurement and delivery across Odisha and all over India.
              </p>

              <div className={`space-y-3 pt-2 reveal d4 ${quoteInView ? 'visible' : ''}`}>
                <a href={`tel:${companyInfo.primaryPhone}`}
                  className="bg-white border border-[#E2E8F0] rounded-sm p-5 flex items-center space-x-4 group block hover:border-[#ff571d] hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] flex items-center justify-center text-[#ff571d] group-hover:scale-105 transition-transform shrink-0">
                    <LuPhone className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-['Heebo'] uppercase tracking-wider text-[#64748b]">Direct Call Support</div>
                    <div className="text-base font-bold text-[#001134] group-hover:text-[#ff571d] font-mono">{companyInfo.primaryPhone}</div>
                  </div>
                </a>

                <a href={companyInfo.whatsappLink} target="_blank" rel="noopener noreferrer"
                  className="bg-white border border-[#E2E8F0] rounded-sm p-5 flex items-center space-x-4 group block hover:border-[#ff571d] hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] flex items-center justify-center text-emerald-500 group-hover:scale-105 transition-transform shrink-0">
                    <LuMessageSquare className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <div className="text-[10px] font-['Heebo'] uppercase tracking-wider text-[#64748b]">WhatsApp Desk (Fastest)</div>
                    <div className="text-base font-bold text-[#001134] group-hover:text-emerald-500 font-mono">+91 9437564007</div>
                  </div>
                </a>

                <div className="bg-white border border-[#E2E8F0] rounded-sm p-5 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-[#001134] font-semibold">
                      <LuMapPin className="w-3.5 h-3.5 text-[#ff571d] mr-1.5" />
                      <span>Our Address (Cuttack):</span>
                    </div>
                    <a
                      href={companyInfo.googleMapsDirectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-mono text-[#ff571d] hover:underline flex items-center gap-0.5"
                    >
                      <span>Directions</span>
                      <LuArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                  <p className="text-[11px] text-[#475569] leading-relaxed">{companyInfo.address.full}</p>

                  {/* Compact Map Preview */}
                  <div className="relative w-full h-36 rounded-sm overflow-hidden border border-[#E2E8F0] mt-2">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3738.3711554761926!2d85.8967780752409!3d20.449943481058515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDI2JzU5LjgiTiA4NcKwNTMnNTcuNyJF!5e0!3m2!1sen!2sin!4v1792602735098!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      title="Shree Krishna Traders Cuttack Location"
                      className="w-full h-full pointer-events-auto"
                    />
                  </div>

                  <div className="pt-2 text-[10px] font-mono text-[#64748b] flex justify-between">
                    <span>GSTIN: {companyInfo.gstin}</span>
                    <span>UDYAM: {companyInfo.udyam}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right form */}
            <div className={`lg:col-span-7 reveal-right d3 ${quoteInView ? 'visible' : ''}`}>
              <QuotationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
