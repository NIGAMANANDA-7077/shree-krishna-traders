import React, { useState } from 'react';
import { LuSearch } from 'react-icons/lu';
import { productCategories } from '../data/companyData';
import CategoryCard from '../components/CategoryCard';
import { PageMotion, MotionHeading } from '../components/PageMotion';

export default function ProductsPage({ onOpenQuote }) {
  const [search, setSearch] = useState('');

  const filtered = productCategories.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
    c.items.some(item => item.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <PageMotion className="s-section-cream min-h-screen" motionKey={search}>
      {/* Hero */}
      <section className="pt-36 pb-16 px-4 sm:px-6 lg:px-8 s-section-cream">
        <div className="max-w-6xl mx-auto">
          <div className="s-pill mb-6" data-page-reveal="rise">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F45F02]" />
            <span>CORE CATALOGUE</span>
          </div>
          <MotionHeading className="s-heading text-5xl sm:text-7xl lg:text-8xl text-[#1A1208] mb-6">
            OUR PRODUCTS.
          </MotionHeading>
          <p className="text-base sm:text-lg text-[#9A8470] max-w-2xl mb-10" data-page-reveal="rise" style={{ '--page-delay': '140ms' }}>
            6 comprehensive product divisions. All genuine, manufacturer-backed, and available for direct site supply across Odisha.
          </p>

          {/* Search */}
          <div className="relative max-w-xl" data-page-reveal="rise" style={{ '--page-delay': '220ms' }}>
            <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9A8470]" />
            <input
              type="text"
              placeholder="Search products, categories, brands..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-[rgba(30,22,21,0.12)] text-[#1A1208] text-sm placeholder-[#C4B49A] focus:outline-none focus:border-[#F45F02] transition-colors shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-16 s-section-white border-t border-[rgba(30,22,21,0.07)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24" data-page-reveal="rise">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display font-black text-2xl text-[#1A1208] uppercase mb-2">No Results Found</h3>
              <p className="text-sm text-[#9A8470]">Try a different search term.</p>
              <button onClick={() => setSearch('')} className="mt-6 animated-button-ghost btn-sm" data-page-magnetic>
                <span className="circle" />
                <span className="text">Clear Search</span>
                <svg className="arr-1" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <svg className="arr-2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-page-stagger>
              {filtered.map((category, index) => (
                <div key={category.id} data-page-reveal="scale" style={{ '--page-delay': `${(index % 3) * 85}ms` }}>
                  <div className="h-full" data-page-hover>
                    <CategoryCard
                      category={category}
                      onQuoteClick={t => onOpenQuote(t)}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageMotion>
  );
}
