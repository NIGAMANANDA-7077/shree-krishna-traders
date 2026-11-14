import React, { useEffect, useId, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { LuChevronLeft, LuMessageSquare, LuPhone } from 'react-icons/lu';
import { companyInfo } from '../data/companyData';
import './ContactDock.css';

export default function ContactDock({ onEnquire, hidden = false }) {
  const [open, setOpen] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const dockRef = useRef(null);
  const toggleRef = useRef(null);
  const actionsId = useId();

  useEffect(() => {
    if (hidden) setOpen(false);
  }, [hidden]);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting);
      if (entry.isIntersecting && window.matchMedia('(max-width: 1023px)').matches) setOpen(false);
    });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open || hidden) return;

    const closeOutside = event => {
      if (!dockRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open, hidden]);

  if (hidden) return null;

  return (
    <aside ref={dockRef} className={`contact-dock${open ? ' contact-dock--open' : ''}${footerVisible ? ' contact-dock--footer-visible' : ''}`} aria-label="Contact Shree Krishna Traders">
      <button
        ref={toggleRef}
        type="button"
        className="contact-dock__toggle"
        onClick={() => setOpen(value => !value)}
        aria-label={open ? 'Hide contact options' : 'Show contact options'}
        aria-expanded={open}
        aria-controls={actionsId}
        title={open ? 'Hide contact options' : 'Show contact options'}
      >
        <span className="contact-dock__toggle-arrow" aria-hidden="true">
          <LuChevronLeft />
        </span>
      </button>

      <div id={actionsId} className="contact-dock__actions" aria-hidden={!open}>
      <a
        className="contact-dock__action contact-dock__action--whatsapp"
        href={companyInfo.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shree Krishna Traders on WhatsApp"
        title="WhatsApp"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      >
        <FaWhatsapp className="contact-dock__icon" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        className="contact-dock__action contact-dock__action--call"
        href={`tel:${companyInfo.primaryPhone.replace(/\s+/g, '')}`}
        aria-label={`Call Shree Krishna Traders on ${companyInfo.primaryPhone}`}
        title={`Call ${companyInfo.primaryPhone}`}
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
      >
        <LuPhone className="contact-dock__icon" aria-hidden="true" />
        <span>Call</span>
      </a>
      <button
        className="contact-dock__action contact-dock__action--enquire"
        type="button"
        onClick={() => {
          setOpen(false);
          onEnquire();
        }}
        aria-label="Open enquiry form"
        aria-haspopup="dialog"
        title="Enquire"
        tabIndex={open ? 0 : -1}
      >
        <LuMessageSquare className="contact-dock__icon" aria-hidden="true" />
        <span>Enquire</span>
      </button>
      </div>
    </aside>
  );
}
