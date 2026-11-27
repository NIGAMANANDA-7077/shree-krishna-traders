import React from 'react';
import { Link } from 'react-router-dom';
import { LuArrowUpRight, LuShieldCheck } from 'react-icons/lu';
import { companyInfo, companyValues } from '../data/companyData';
import CompanyIntroduction from '../components/CompanyIntroduction';
import { MotionHeading, PageMotion } from '../components/PageMotion';
import PageHero from '../components/PageHero';

export default function AboutPage() {
  return (
    <PageMotion className="min-h-screen relative bg-[#F4F6F9]">
      <PageHero
        eyebrow="About Shree Krishna Traders"
        title={companyInfo.headline}
        image="/images/products/foundation-fabrication.jpg"
        imageAlt="Industrial hardware and materials for project supply"
      />

      <section className="px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div data-page-reveal="rise" className="max-w-4xl mb-12">
            <div className="space-y-4 font-['Heebo'] text-sm sm:text-base font-normal text-[#475569] leading-relaxed">
              <CompanyIntroduction />
            </div>

              <div className="flex flex-wrap gap-3 pt-6">
                <Link to="/products" data-page-magnetic className="page-button">View products</Link>
                <Link to="/contact" data-page-magnetic className="page-button page-button--outline">Contact us</Link>
              </div>
          </div>

          {/* 3-Column Structured Breakdown from Official Business Card */}
          <div data-page-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box 1: Deals In */}
            <div data-page-reveal="rise">
              <div data-page-hover className="s-card h-full p-6 bg-white">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#ff571d]" />
                  <h3 className="text-xs font-['Heebo'] font-bold tracking-normal text-[#475569]">
                    What we supply
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {(companyInfo.cardDeals || [
                    "Hand Tools & Power Tools",
                    "Accessories & Welding Machines",
                    "Construction Chemicals",
                    "Anchor Fasteners",
                    "Water Proofing Solutions"
                  ]).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-base font-normal text-[#001134]">
                      <span className="text-[#ff571d] font-['Heebo'] mt-0.5">›</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Box 2: Brands Available */}
            <div data-page-reveal="rise">
              <div data-page-hover className="s-card h-full p-6 bg-white">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#ff571d]" />
                  <h3 className="text-xs font-['Heebo'] font-bold tracking-normal text-[#475569]">
                    Brands available
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {companyInfo.cardBrands.map(brand => (
                    <span
                      key={brand}
                      className="px-3 py-1.5 rounded-lg bg-[rgba(0,17,52,0.03)] border border-[rgba(0,17,52,0.1)] font-['Heebo'] text-xs font-normal text-[#475569] hover:border-[#ff571d] hover:text-[#ff571d] transition-colors"
                    >
                      {brand}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-[rgba(0,17,52,0.07)]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff571d]" />
                    <h4 className="text-sm font-['Heebo'] font-bold tracking-normal text-[#475569]">
                      Hardware items
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(companyInfo.cardHardware || ["Clamps", "GI Wire", "Nails"]).map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-[#001134]/5 text-xs font-semibold text-[#001134]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Box 3: Quick Desk & Verified Location */}
            <div data-page-reveal="rise">
              <div data-page-hover className="s-card h-full p-6 bg-white">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#ff571d]" />
                  <h3 className="text-xs font-['Heebo'] font-bold tracking-normal text-[#475569]">
                    Contact our team
                  </h3>
                </div>
                <div className="space-y-3.5 text-xs sm:text-sm">
                  <div>
                    <div className="text-sm font-['Heebo'] text-[#64748b] mb-0.5">Order &amp; Inquiry Phones</div>
                    <div className="font-['Heebo'] font-bold text-[#001134] space-x-2">
                      <a href="tel:+919437564007" className="hover:text-[#ff571d] transition-colors">9437564007</a>
                      <span className="text-[#64748b]">/</span>
                      <a href="tel:+917008585258" className="hover:text-[#ff571d] transition-colors">7008585258</a>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-['Heebo'] text-[#64748b] mb-0.5">Email Desk</div>
                    <a href={`mailto:${companyInfo.email}`} className="font-['Heebo'] font-bold text-[#001134] hover:text-[#ff571d] transition-colors break-all">
                      {companyInfo.email}
                    </a>
                  </div>

                  <div>
                    <div className="text-sm font-['Heebo'] text-[#64748b] mb-0.5">Registered Location</div>
                    <p className="text-[#475569] font-medium leading-relaxed">
                      Rajendranagar, Madhupatna, Cuttack – 753010 (Odisha)
                    </p>
                  </div>

                  <div className="pt-2">
                    <a
                      href={companyInfo.googleMapsDirectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-page-magnetic
                      className="inline-flex items-center gap-1.5 text-xs font-['Heebo'] font-bold text-[#ff571d] hover:underline"
                    >
                      <span>View Map Directions</span>
                      <LuArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ─── 3. COMPANY VALUES ─── */}
      <section className="about-values relative z-20 py-24 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <MotionHeading as="h2" className="font-['Heebo'] font-semibold text-3xl sm:text-4xl text-[#001134]">
              What defines us
            </MotionHeading>
          </div>
          <div data-page-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {companyValues.map((val, i) => (
              <div key={i} data-page-reveal="rise">
                <div data-page-hover className="about-values__card s-card h-full p-7 group">
                  <div className="about-values__icon w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors">
                    <LuShieldCheck className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <h3 className="font-['Heebo'] text-base font-semibold text-[#001134] group-hover:text-[#ff571d] transition-colors mb-2.5">
                    {val.title}
                  </h3>
                  <p className="font-['Heebo'] text-sm font-normal text-[#475569] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
