import React from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight, LuShieldCheck } from 'react-icons/lu';
import { companyInfo, companyValues } from '../data/companyData';
import CompanyIntroduction from '../components/CompanyIntroduction';
import { MotionHeading, PageMotion } from '../components/PageMotion';

export default function AboutPage() {
  return (
    <PageMotion className="min-h-screen relative s-section-cream">
      {/* ─── 1. HERO SECTION ─── */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 s-section-cream overflow-hidden">
        
        {/* Top Banner Background - Only top ~520px, scrolls naturally, NOT fixed */}
        <div className="absolute top-0 inset-x-0 h-[500px] sm:h-[560px] z-0 pointer-events-none select-none overflow-hidden bg-[#071328]">
          <img
            src="/images/about-hero-bg.png"
            alt="Shree Krishna Traders Official Branding"
            className="w-full h-full object-contain object-center scale-[0.8] sm:scale-[0.7] filter blur-[2px] sm:blur-[3px] opacity-90"
          />
          {/* Subtle dark tint */}
          <div className="absolute inset-0 bg-[#071328]/40" />
          {/* Smooth bottom gradient fade into cream section */}
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-b from-transparent via-[#FDFBF7]/75 to-[#FDFBF7]" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          
          <div className="max-w-4xl mb-8">
            <div data-page-reveal="rise" className="font-['Arial'] text-sm font-medium text-[#ff925f] mb-4">
              About Shree Krishna Traders
            </div>
            
            <MotionHeading as="h1"
              style={{ color: '#FFFFFF' }}
              className="s-heading !text-white text-4xl sm:text-5xl lg:text-6xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)] !leading-[1.1]"
            >
              {companyInfo.headline}
            </MotionHeading>
          </div>

          <div data-page-reveal="rise" style={{ '--page-delay': '120ms' }} className="p-6 sm:p-8 rounded-3xl bg-white/95 backdrop-blur-md border border-white/40 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.35)] mb-10">
            <div className="space-y-4 font-['Arial'] text-sm sm:text-base font-normal text-[#475569] leading-relaxed">
              <CompanyIntroduction />
            </div>

              <div className="flex flex-wrap gap-3 pt-6">
                <Link to="/products" data-page-magnetic className="animated-button text-sm">
                  <span className="circle" />
                  <span className="text">View Products</span>
                  <svg className="arr-1" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <svg className="arr-2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
                <Link to="/contact" data-page-magnetic className="animated-button-ghost text-sm">
                  <span className="circle" />
                  <span className="text">Contact Us</span>
                  <svg className="arr-1" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <svg className="arr-2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </div>
          </div>

          {/* 3-Column Structured Breakdown from Official Business Card */}
          <div data-page-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box 1: Deals In */}
            <div data-page-reveal="rise">
              <div data-page-hover className="h-full p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.25)] hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#F45F02]" />
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#7A6754]">
                    DEALS IN (CORE SPECIALIZATION)
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {(companyInfo.cardDeals || [
                    "Hand Tools & Power Tools",
                    "Accessories & Welding Machines",
                    "Construction Chemicals",
                    "Anchor Fasteners",
                    "Water Proofing Solutions"
                  ]).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#1A1208]">
                      <span className="text-[#F45F02] font-mono mt-0.5">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Box 2: Brands Available */}
            <div data-page-reveal="rise">
              <div data-page-hover className="h-full p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.25)] hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#F45F02]" />
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#7A6754]">
                    BRANDS AVAILABLE
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {companyInfo.cardBrands.map(brand => (
                    <span
                      key={brand}
                      className="px-3 py-1.5 rounded-lg bg-[rgba(30,22,21,0.03)] border border-[rgba(30,22,21,0.1)] font-['Arial'] text-xs font-normal text-[#3E3125] hover:border-[#F45F02] hover:text-[#F45F02] transition-colors"
                    >
                      {brand}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-[rgba(30,22,21,0.07)]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F45F02]" />
                    <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7A6754]">
                      HARDWARE ITEMS
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(companyInfo.cardHardware || ["Clamps", "GI Wire", "Nails"]).map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-[#1A1208]/5 text-xs font-semibold text-[#1A1208]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Box 3: Quick Desk & Verified Location */}
            <div data-page-reveal="rise">
              <div data-page-hover className="h-full p-6 rounded-2xl bg-white/95 backdrop-blur-md border border-white/40 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.25)] hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#F45F02]" />
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#7A6754]">
                    OFFICIAL DESK CONTACT
                  </h3>
                </div>
                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#9A8470] mb-0.5">Order &amp; Inquiry Phones</div>
                    <div className="font-mono font-bold text-[#1A1208] space-x-2">
                      <a href="tel:+919437564007" className="hover:text-[#F45F02] transition-colors">9437564007</a>
                      <span className="text-[#9A8470]">/</span>
                      <a href="tel:+917008585258" className="hover:text-[#F45F02] transition-colors">7008585258</a>
                    </div>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#9A8470] mb-0.5">Email Desk</div>
                    <a href={`mailto:${companyInfo.email}`} className="font-mono font-bold text-[#1A1208] hover:text-[#F45F02] transition-colors break-all">
                      {companyInfo.email}
                    </a>
                  </div>

                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#9A8470] mb-0.5">Registered Location</div>
                    <p className="text-[#3E3125] font-medium leading-relaxed">
                      Rajendranagar, Madhupatna, Cuttack – 753010 (Odisha)
                    </p>
                  </div>

                  <div className="pt-2">
                    <a
                      href={companyInfo.googleMapsDirectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-page-magnetic
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#F45F02] hover:underline"
                    >
                      <span>View Map Directions</span>
                      <LuArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── 3. COMPANY VALUES ─── */}
      <section className="relative z-20 py-24 bg-[#FDFBF7] border-t border-[rgba(30,22,21,0.07)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <MotionHeading as="h2" className="font-['Arial'] font-semibold text-3xl sm:text-4xl text-[#001134]">
              What Defines Us
            </MotionHeading>
          </div>
          <div data-page-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyValues.map((val, i) => (
              <div key={i} data-page-reveal="rise">
                <div data-page-hover className="s-card h-full p-7 group">
                  <div className="w-11 h-11 rounded-xl bg-[#F45F02]/10 flex items-center justify-center text-[#F45F02] mb-4 group-hover:bg-[#F45F02] group-hover:text-white transition-all shadow-xs">
                    <LuShieldCheck className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <h3 className="font-['Arial'] text-base font-semibold text-[#1A1208] group-hover:text-[#F45F02] transition-colors mb-2.5">
                    {val.title}
                  </h3>
                  <p className="font-['Arial'] text-sm font-normal text-[#5C4D3E] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
