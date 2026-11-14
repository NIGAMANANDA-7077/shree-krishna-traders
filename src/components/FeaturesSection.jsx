import React from 'react';
import { Link } from 'react-router-dom';
import { LuPhone } from 'react-icons/lu';
import { companyInfo } from '../data/companyData';
import { useInView } from '../hooks/useInView';
import './FeaturesSection.css';

const reasons = [
  'Genuine industrial tools, fasteners and materials.',
  'Reasonable pricing and GST-compliant invoicing.',
  'Fast dispatch to project sites across Odisha.',
  'Practical support for contractors and fabricators.',
];

export default function FeaturesSection() {
  const [sectionRef, inView] = useInView({ threshold: 0.12 });

  return (
    <section ref={sectionRef} className="why-choose" aria-labelledby="why-choose-heading">
      <div className="why-choose__layout">
        <div className={'why-choose__photos reveal-left ' + (inView ? 'visible' : '')}>
          <span className="why-choose__accent" aria-hidden="true" />
          <img
            className="why-choose__photo why-choose__photo--stock"
            src="/images/products/power-tools.jpg"
            alt="Industrial power tools and materials stocked for project supply"
            width="1200"
            height="896"
            loading="lazy"
          />
          <img
            className="why-choose__photo why-choose__photo--site"
            src="/images/products/anchoring-products.jpg"
            alt="Construction team inspecting industrial anchor bolts at a project site"
            width="1200"
            height="896"
            loading="lazy"
          />
          <div className="why-choose__badge-anchor">
            <div className="why-choose__badge" data-motion-reveal="scale">
              <span className="why-choose__years">25<span>+</span></span>
              <span className="why-choose__badge-label">Years of<br />Industrial Supply</span>
            </div>
          </div>
        </div>

        <div className={'why-choose__content reveal-right ' + (inView ? 'visible' : '')}>
          <p className="why-choose__eyebrow">
            <span aria-hidden="true" />
            Why Choose Us
          </p>
          <h2 id="why-choose-heading" className="why-choose__heading">
            Your Reliable Industrial Supply Partner in Odisha
          </h2>
          <ul className="why-choose__reasons">
            {reasons.map((reason, index) => (
              <li key={reason} data-motion-reveal="rise" style={{ '--motion-delay': `${index * 75}ms` }}>
                <span className="why-choose__dash" aria-hidden="true" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
          <div className="why-choose__actions" data-motion-reveal="rise">
            <Link to="/about" className="why-choose__button">Read More</Link>
            <a
              href={'tel:' + companyInfo.primaryPhone.replace(/\s+/g, '')}
              className="why-choose__contact"
            >
              <span className="why-choose__phone-icon"><LuPhone aria-hidden="true" /></span>
              <span className="why-choose__contact-text">
                <strong>{companyInfo.primaryPhone}</strong>
                <span>Order &amp; Enquiry</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
