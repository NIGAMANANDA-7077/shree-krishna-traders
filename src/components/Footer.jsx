import React from 'react';
import { Link } from 'react-router-dom';
import { LuPhone, LuMail, LuMapPin, LuArrowUpRight, LuMessageSquare } from 'react-icons/lu';
import { companyInfo, productCategories, services } from '../data/companyData';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-20">

      {/* Pre-Footer CTA Strip (Flame Orange #ff571d) */}
      <div style={{background: '#ff571d'}} className="py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-['Raleway'] font-bold text-xs uppercase tracking-[0.15em] text-white/80 mb-2">
              READY TO PARTNER?
            </p>
            <h2 className="font-['Oswald'] font-bold text-3xl lg:text-4xl text-white uppercase leading-tight">
              ODISHA'S MOST DEPENDABLE<br className="hidden lg:block" /> INDUSTRIAL SUPPLY PARTNER — CALL US TODAY.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={companyInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#ff571d] px-7 py-3.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#001134] hover:text-white transition-all shadow-md"
            >
              <LuMessageSquare className="w-4 h-4" /> WhatsApp Us
            </a>
            <a
              href={`tel:${companyInfo.primaryPhone}`}
              className="inline-flex items-center gap-2 border-2 border-white text-white px-7 py-3.5 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-white hover:text-[#ff571d] transition-all"
            >
              <LuPhone className="w-4 h-4" /> {companyInfo.primaryPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Dark Footer (Deep Industrial Midnight Navy #001134) */}
      <div style={{background: '#001134'}}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand Column */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/images/logo/skt-monogram-emblem.png"
                alt="Shree Krishna Traders Monogram Logo"
                className="w-12 h-12 object-contain group-hover:scale-105 transition-transform shrink-0"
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
              Industrial supply and trading company based in Madhupatna, Cuttack — serving infrastructure, fabrication, and construction across Odisha.
            </p>
            <div className="space-y-1.5 font-['Heebo'] text-xs text-[#64748b]">
              <div><span className="text-[#94a3b8] font-medium">GSTIN: </span><span className="text-white font-mono">{companyInfo.gstin}</span></div>
              <div><span className="text-[#94a3b8] font-medium">UDYAM: </span><span className="text-white font-mono">{companyInfo.udyam}</span></div>
              <div><span className="text-[#94a3b8] font-medium">Proprietor: </span><span className="text-white">{companyInfo.proprietor}</span></div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-['Oswald'] font-semibold text-sm text-white uppercase tracking-widest mb-5 pb-3 border-b border-white/10">
              Products
            </h4>
            <ul className="space-y-2.5">
              {productCategories.slice(0, 7).map(c => (
                <li key={c.id}>
                  <Link
                    to={`/products/${c.id}`}
                    className="font-['Heebo'] text-sm text-[#94a3b8] hover:text-[#ff571d] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff571d] opacity-0 group-hover:opacity-100 transition-opacity" />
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
            <h4 className="font-['Oswald'] font-semibold text-sm text-white uppercase tracking-widest mb-5 pb-3 border-b border-white/10">
              Services &amp; Links
            </h4>
            <ul className="space-y-2.5">
              {services.map(s => (
                <li key={s.id}>
                  <Link
                    to="/services"
                    className="font-['Heebo'] text-sm text-[#94a3b8] hover:text-[#ff571d] transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff571d] opacity-0 group-hover:opacity-100 transition-opacity" />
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
            <h4 className="font-['Oswald'] font-semibold text-sm text-white uppercase tracking-widest mb-5 pb-3 border-b border-white/10">
              Cuttack Warehouse
            </h4>
            <div className="space-y-4">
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
                    <div className="font-['Heebo'] text-[10px] text-[#64748b] uppercase tracking-wide">{p.label}</div>
                    <div className="font-['Heebo'] text-sm text-[#94a3b8] group-hover:text-[#ff571d] transition-colors font-mono">{p.number}</div>
                  </div>
                </a>
              ))}
              <a href={`mailto:${companyInfo.email}`} className="flex items-center gap-3 group">
                <LuMail className="w-4 h-4 text-[#ff571d] shrink-0" />
                <div className="font-['Heebo'] text-sm text-[#94a3b8] group-hover:text-[#ff571d] transition-colors break-all">
                  {companyInfo.email}
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 py-6">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-['Heebo'] text-[#64748b]">
            <span>© {year} Shree Krishna Traders. All rights reserved. Madhupatna, Cuttack – 753010, Odisha, India.</span>
            <span className="text-[#ff571d] font-medium">{companyInfo.timings}</span>
          </div>
        </div>
      </div>

    </footer>
  );
}
