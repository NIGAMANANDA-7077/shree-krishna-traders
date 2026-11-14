import React, { useState } from 'react';
import { LuPhone, LuMessageSquare, LuMapPin } from 'react-icons/lu';
import { services, companyInfo } from '../data/companyData';
import ServiceCard from '../components/ServiceCard';
import { PageMotion, MotionHeading } from '../components/PageMotion';

export default function ServicesPage({ onOpenQuote }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All Services', count: services.length },
    { id: 'anchoring', label: 'Anchoring & Rebar', matchIds: ['chemical-anchoring', 'project-based-supply'] },
    { id: 'safety', label: 'Bird Netting & Safety', matchIds: ['bird-safety-net-installation'] },
    { id: 'waterproofing', label: 'Waterproofing & Grouts', matchIds: ['waterproofing-solutions', 'precision-grouting'] },
  ];

  const filteredServices = services.filter(service => {
    if (activeFilter === 'all') return true;
    const currentTab = filterTabs.find(t => t.id === activeFilter);
    return currentTab?.matchIds?.includes(service.id);
  });

  return (
    <PageMotion className="s-section-cream min-h-screen" motionKey={activeFilter}>
      {/* ─── HERO SECTION WITH ANIMATED ACCENTS ─────────────────── */}
      <section className="relative pt-36 sm:pt-40 pb-20 px-4 sm:px-6 lg:px-8 s-section-cream overflow-hidden">
        {/* Ambient Glowing Background Accents */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-tr from-[#F45F02]/15 via-amber-200/25 to-transparent rounded-full blur-3xl pointer-events-none animate-glow-pulse" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#F45F02]/10 rounded-full blur-2xl pointer-events-none animate-float" />

        <div className="max-w-6xl mx-auto relative z-10">
          {/* Animated Vibrant Heading (Warm, not harsh black) */}
          <div className="mb-6">
            <MotionHeading className="s-heading text-5xl sm:text-7xl lg:text-8xl xl:text-9xl leading-[0.92] tracking-tight text-[#2E2216]">
              INDUSTRIAL &amp; SITE <br />
              <span className="inline-block motion-heading__accent drop-shadow-[0_4px_30px_rgba(244,95,2,0.25)]">
                SERVICES.
              </span>
            </MotionHeading>
          </div>

          {/* Warm Subtitle & Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="font-['Arial'] text-sm sm:text-base font-normal text-[#655444] leading-relaxed max-w-2xl" data-page-reveal="rise" style={{ '--page-delay': '160ms' }}>
                Shree Krishna Traders supports civil contractors, PEB fabricators and industries across Odisha with material supply and site work. Our services include bird safety net installation, chemical anchoring, waterproofing and grouting.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end" data-page-reveal="rise" style={{ '--page-delay': '230ms' }}>
              <button
                onClick={() => onOpenQuote('General Service Enquiry')}
                className="animated-button"
                data-page-magnetic
              >
                <span className="circle" />
                <span className="text">Request Service Quote</span>
                <svg className="arr-1" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <svg className="arr-2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ─── INTERACTIVE FILTER TABS & SERVICE CARDS ───────────── */}
      <section className="py-16 s-section-white border-t border-[rgba(30,22,21,0.07)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[rgba(30,22,21,0.07)]" data-page-reveal="rise">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-[#9A8470] uppercase tracking-wider mr-2 hidden sm:inline">
                Filter Capabilities:
              </span>
              {filterTabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 font-mono flex items-center gap-1.5 ${
                    activeFilter === tab.id
                      ? 'bg-[#F45F02] text-white shadow-md shadow-[#F45F02]/25 scale-105'
                      : 'bg-[#FFF7EC] text-[#52432E] hover:bg-[#F5EDD8] border border-[rgba(30,22,21,0.08)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    activeFilter === tab.id ? 'bg-white/25 text-white' : 'bg-black/5 text-[#9A8470]'
                  }`}>
                    {tab.count || (tab.matchIds ? tab.matchIds.length : 0)}
                  </span>
                </button>
              ))}
            </div>

            <div className="text-xs font-mono text-[#9A8470]">
              Showing <span className="font-bold text-[#F45F02]">{filteredServices.length}</span> verified services
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" data-page-stagger>
            {filteredServices.map((service, index) => (
              <div key={service.id} data-page-reveal="rise" style={{ '--page-delay': `${(index % 3) * 90}ms` }}>
                <div className="h-full rounded-[1.5rem]" data-page-hover>
                  <ServiceCard
                    service={service}
                    onQuoteClick={t => onOpenQuote(t)}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Site Visit Callout */}
          <div className="mt-16 s-card p-6 sm:p-10 bg-gradient-to-br from-[#FFF7EC] to-[#FBF1E2] border border-[#F45F02]/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm" data-page-reveal="scale">
            <div className="space-y-2">
              <div className="s-pill text-[10px] bg-white">
                <LuMapPin className="w-3 h-3 text-[#F45F02]" />
                <span>ON-SITE SITE VISITS &amp; MEASUREMENT IN ODISHA</span>
              </div>
              <MotionHeading as="h3" className="font-display font-black text-2xl sm:text-3xl text-[#2E2216]">
                REQUIRE SITE INSPECTION OR TECHNICAL SIZING?
              </MotionHeading>
              <p className="text-xs sm:text-sm text-[#655444] max-w-2xl">
                Our team assists with bird netting dimension surveys, rebar anchor hole sizing, and waterproofing material estimates directly at your Cuttack or Bhubaneswar project location.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={companyInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="cssbuttons-io btn-sm text-xs"
                data-page-magnetic
              >
                <span>
                  <LuMessageSquare className="w-4 h-4 mr-1.5 fill-current" />
                  WhatsApp Order Desk
                </span>
              </a>
              <a
                href={`tel:${companyInfo.primaryPhone}`}
                className="btn-bubbles btn-sm text-xs"
              >
                <span /><span /><span /><span /><span />
                <span>
                  <LuPhone className="w-4 h-4 text-[#F45F02]" />
                  {companyInfo.primaryPhone}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
