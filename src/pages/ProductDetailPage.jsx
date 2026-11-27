import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  LuArrowUpRight, 
  LuArrowLeft, 
  LuMessageSquare
} from 'react-icons/lu';
import { productCategories, additionalProductCategories, companyInfo } from '../data/companyData';
import { PageMotion, MotionHeading } from '../components/PageMotion';
import PageHero from '../components/PageHero';

export default function ProductDetailPage({ onOpenQuote }) {
  const params = useParams();
  const categoryId = params.id || params.categoryId;
  const category = [...productCategories, ...additionalProductCategories].find(c => c.id === categoryId);

  if (!category) {
    return (
      <PageMotion className="min-h-screen bg-[#F4F6F9] flex items-center justify-center p-6" motionKey={categoryId}>
        <div className="text-center s-card p-12 max-w-md">
          <MotionHeading className="s-heading text-4xl text-[#001134] mb-4">Product range not found</MotionHeading>
          <p className="text-sm text-[#64748b] mb-6" data-page-reveal="rise">The requested product division could not be located.</p>
          <Link to="/products" className="animated-button" data-page-magnetic>
            <span className="circle" />
            <span className="text">Back to All Products</span>
            <svg className="arr-1" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <svg className="arr-2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>
      </PageMotion>
    );
  }

  return (
    <PageMotion className="bg-[#F4F6F9] min-h-screen" motionKey={categoryId}>
      <PageHero
        eyebrow="Our product catalogue"
        title={category.title}
        description={category.shortDesc}
        image={category.image}
        imageAlt={category.title}
      />

      {/* Product details */}
      <section className="px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 text-xs font-['Heebo'] text-[#64748b] hover:text-[#ff571d] transition-colors mb-8"
            data-page-reveal="rise"
          >
            <LuArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all products</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2" data-page-reveal="rise">
                <span className="s-pill">
                  <span className="text-[#ff571d] font-semibold">{category.categoryNumber}</span>
                  <span>Product division</span>
                </span>
                <span className="s-pill-orange text-sm">
                  {category.badge}
                </span>
              </div>

              <MotionHeading as="h2" className="s-heading text-[#001134]">
                About this range
              </MotionHeading>

              {category.highlights && (
                <ul className="product-highlights flex flex-wrap gap-2" aria-label="Featured products" data-page-reveal="rise">
                  {category.highlights.map(item => <li key={item} className="rounded-lg border border-[#ff571d]/25 bg-[#fff0e8] px-4 py-2 text-base font-extrabold text-[#9f300c]">{item}</li>)}
                </ul>
              )}

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal" data-page-reveal="rise" style={{ '--page-delay': '130ms' }}>
                {category.fullDesc}
              </p>

              {/* Brands */}
              {category.brandsAssociated?.length > 0 && (
                <div className="pt-2" data-page-reveal="rise" style={{ '--page-delay': '190ms' }}>
                  <div className="text-sm font-['Heebo'] tracking-normal text-[#64748b] mb-2">
                    Manufacturers &amp; brands
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.brandsAssociated.map(b => (
                      <span key={b} className="s-pill text-xs font-bold font-['Heebo'] bg-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff571d]" />
                        <span>{b}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3 pt-2" data-page-reveal="rise" style={{ '--page-delay': '240ms' }}>
                <button 
                  onClick={() => onOpenQuote(category.title)} 
                  className="page-button"
                  data-page-magnetic
                >
                  <LuMessageSquare aria-hidden="true" />
                  Request a quotation
                </button>
                <a 
                  href={`https://wa.me/${companyInfo.whatsappNumber}?text=Hello%20Shree%20Krishna%20Traders,%20I%20have%20an%20enquiry%20regarding%20${encodeURIComponent(category.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="page-button page-button--outline"
                  data-page-magnetic
                >
                  WhatsApp desk
                </a>
              </div>
            </div>

            {/* Project supply information */}
            <div className="lg:col-span-5" data-page-reveal="right" style={{ '--page-delay': '120ms' }}>
              <div className="s-card p-6 sm:p-8 bg-[#F4F6F9]" data-page-hover>
                <h3 className="text-[#001134] mb-3">Direct site supply</h3>
                <p className="text-[#475569]">BOQ-based procurement and delivery across Odisha and all over India. Share your quantities, specifications and delivery location for a quotation.</p>
                <h4 className="mt-6 mb-2 text-[#001134]">Applications</h4>
                <p className="text-[#475569]">{category.applications}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {category.featured && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-6xl mx-auto">
            <MotionHeading as="h2" className="text-[#001134] mb-8">Screws, bolts &amp; foundation hardware</MotionHeading>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4" data-page-stagger>
              {category.items.map(item => (
                <li key={item} className="border-l-4 border-[#ff571d] bg-[#F4F6F9] px-5 py-4 text-base font-bold text-[#001134] leading-relaxed" data-page-reveal="rise">{item}</li>
              ))}
            </ul>
            <p className="mt-8 text-base leading-relaxed text-[#475569]" data-page-reveal="rise">Share your drawings, BOQ, sizes, grades and quantities for a project-specific quotation and procurement support.</p>
          </div>
        </section>
      )}

      {/* ─── 2. OTHER CORE DIVISIONS ─────────────────────────────── */}
      <section className="py-20 bg-[#F4F6F9] border-t border-[rgba(0,17,52,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="s-pill mb-2" data-page-reveal="rise">Explore more</div>
              <MotionHeading as="h2" className="s-heading text-2xl sm:text-4xl text-[#001134]">
                Other product ranges
              </MotionHeading>
            </div>
            <Link to="/products" className="text-xs font-['Heebo'] font-bold text-[#ff571d] hover:underline flex items-center gap-1" data-page-magnetic>
              <span>View all {productCategories.length} ranges</span>
              <LuArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4" data-page-stagger>
            {productCategories.filter(c => c.id !== category.id).map((c, index) => (
              <div key={c.id} data-page-reveal="rise" style={{ '--page-delay': `${index * 65}ms` }}>
                <Link
                  to={`/products/${c.id}`}
                  className="s-card p-5 group flex flex-col h-full justify-between hover:border-[#ff571d] transition-all bg-white"
                  data-page-hover
                >
                  <div>
                    <div className="text-sm font-['Heebo'] font-semibold text-[#ff571d] mb-1">
                      {c.categoryNumber}
                    </div>
                    <div className="text-xs font-bold text-[#001134] group-hover:text-[#ff571d] transition-colors tracking-tight line-clamp-2">
                      {c.title}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm font-['Heebo'] text-[#64748b]">
                    <span>Explore</span>
                    <LuArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

    </PageMotion>
  );
}
