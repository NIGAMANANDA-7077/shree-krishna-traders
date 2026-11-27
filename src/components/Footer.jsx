import React from 'react';
import { Link } from 'react-router-dom';
import { LuPhone, LuMail, LuMapPin, LuArrowUpRight, LuMessageSquare } from 'react-icons/lu';
import { companyInfo, productCategories, services } from '../data/companyData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-20">

      {/* Compact footer for phones; the full directory stays on larger screens. */}
      <div className="md:hidden bg-[#001134] border-t border-white/10">
        <div className="max-w-md mx-auto px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              aria-label="Shree Krishna Traders home"
              className="inline-flex h-16 w-16 items-center justify-center rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff571d]"
            >
              <img
                src="/images/logo/skt-monogram-emblem.png"
                alt=""
                width="56"
                height="56"
                className="h-14 w-14 object-contain"
              />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-1.5 px-2 font-['Heebo'] text-xs font-medium text-[#cbd5e1] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff571d]"
            >
              Contact <LuArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-3 text-sm font-semibold leading-relaxed text-[#ffad8d]">{companyInfo.supplyStatement}</p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={companyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp (opens in a new tab)"
              className="inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg bg-[#ff571d] px-3 font-['Heebo'] text-sm font-semibold text-[#001134] transition-colors hover:bg-[#ff743f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <LuMessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" /> WhatsApp
            </a>
            <a
              href={`tel:${companyInfo.primaryPhone.replace(/\s+/g, '')}`}
              aria-label={`Call Shree Krishna Traders at ${companyInfo.primaryPhone}`}
              className="inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-3 font-['Heebo'] text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff571d]"
            >
              <LuPhone className="h-4 w-4 shrink-0" aria-hidden="true" /> Call
            </a>
          </div>

          <p className="mt-3 text-center font-['Heebo'] text-[11px] leading-4 text-[#94a3b8]">
            © {year} Shree Krishna Traders
          </p>
        </div>
      </div>

      {/* Pre-Footer CTA Strip (Flame Orange #ff571d) */}
      <div style={{background: '#ff571d'}} className="hidden md:block py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-center">
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={companyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#ff571d] px-7 py-3.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#001134] hover:text-white transition-all shadow-md"
            >
              <LuMessageSquare className="w-4 h-4" /> WhatsApp Us
            </a>
            <a
              href={`tel:${companyInfo.primaryPhone}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-7 py-3.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-white hover:text-[#ff571d] transition-all"
            >
              <LuPhone className="w-4 h-4" /> {companyInfo.primaryPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Dark Footer (Deep Industrial Midnight Navy #001134) */}
      <div style={{background: '#001134'}} className="site-footer__desktop hidden md:block">
        <div className="site-footer__grid max-w-7xl mx-auto px-6 lg:px-12 py-12 xl:py-14">

          {/* Brand Column */}
          <div className="space-y-5">
            <Link to="/" className="flex min-h-12 items-center gap-3 group">
              <img
                src="/images/logo/skt-monogram-emblem.png"
                alt="Shree Krishna Traders Monogram Logo"
                width="72"
                height="72"
                className="w-[72px] h-[72px] object-contain group-hover:scale-105 transition-transform shrink-0"
              />
              <div>
                <div className="font-['Oswald'] font-bold text-lg text-white uppercase tracking-wide leading-tight group-hover:text-[#ff571d] transition-colors">
                  SHREE KRISHNA<br/>TRADERS
                </div>
              </div>
            </Link>
            <p className="font-['Heebo'] text-xs text-[#ff571d] font-bold uppercase tracking-wider border-l-2 border-[#ff571d] pl-3">
              We are here to serve you there
            </p>
            <p className="font-['Heebo'] text-sm text-[#94a3b8] leading-relaxed">
              {companyInfo.supplyStatement} Based in Madhupatna, Cuttack, with BOQ analysis and procurement support for your projects.
            </p>
            <div className="space-y-1.5 font-['Heebo'] text-xs text-[#64748b]">
              <div><span className="text-[#94a3b8] font-medium">GSTIN: </span><span className="text-white font-mono">{companyInfo.gstin}</span></div>
              <div><span className="text-[#94a3b8] font-medium">UDYAM: </span><span className="text-white font-mono">{companyInfo.udyam}</span></div>
              <div><span className="text-[#94a3b8] font-medium">Proprietor: </span><span className="text-white">{companyInfo.proprietor}</span></div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="site-footer__heading font-['Oswald'] font-semibold text-sm text-white uppercase tracking-widest">
              Products
            </h4>
            <ul className="site-footer__links">
              {productCategories.slice(0, 7).map(c => (
                <li key={c.id}>
                  <Link
                    to={`/products/${c.id}`}
                    className="font-['Heebo'] text-sm text-[#94a3b8] hover:text-[#ff571d] transition-colors block leading-relaxed"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="font-['Heebo'] text-xs text-[#ff571d] hover:underline font-bold flex items-center gap-1 mt-2"
                >
                  View All Catalogue <LuArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Services */}
          <div>
            <h4 className="site-footer__heading font-['Oswald'] font-semibold text-sm text-white uppercase tracking-widest">
              Services &amp; Links
            </h4>
            <ul className="site-footer__links">
              {services.map(s => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="font-['Heebo'] text-sm text-[#94a3b8] hover:text-[#ff571d] transition-colors block leading-relaxed"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-white/5 space-y-2">
                <Link to="/about" className="block font-['Heebo'] text-sm text-[#64748b] hover:text-white transition-colors">About Shree Krishna Traders</Link>
                <Link to="/brands" className="block font-['Heebo'] text-sm text-[#64748b] hover:text-white transition-colors">Brands</Link>
                <Link to="/gallery" className="block font-['Heebo'] text-sm text-[#64748b] hover:text-white transition-colors">Project Supply Gallery</Link>
                <Link to="/contact" className="block font-['Heebo'] text-sm text-[#64748b] hover:text-white transition-colors">Contact Technical Desk</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="site-footer__heading font-['Oswald'] font-semibold text-sm text-white uppercase tracking-widest">
              Our Location
            </h4>
            <div className="site-footer__contact space-y-4">
              <a
                href={companyInfo.googleMapsDirectLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <LuMapPin className="w-4 h-4 text-[#ff571d] shrink-0 mt-1" />
                <div>
                  <p className="font-['Heebo'] text-sm text-[#94a3b8] group-hover:text-[#ff571d] transition-colors leading-relaxed">
                    {companyInfo.address.full}
                  </p>
                  <span className="font-['Heebo'] text-xs text-[#ff571d] mt-1 inline-block">
                    Open in Google Maps →
                  </span>
                </div>
              </a>
              {companyInfo.phones.map(p => (
                <a key={p.number} href={`tel:${p.clean}`} className="flex items-center gap-3 group">
                  <LuPhone className="w-4 h-4 text-[#ff571d] shrink-0" />
                  <div>
                    {p.label && (
                      <div className="font-['Heebo'] text-[10px] text-[#64748b] uppercase tracking-wide">{p.label}</div>
                    )}
                    <div className="font-['Heebo'] text-sm text-[#94a3b8] group-hover:text-[#ff571d] transition-colors font-mono">{p.number}</div>
                  </div>
                </a>
              ))}
              <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 group">
                <LuMail className="w-4 h-4 text-[#ff571d] shrink-0" />
                <div className="site-footer__email font-['Heebo'] text-sm text-[#94a3b8] group-hover:text-[#ff571d] transition-colors">
                  {companyInfo.email}
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-6">
          <div className="site-footer__bottom max-w-7xl mx-auto px-6 lg:px-12 text-xs font-['Heebo'] text-[#64748b]">
            <span>© {year} Shree Krishna Traders. All rights reserved. Madhupatna, Cuttack – 753010, Odisha, India.</span>
            <span className="site-footer__hours text-[#ff571d] font-medium">{companyInfo.timings}</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
