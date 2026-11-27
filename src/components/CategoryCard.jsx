import React from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight, LuMessageSquare } from 'react-icons/lu';
import { useInView } from '../hooks/useInView';

export default function CategoryCard({ category, onQuoteClick }) {
  const [ref, inView] = useInView({ threshold: 0.15 });
  return (
    <div
      ref={ref}
      className={`category-card group overflow-hidden flex flex-col h-full reveal-scale ${inView ? 'visible' : ''} bg-white border rounded-sm transition-all duration-300 ${category.featured ? 'border-[#ff571d] ring-1 ring-[#ff571d]/20' : 'border-[#E2E8F0]'}`}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = '#ff571d';
        e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,17,52,0.12)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = category.featured ? '#ff571d' : '#E2E8F0';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Image — navy strip header with product image, navy overlay on hover */}
      <div className="relative h-48 overflow-hidden bg-[#001134]">
        <img
          src={category.image}
          alt={category.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/images/products/Industrial fastener 1.jpeg';
          }}
        />
        {/* Navy overlay on hover */}
        <div className="absolute inset-0 bg-[#001134]/0 group-hover:bg-[#001134]/40 transition-all duration-500 pointer-events-none" />
        {/* Badge */}
        <div className="absolute top-3 left-3 z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#E2E8F0]">
            <span className="text-[#ff571d] font-['Oswald'] font-bold text-xs">{category.categoryNumber}</span>
            <span className="w-1 h-1 rounded-full bg-[#001134]/30" />
            <span className="font-['Raleway'] font-bold text-[10px] uppercase tracking-wider text-[#001134]">{category.badge}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="category-card__title font-['Oswald'] font-bold uppercase text-xl text-[#001134] mb-2 leading-snug">
          {category.title}
        </h3>
        {category.highlights && (
          <ul className="product-highlights flex flex-wrap gap-2 mb-3" aria-label="Featured products">
            {category.highlights.map(item => <li key={item} className="rounded bg-[#fff0e8] px-2.5 py-1 text-sm font-extrabold text-[#9f300c]">{item}</li>)}
          </ul>
        )}
        <p className="font-['Arial'] font-normal normal-case tracking-normal text-sm text-[#64748b] leading-relaxed flex-1 mb-4">
          {category.shortDesc}
        </p>

        {/* Brands */}
        {category.brandsAssociated?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {category.brandsAssociated.map(b => (
              <span key={b} className="category-card__brand text-[9px] font-['Heebo'] font-bold uppercase px-2.5 py-1 bg-[#F4F6F9] text-[#334155] border border-[#E2E8F0]">
                {b}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2 mt-auto pt-4 border-t border-[#E2E8F0]">
          <Link
            to={`/products/${category.id}`}
            className="font-['Oswald'] font-semibold text-sm uppercase text-[#ff571d] hover:text-[#001134] flex items-center gap-1 transition-colors flex-1"
          >
            Explore
            <LuArrowUpRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => onQuoteClick(category.title)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#001134] text-white font-['Oswald'] font-semibold text-sm uppercase tracking-wide hover:bg-[#ff571d] transition-colors"
          >
            <LuMessageSquare className="w-3.5 h-3.5" />
            Enquire
          </button>
        </div>
      </div>
    </div>
  );
}
