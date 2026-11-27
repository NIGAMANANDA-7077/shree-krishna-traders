import React, { useState } from 'react';
import { LuPhone, LuMessageSquare } from 'react-icons/lu';
import { services, companyInfo } from '../data/companyData';
import ServiceCard from '../components/ServiceCard';
import { PageMotion } from '../components/PageMotion';
import PageHero from '../components/PageHero';

export default function ServicesPage({ onOpenQuote }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filterTabs = [
    { id: 'all', label: 'All services', count: services.length },
    { id: 'supply', label: 'Material supply', matchIds: ['industrial-material-supply', 'construction-chemical-supply'] },
    { id: 'anchoring', label: 'Anchoring', matchIds: ['chemical-anchoring'] },
    { id: 'safety', label: 'Bird netting', matchIds: ['bird-safety-net-installation'] },
    { id: 'waterproofing', label: 'Waterproofing', matchIds: ['waterproofing-solutions'] },
  ];

  const filteredServices = services.filter(service => {
    if (activeFilter === 'all') return true;
    const currentTab = filterTabs.find(t => t.id === activeFilter);
    return currentTab?.matchIds?.includes(service.id);
  });

  return (
    <PageMotion className="bg-[#F4F6F9] min-h-screen" motionKey={activeFilter}>
      <PageHero
        title="Our services"
        image="/images/services/project-material-delivery.jpg"
        imageAlt="Project material delivery and coordination"
      >
        <button onClick={() => onOpenQuote('General Service Enquiry')} className="page-button" data-page-magnetic>Request a service quote</button>
      </PageHero>

      {/* ─── INTERACTIVE FILTER TABS & SERVICE CARDS ───────────── */}
      <section className="py-16 s-section-white border-t border-[rgba(0,17,52,0.07)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-[rgba(0,17,52,0.07)]" data-page-reveal="rise">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-['Heebo'] text-[#64748b] tracking-normal mr-2 hidden sm:inline">
                Filter services:
              </span>
              {filterTabs.map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={activeFilter === tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 font-['Heebo'] flex items-center gap-1.5 ${
                    activeFilter === tab.id
                      ? 'bg-[#ff571d] text-white shadow-md shadow-[#ff571d]/25 scale-105'
                      : 'bg-[#F4F6F9] text-[#475569] hover:bg-[#EDF1F7] border border-[rgba(0,17,52,0.08)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-sm px-1.5 py-0.2 rounded-full ${
                    activeFilter === tab.id ? 'bg-white/25 text-white' : 'bg-black/5 text-[#64748b]'
                  }`}>
                    {tab.count ?? services.filter(service => tab.matchIds?.includes(service.id)).length}
                  </span>
                </button>
              ))}
            </div>

            <div className="text-sm font-['Heebo'] text-[#64748b]" role="status">
              {filteredServices.length} services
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

          <div className="mt-10 s-card p-6 bg-[#F4F6F9] flex flex-col md:flex-row items-center justify-between gap-6" data-page-reveal="rise">
            <p className="text-[#001134]">Need help with a service?</p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={companyInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="page-button"
                data-page-magnetic
              >
                <LuMessageSquare aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`tel:${companyInfo.primaryPhone}`}
                className="page-button page-button--outline"
              >
                <LuPhone aria-hidden="true" />
                {companyInfo.primaryPhone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
