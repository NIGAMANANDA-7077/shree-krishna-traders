import React from 'react';
import { LuMessageSquare } from 'react-icons/lu';

export default function ServiceCard({ service, onQuoteClick }) {
  const whatsappUrl = `https://wa.me/919437564007?text=${encodeURIComponent(
    `Hello Shree Krishna Traders, I have an enquiry regarding ${service.title}. Please provide details and pricing.`
  )}`;

  return (
    <div className="s-card overflow-hidden flex flex-col h-full group bg-white border border-[#E2E8F0] hover:border-[#ff571d]/40 transition-all duration-300">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-[#F4F6F9]">
        <img
          src={service.image}
          alt={service.imageAlt || service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          style={{ objectPosition: service.imagePosition || 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
        <div className="absolute top-3 left-3">
          <span className="s-pill bg-white shadow-sm border border-[#E2E8F0]">
            <span className="text-[#ff571d]">{service.serviceNumber}</span>
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <h3 className="font-semibold text-[#001134] mb-2 group-hover:text-[#ff571d] transition-colors">
          {service.title}
        </h3>

        <p className="text-base text-[#64748b] leading-relaxed mb-4">
          {service.shortDesc}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 mt-auto pt-2">
          <button
            onClick={() => onQuoteClick(service.title)}
            className="page-button flex-1"
          >
            Request quote
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="page-button page-button--outline"
            title="Enquire on WhatsApp"
          >
            <LuMessageSquare aria-hidden="true" />
            <span className="sr-only">Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
