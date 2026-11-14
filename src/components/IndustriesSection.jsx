import React from 'react';
import { industriesServed } from '../data/companyData';
import { useInView } from '../hooks/useInView';

export default function IndustriesSection() {
  const [ref, inView] = useInView({ threshold: 0.08 });
  return (
    <section className="py-24 bg-white border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="mb-16 max-w-3xl">
          <div className={`flex items-center gap-3 mb-4 reveal d1 ${inView ? 'visible' : ''}`}>
            <span className="block w-8 h-[3px] bg-[#ff571d]" />
            <span className="font-['Raleway'] font-bold text-xs uppercase tracking-[0.15em] text-[#ff571d]">
              INDUSTRIES WE SERVE
            </span>
          </div>
          <h2 className={`font-['Oswald'] font-bold uppercase text-4xl sm:text-6xl text-[#001134] leading-[0.95] reveal d2 ${inView ? 'visible' : ''}`}>
            ACROSS EVERY INDUSTRIAL SECTOR.
          </h2>
          <p className={`mt-4 font-['Arial'] font-normal text-base text-[#64748b] leading-relaxed reveal d3 ${inView ? 'visible' : ''}`}>
            We supply tools, fasteners and materials to different industries in Odisha and Eastern India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {industriesServed.map((industry, i) => (
            <div
              key={i}
              className={`bg-white border border-[#E2E8F0] rounded-sm p-5 hover:border-[#ff571d] hover:shadow-[0_8px_24px_rgba(0,17,52,0.08)] transition-all duration-300 group reveal d${Math.min((i % 4) + 1, 6)} ${inView ? 'visible' : ''}`}
            >
              <div className="flex items-start gap-3">
                <span className="text-xs font-['Oswald'] font-bold text-[#ff571d] mt-0.5 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-['Oswald'] font-bold text-base text-[#001134] uppercase tracking-wide mb-1.5 group-hover:text-[#ff571d] transition-colors">
                    {industry.name}
                  </h3>
                  <p className="font-['Arial'] font-normal normal-case tracking-normal text-xs text-[#64748b] leading-relaxed">{industry.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
