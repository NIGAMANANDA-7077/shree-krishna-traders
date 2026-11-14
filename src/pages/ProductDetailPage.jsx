import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  LuArrowUpRight, 
  LuArrowLeft, 
  LuMessageSquare
} from 'react-icons/lu';
import { productCategories, additionalProductCategories, companyInfo } from '../data/companyData';
import { PageMotion, MotionHeading } from '../components/PageMotion';

export default function ProductDetailPage({ onOpenQuote }) {
  const params = useParams();
  const categoryId = params.id || params.categoryId;
  const category = [...productCategories, ...additionalProductCategories].find(c => c.id === categoryId);

  if (!category) {
    return (
      <PageMotion className="min-h-screen s-section-cream flex items-center justify-center p-6" motionKey={categoryId}>
        <div className="text-center s-card p-12 max-w-md">
          <MotionHeading className="s-heading text-4xl text-[#1A1208] mb-4">CATEGORY NOT FOUND</MotionHeading>
          <p className="text-sm text-[#9A8470] mb-6" data-page-reveal="rise">The requested product division could not be located.</p>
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
    <PageMotion className="s-section-cream min-h-screen" motionKey={categoryId}>
      
      {/* ─── 1. HERO SECTION ─────────────────────────────────────── */}
      <section className="pt-36 sm:pt-44 pb-16 px-4 sm:px-6 lg:px-8 s-section-cream">
        <div className="max-w-6xl mx-auto">
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 text-xs font-mono text-[#9A8470] hover:text-[#F45F02] transition-colors mb-8"
            data-page-reveal="rise"
          >
            <LuArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Core Catalogue</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2" data-page-reveal="rise">
                <span className="s-pill">
                  <span className="text-[#F45F02] font-black">{category.categoryNumber}</span>
                  <span>DIVISION</span>
                </span>
                <span className="s-pill-orange text-[10px]">
                  {category.badge}
                </span>
              </div>

              <MotionHeading className="s-heading text-4xl sm:text-6xl lg:text-7xl text-[#1A1208] leading-[0.95] tracking-tight">
                {category.title.toUpperCase()}
              </MotionHeading>

              <p className="text-base sm:text-lg text-[#52432E] leading-relaxed font-normal" data-page-reveal="rise" style={{ '--page-delay': '130ms' }}>
                {category.fullDesc}
              </p>

              {/* Brands */}
              {category.brandsAssociated?.length > 0 && (
                <div className="pt-2" data-page-reveal="rise" style={{ '--page-delay': '190ms' }}>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#9A8470] mb-2">
                    Authorized Manufacturers &amp; Partners:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.brandsAssociated.map(b => (
                      <span key={b} className="s-pill text-xs font-bold font-mono bg-white">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F45F02]" />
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
                  className="cssbuttons-io"
                  data-page-magnetic
                >
                  <span>
                    <LuMessageSquare className="w-4 h-4 mr-1.5" />
                    Enquire For Quotation
                  </span>
                </button>
                <a 
                  href={`https://wa.me/${companyInfo.whatsappNumber}?text=Hello%20Shree%20Krishna%20Traders,%20I%20have%20an%20enquiry%20regarding%20${encodeURIComponent(category.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animated-button-ghost"
                  data-page-magnetic
                >
                  <span className="circle" />
                  <span className="text">WhatsApp Desk</span>
                  <svg className="arr-1" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <svg className="arr-2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </a>
              </div>
            </div>

            {/* Right High-Resolution Hero Visual */}
            <div className="lg:col-span-5" data-page-reveal="right" style={{ '--page-delay': '120ms' }}>
              <div className="relative rounded-[2rem] overflow-hidden border border-[rgba(30,22,21,0.12)] shadow-[0_20px_60px_-15px_rgba(30,22,21,0.15)] bg-[#F5EDD8] group">
                <div className="h-[340px] sm:h-[420px] w-full relative">
                  <img 
                    src={category.image} 
                    alt={category.title} 
                    data-page-parallax="18"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FFF7EC]/70 via-transparent to-transparent" />

                  {/* Corner Badge */}
                  <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-[rgba(30,22,21,0.1)] shadow-sm">
                    <div className="text-[10px] font-mono text-[#F45F02] font-bold uppercase tracking-wider">
                      DIRECT SITE DISPATCH
                    </div>
                    <div className="text-xs text-[#52432E] mt-0.5">
                      Supplied to exact project BOQ specifications across Odisha.
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── 2. OTHER CORE DIVISIONS ─────────────────────────────── */}
      <section className="py-20 s-section-sand border-t border-[rgba(30,22,21,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="s-pill mb-2" data-page-reveal="rise">EXPLORE MORE</div>
              <MotionHeading as="h2" className="s-heading text-2xl sm:text-4xl text-[#1A1208]">
                OTHER PRODUCT DIVISIONS.
              </MotionHeading>
            </div>
            <Link to="/products" className="text-xs font-mono font-bold text-[#F45F02] hover:underline flex items-center gap-1" data-page-magnetic>
              <span>View All 6 Divisions</span>
              <LuArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4" data-page-stagger>
            {productCategories.filter(c => c.id !== category.id).map((c, index) => (
              <div key={c.id} data-page-reveal="rise" style={{ '--page-delay': `${index * 65}ms` }}>
                <Link
                  to={`/products/${c.id}`}
                  className="s-card p-5 group flex flex-col h-full justify-between hover:border-[#F45F02] transition-all bg-white"
                  data-page-hover
                >
                  <div>
                    <div className="text-[10px] font-mono font-black text-[#F45F02] mb-1">
                      {c.categoryNumber}
                    </div>
                    <div className="text-xs font-bold text-[#1A1208] group-hover:text-[#F45F02] transition-colors uppercase tracking-tight line-clamp-2">
                      {c.title}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-[#9A8470]">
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
