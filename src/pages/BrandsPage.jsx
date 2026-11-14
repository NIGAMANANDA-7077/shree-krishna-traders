import React, { useState } from 'react';
import { LuSearch, LuArrowUpRight } from 'react-icons/lu';
import { brands } from '../data/companyData';
import { PageMotion, MotionHeading } from '../components/PageMotion';

const categories = [
  { id: 'all', label: 'All Brands' },
  { id: 'fasteners', label: 'Fasteners & Anchors' },
  { id: 'powertools', label: 'Power Tools' },
  { id: 'welding', label: 'Welding & Abrasives' },
  { id: 'safety', label: 'Safety & Netting' },
  { id: 'chemicals', label: 'Chemicals & Sealants' },
  { id: 'handtools', label: 'Hand & Measuring Tools' },
];

export default function BrandsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const query = searchQuery.trim().toLowerCase();
  const filteredBrands = brands.filter(brand => {
    const matchesSearch = [brand.name, brand.role, brand.description, ...brand.specialties]
      .some(value => value.toLowerCase().includes(query));
    return matchesSearch && (activeCategory === 'all' || brand.categories.includes(activeCategory));
  });

  return (
    <PageMotion className="min-h-screen bg-white font-['Arial'] text-[#001134]" motionKey={`${activeCategory}:${query}`}>
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <MotionHeading className="text-3xl sm:text-4xl font-semibold">Our Brands</MotionHeading>
          <p data-page-reveal="rise" style={{ '--page-delay': '100ms' }} className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#64748b]">
            Tools, materials and safety products from the brands below.
          </p>
          <p data-page-reveal="rise" style={{ '--page-delay': '160ms' }} className="mt-3 text-sm text-[#64748b]">{brands.length} brands</p>
        </div>
      </section>

      <section className="border-y border-[#E2E8F0] bg-[#F8FAFC] px-4 py-5 sm:px-6 lg:px-8" aria-label="Filter brands">
        <div data-page-reveal="rise" className="max-w-7xl mx-auto flex flex-col gap-5">
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category.id}
                type="button"
                data-page-magnetic
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className={'px-3 py-2 rounded border text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff571d] ' + (
                  activeCategory === category.id
                    ? 'border-[#001134] bg-[#001134] text-white'
                    : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#ff571d]'
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
          <div className="relative w-full max-w-md">
            <LuSearch aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
            <input
              type="search"
              aria-label="Search brands or products"
              placeholder="Search brands or products"
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              className="w-full rounded border border-[#CBD5E1] bg-white pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#ff571d]"
            />
          </div>
          <p className="text-sm text-[#64748b]" role="status">{filteredBrands.length} brands shown</p>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-8" aria-label="Brand directory">
        <div className="max-w-7xl mx-auto">
          {filteredBrands.length === 0 ? (
            <div data-page-reveal="rise" className="py-12 text-center">
              <p className="text-sm text-[#64748b]">No brands found.</p>
              <button
                type="button"
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="mt-4 text-sm text-[#ff571d] underline underline-offset-4"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div data-page-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBrands.map(brand => (
                <div key={brand.name} data-page-reveal="rise" className="h-full min-w-0">
                  <article data-page-hover className="h-full flex flex-col rounded border border-[#E2E8F0] bg-white p-6">
                    <div className="flex h-24 items-center justify-start mb-5">
                      <img
                        src={brand.logo}
                        alt={brand.name + ' logo'}
                        width="180"
                        height="88"
                        loading="lazy"
                        className="w-[180px] h-[88px] object-contain object-left"
                        onError={event => { event.currentTarget.style.display = 'none'; }}
                      />
                    </div>
                    <h2 className="text-lg font-semibold">{brand.name}</h2>
                    <p className="mt-3 mb-5 text-sm font-normal leading-relaxed text-[#64748b]">{brand.description}</p>
                    <a
                      data-page-magnetic
                      href={brand.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={'Visit ' + brand.name + ' official website (opens in a new tab)'}
                      className="mt-auto inline-flex items-center self-start gap-1.5 text-sm text-[#ff571d] underline underline-offset-4 hover:text-[#001134] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff571d]"
                    >
                      Official Website <LuArrowUpRight aria-hidden="true" className="w-4 h-4" />
                    </a>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageMotion>
  );
}
