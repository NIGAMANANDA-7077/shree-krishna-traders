import React, { useState, useEffect, useId, useRef } from 'react';
import { LuX, LuSend, LuCircleCheck } from 'react-icons/lu';
import { companyInfo, productCategories, services } from '../data/companyData';

export default function QuotationModal({ isOpen, onClose, defaultCategory, initialCategory }) {
  const activeCat = defaultCategory || initialCategory || '';
  const [form, setForm] = useState({ name: '', phone: '', category: activeCat, message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const dialogRef = useRef(null);
  const overlayRef = useRef(null);
  const closeRef = useRef(null);
  const formId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const viewport = window.visualViewport;
    const syncViewport = () => {
      overlayRef.current?.style.setProperty('--quote-viewport-height', `${viewport?.height || window.innerHeight}px`);
      overlayRef.current?.style.setProperty('--quote-viewport-top', `${viewport?.offsetTop || 0}px`);
    };
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      const controls = dialog?.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]');
      if (!controls?.length) {
        event.preventDefault();
        dialog?.focus();
        return;
      }
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = 'hidden';
    syncViewport();
    const focusFrame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', syncViewport);
    viewport?.addEventListener('resize', syncViewport);
    viewport?.addEventListener('scroll', syncViewport);
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', syncViewport);
      viewport?.removeEventListener('resize', syncViewport);
      viewport?.removeEventListener('scroll', syncViewport);
      if (previouslyFocused?.isConnected) previouslyFocused.focus({ preventScroll: true });
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setForm(prev => ({ ...prev, category: defaultCategory || initialCategory || prev.category }));
      setSubmitted(false);
    }
  }, [isOpen, defaultCategory, initialCategory]);

  if (!isOpen) return null;

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    const msg = encodeURIComponent(
      `Hello Shree Krishna Traders,\n\nQuotation Request:\nName: ${form.name}\nPhone: ${form.phone}\nCategory: ${form.category}\n\nDetails: ${form.message}`
    );
    setTimeout(() => {
      window.open(`https://wa.me/${companyInfo.whatsappNumber}?text=${msg}`, '_blank');
      setSubmitted(true);
      setLoading(false);
    }, 600);
  };

  return (
    <div ref={overlayRef} className="quotation-modal fixed inset-x-0 top-0 z-[200] flex items-center justify-center p-3 sm:p-4" style={{ height: 'var(--quote-viewport-height, 100vh)', top: 'var(--quote-viewport-top, 0px)' }} onClick={onClose}>
      <div className="absolute inset-0 bg-[#001134]/70 backdrop-blur-lg" aria-hidden="true" />
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={`${formId}-title`} tabIndex={-1}
        className="relative z-10 flex min-h-0 w-full max-w-lg flex-col bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-[rgba(0,17,52,0.1)] overflow-hidden"
        style={{ maxHeight: 'calc(var(--quote-viewport-height, 100vh) - 2rem)' }}
        onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-4 sm:px-7 sm:py-5 border-b border-[rgba(0,17,52,0.08)] bg-[#F4F6F9]">
          <div className="min-w-0">
            <div className="s-pill-orange text-sm mb-1">Quotation desk</div>
            <h2 id={`${formId}-title`} className="font-['Heebo'] font-semibold text-base sm:text-lg text-[#001134]">Request a Quotation</h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close quotation form" className="w-11 h-11 shrink-0 rounded-full bg-white border border-[rgba(0,17,52,0.1)] flex items-center justify-center hover:bg-[#ff571d] hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff571d]">
            <LuX className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        <div className="min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-7">
          {submitted ? (
            <div className="flex flex-col items-center text-center gap-5 py-8">
              <div className="w-14 h-14 rounded-full bg-[#ff571d]/10 flex items-center justify-center">
                <LuCircleCheck className="w-7 h-7 text-[#ff571d]" />
              </div>
              <div>
                <h3 className="font-['Heebo'] font-semibold text-xl text-[#001134] mb-1">Request Sent!</h3>
                <p className="text-sm text-[#64748b]">We'll respond via WhatsApp shortly.</p>
              </div>
              <button onClick={() => { setSubmitted(false); onClose(); }} className="cssbuttons-io btn-sm text-sm">
                <span>Close Window</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor={`${formId}-name`} className="block text-sm font-['Heebo'] font-bold text-[#64748b] tracking-normal mb-1.5">Name *</label>
                <input id={`${formId}-name`} name="name" autoComplete="name" required value={form.name} onChange={handleChange} placeholder="Your name"
                  className="min-w-0 w-full px-4 py-3 rounded-xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.12)] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] transition-colors" />
              </div>
              <div>
                <label htmlFor={`${formId}-phone`} className="block text-sm font-['Heebo'] font-bold text-[#64748b] tracking-normal mb-1.5">Phone *</label>
                <input id={`${formId}-phone`} name="phone" type="tel" autoComplete="tel" required value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX"
                  className="min-w-0 w-full px-4 py-3 rounded-xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.12)] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] transition-colors" />
              </div>
              <div>
                <label htmlFor={`${formId}-category`} className="block text-sm font-['Heebo'] font-bold text-[#64748b] tracking-normal mb-1.5">Category</label>
                <select id={`${formId}-category`} name="category" value={form.category} onChange={handleChange}
                  className="min-w-0 w-full px-4 py-3 rounded-xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.12)] text-[#001134] text-base lg:text-sm focus:outline-none focus:border-[#ff571d] transition-colors">
                  <option value="">Select category…</option>
                  {productCategories.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                  {services.map(service => <option key={service.id} value={service.title}>{service.title}</option>)}
                  {form.category && form.category !== 'General Enquiry' && ![...productCategories, ...services].some(item => item.title === form.category) && <option value={form.category}>{form.category}</option>}
                  <option value="General Enquiry">General Enquiry</option>
                </select>
              </div>
              <div>
                <label htmlFor={`${formId}-message`} className="block text-sm font-['Heebo'] font-bold text-[#64748b] tracking-normal mb-1.5">Details *</label>
                <textarea id={`${formId}-message`} name="message" required rows={3} value={form.message} onChange={handleChange}
                  placeholder="Products, quantities, delivery location..."
                  className="min-w-0 w-full px-4 py-3 rounded-xl bg-[#F4F6F9] border border-[rgba(0,17,52,0.12)] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] transition-colors resize-y" />
              </div>
              <button type="submit" disabled={loading} className="w-full btn-bubbles py-3.5 text-sm font-bold disabled:opacity-60 justify-center">
                <span /><span /><span /><span /><span />
                <span>
                  {loading ? 'Sending...' : 'Send via WhatsApp'}
                  <LuSend className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
