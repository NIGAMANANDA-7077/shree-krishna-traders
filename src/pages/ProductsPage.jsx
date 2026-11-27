import React, { useState } from 'react';
import { LuSearch } from 'react-icons/lu';
import { productCategories } from '../data/companyData';
import CategoryCard from '../components/CategoryCard';
import { PageMotion } from '../components/PageMotion';
import PageHero from '../components/PageHero';

export default function ProductsPage({ onOpenQuote }) {
  const [search, setSearch] = useState('');
  const searchTerm = search.trim().toLowerCase();

  const filtered = productCategories.filter(c =>
    c.title.toLowerCase().includes(searchTerm) ||
    c.shortDesc.toLowerCase().includes(searchTerm) ||
    c.items.some(item => item.toLowerCase().includes(searchTerm)) ||
    c.brandsAssociated?.some(brand => brand.toLowerCase().includes(searchTerm))
  );

  return (
    <PageMotion className="bg-[#F4F6F9] min-h-screen" motionKey={search}>
      <PageHero
        eyebrow="Our product catalogue"
        title="Our products"
        image="/images/products/Industrial fastener 1.jpeg"
        imageAlt="Industrial fasteners available from Shree Krishna Traders"
      />

      <section className="inner-page__toolbar px-4 sm:px-6 lg:px-8 bg-[#F4F6F9]">
        <div className="max-w-6xl mx-auto">
          {/* Search */}
          <div className="relative max-w-xl" data-page-reveal="rise" style={{ '--page-delay': '220ms' }}>
            <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
            <input
              type="text"
              aria-label="Search products, categories or brands"
              placeholder="Search products or brands..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white border border-[rgba(0,17,52,0.12)] text-[#001134] text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] transition-colors shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-16 s-section-white border-t border-[rgba(0,17,52,0.07)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24" data-page-reveal="rise">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-semibold text-[#001134] mb-2">No results found</h3>
              <p className="text-sm text-[#64748b]">Try a different search term.</p>
              <button onClick={() => setSearch('')} className="mt-6 page-button page-button--outline" data-page-magnetic>
                Clear search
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
