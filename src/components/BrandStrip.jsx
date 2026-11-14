import React from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight } from 'react-icons/lu';
import { brands } from '../data/companyData';

export default function BrandStrip({ showFullGrid = false }) {
  return (
    <section className="w-full border-y border-[#E2E8F0] bg-white py-8 font-['Arial']" aria-label="Brands we supply">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[#001134]">Brands We Supply</h2>
          <Link to="/brands" className="inline-flex items-center gap-1 text-sm text-[#ff571d] hover:underline">
            View All Brands <LuArrowUpRight aria-hidden="true" className="w-4 h-4" />
          </Link>
        </div>
        <div className={'grid grid-cols-2 sm:grid-cols-4 gap-4 ' + (showFullGrid ? 'lg:grid-cols-4' : 'lg:grid-cols-8')}>
          {brands.map(brand => (
            <a
              key={brand.name}
              href={brand.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={'Visit ' + brand.name + ' official website (opens in a new tab)'}
              className="flex flex-col rounded border border-[#E2E8F0] p-4 text-left hover:border-[#ff571d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff571d]"
            >
              <span className="text-sm font-semibold text-[#001134]">{brand.name}</span>
              {showFullGrid && <p className="mt-3 text-sm leading-relaxed text-[#64748b]">{brand.description}</p>}
              <span className="mt-3 inline-flex items-center gap-1 text-xs text-[#ff571d]">
                Official Website <LuArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
