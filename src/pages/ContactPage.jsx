import React from 'react';
import { LuPhone, LuMail, LuMapPin, LuClock, LuMessageSquare, LuArrowUpRight } from 'react-icons/lu';
import { companyInfo } from '../data/companyData';
import QuotationForm from '../components/QuotationForm';
import { MotionHeading, PageMotion } from '../components/PageMotion';
import PageHero from '../components/PageHero';

export default function ContactPage() {
  return (
    <PageMotion className="bg-[#F4F6F9] min-h-screen">
      <PageHero
        eyebrow="Get in touch"
        title="Contact us"
        description="Speak with our Cuttack team about products, BOQ analysis, quotations and material supply across Odisha and all over India."
      >
        <a href={`tel:${companyInfo.primaryPhone.replace(/\s+/g, '')}`} className="page-button"><LuPhone aria-hidden="true" />{companyInfo.primaryPhone}</a>
      </PageHero>

      {/* Contact Details + Form */}
      <section className="py-16 s-section-white border-t border-[rgba(0,17,52,0.07)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Cards */}
            <div data-page-stagger className="lg:col-span-5 space-y-4">
              <MotionHeading as="h2" className="text-[#001134] mb-6">
                Reach us directly
              </MotionHeading>

              <div data-page-reveal="left">
                <a href={companyInfo.whatsappLink} target="_blank" rel="noopener noreferrer"
                  data-page-hover className="s-card p-6 flex items-center gap-4 group block">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all shrink-0">
                    <LuMessageSquare className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <div className="text-sm font-['Heebo'] text-[#64748b] tracking-normal mb-0.5">WhatsApp (Fastest Response)</div>
                    <div className="font-bold text-[#001134] group-hover:text-emerald-500 font-['Heebo'] transition-colors">+91 9437564007</div>
                  </div>
                  <LuArrowUpRight className="w-4 h-4 text-[#64748b] ml-auto group-hover:text-emerald-500 transition-colors" />
                </a>
              </div>

              {companyInfo.phones.map(p => (
                <div key={p.number} data-page-reveal="left">
                  <a href={`tel:${p.clean}`}
                    data-page-hover className="s-card p-6 flex items-center gap-4 group block">
                    <div className="w-12 h-12 rounded-2xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.08)] flex items-center justify-center text-[#ff571d] group-hover:bg-[#ff571d] group-hover:text-white transition-all shrink-0">
                      <LuPhone className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      {p.label && (
                        <div className="text-sm font-['Heebo'] text-[#64748b] tracking-normal mb-0.5">{p.label}</div>
                      )}
                      <div className="font-bold text-[#001134] group-hover:text-[#ff571d] font-['Heebo'] transition-colors">{p.number}</div>
                    </div>
                  </a>
                </div>
              ))}

              <div data-page-reveal="left">
                <a href={`mailto:${companyInfo.email}`}
                  data-page-hover className="s-card p-6 flex items-center gap-4 group block">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.08)] flex items-center justify-center text-[#ff571d] group-hover:bg-[#ff571d] group-hover:text-white transition-all shrink-0">
                    <LuMail className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-['Heebo'] text-[#64748b] tracking-normal mb-0.5">Email</div>
                    <div className="font-bold text-[#001134] group-hover:text-[#ff571d] font-['Heebo'] transition-colors text-sm break-all">{companyInfo.email}</div>
                  </div>
                </a>
              </div>

              <div data-page-reveal="rise" className="s-card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.08)] flex items-center justify-center text-[#ff571d] shrink-0">
                    <LuMapPin className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <div className="text-sm font-['Heebo'] text-[#64748b] tracking-normal mb-1">Our Address</div>
                    <p className="text-sm text-[#001134] leading-relaxed">{companyInfo.address.full}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <LuClock className="w-3.5 h-3.5 text-[#64748b]" />
                      <p className="text-sm text-[#64748b]">{companyInfo.timings}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Registration */}
              <div data-page-reveal="rise" className="s-card p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-['Heebo']">
                  <div>
                    <div className="text-sm text-[#64748b] mb-0.5">GSTIN</div>
                    <div className="break-all font-medium text-[#001134]">{companyInfo.gstin}</div>
                  </div>
                  <div>
                    <div className="text-sm text-[#64748b] mb-0.5">UDYAM</div>
                    <div className="break-all font-medium text-[#001134] text-sm">{companyInfo.udyam}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Quotation Form */}
            <div data-page-reveal="right" style={{ '--page-delay': '100ms' }} className="lg:col-span-7">
              <QuotationForm />
            </div>
          </div>
        </div>
      </section>

      {/* ─── GOOGLE MAPS SECTION ───────────────────────────────── */}
      <section className="py-20 bg-[#F4F6F9] border-t border-[rgba(0,17,52,0.08)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div data-page-reveal="rise" className="s-pill mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff571d] animate-pulse" />
                <span>Visit our Cuttack office</span>
              </div>
              <MotionHeading as="h2" className="text-[#001134]">
                Find us in Cuttack
              </MotionHeading>
            </div>

            <div data-page-reveal="rise" className="flex flex-wrap gap-3 shrink-0">
              <a
                href={companyInfo.googleMapsDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                data-page-magnetic
                className="cssbuttons-io btn-sm text-xs"
              >
                <span>
                  <LuMapPin className="w-4 h-4 mr-1.5 stroke-[2]" />
                  Open in Google Maps
                  <LuArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </a>
              <a
                href={`tel:${companyInfo.primaryPhone}`}
                data-page-magnetic
                className="btn-bubbles btn-sm text-xs"
              >
                <span /><span /><span /><span /><span />
                <span>
                  <LuPhone className="w-4 h-4 text-[#ff571d]" />
                  Call for Directions
                </span>
              </a>
            </div>
          </div>

          {/* Map Frame Card */}
          <div data-page-reveal="scale" className="s-card p-3 sm:p-4 overflow-hidden">
            {/* Top Bar inside card */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 mb-2 rounded-2xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.06)] text-xs font-['Heebo'] text-[#475569]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="font-medium text-[#001134]">Shree Krishna Traders</span>
                <span className="hidden sm:inline text-[#64748b]">· Rajendra Nagar, Madhupatna, Cuttack - 753010</span>
              </div>
              <div className="text-sm text-[#64748b]">
                GPS: <span className="font-bold text-[#001134]">20°26'59.8"N 85°53'57.7"E</span>
              </div>
            </div>

            {/* Google Maps iFrame */}
            <div className="relative w-full h-[380px] sm:h-[480px] lg:h-[520px] rounded-2xl overflow-hidden bg-[#EDF1F7] border border-[rgba(0,17,52,0.08)]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3738.3711554761926!2d85.8967780752409!3d20.449943481058515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDI2JzU5LjgiTiA4NcKwNTMnNTcuNyJF!5e0!3m2!1sen!2sin!4v1792602735098!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="Shree Krishna Traders Location, Cuttack"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
