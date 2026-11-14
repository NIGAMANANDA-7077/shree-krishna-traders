import React, { useId, useState } from 'react';
import { LuSend, LuCircleCheck } from 'react-icons/lu';
import { companyInfo, productCategories } from '../data/companyData';

export default function QuotationForm() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', category: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formId = useId();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setLoading(true);
    const msg = encodeURIComponent(
      `Hello Shree Krishna Traders,\n\nI would like to request a quotation.\n\nName: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nEmail: ${form.email}\nProduct/Service: ${form.category}\n\nDetails:\n${form.message}\n\nPlease provide pricing at the earliest.`
    );
    setTimeout(() => {
      window.open(`https://wa.me/${companyInfo.whatsappNumber}?text=${msg}`, '_blank');
      setSubmitted(true);
      setLoading(false);
    }, 600);
  };

  if (submitted) {
    return (
      <div className="min-w-0 bg-white border border-[#E2E8F0] rounded-sm p-6 sm:p-10 flex flex-col items-center justify-center text-center min-h-[300px] sm:min-h-[400px] gap-6 shadow-[0_4px_24px_rgba(0,17,52,0.06)]">
        <div className="w-16 h-16 rounded-full bg-[#ff571d]/10 flex items-center justify-center">
          <LuCircleCheck className="w-8 h-8 text-[#ff571d] stroke-[2]" />
        </div>
        <div>
          <h3 className="font-['Oswald'] font-bold text-2xl text-[#001134] uppercase mb-2">Quotation Sent!</h3>
          <p className="font-['Heebo'] text-sm text-[#64748b]">Your request has been routed to our WhatsApp technical desk. We will respond shortly.</p>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="inline-flex min-h-11 items-center justify-center gap-2 border-2 border-[#001134] text-[#001134] px-4 sm:px-6 py-2.5 font-['Oswald'] font-semibold uppercase tracking-widest text-xs hover:bg-[#001134] hover:text-white transition-all rounded-sm"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="min-w-0 bg-white border border-[#E2E8F0] rounded-sm p-4 sm:p-8 space-y-5 shadow-[0_4px_24px_rgba(0,17,52,0.06)]">
      <div className="mb-2">
        <div className="flex items-center gap-2 mb-1">
          <span className="block w-6 h-[2px] bg-[#ff571d]" />
          <span className="font-['Raleway'] font-bold text-[11px] uppercase tracking-[0.15em] text-[#ff571d]">
            FAST SITE PRICING
          </span>
        </div>
        <h3 className="font-['Oswald'] font-bold text-2xl text-[#001134] uppercase tracking-tight">Request a Quotation</h3>
        <p className="font-['Heebo'] text-xs text-[#64748b] mt-1">Fill the form below — our Cuttack technical desk will respond with itemized rates.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formId}-name`} className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Full Name *</label>
          <input
            id={`${formId}-name`}
            name="name"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="min-w-0 w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
        <div>
          <label htmlFor={`${formId}-company`} className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Company / Contractor Name</label>
          <input
            id={`${formId}-company`}
            name="company"
            autoComplete="organization"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. L&T, Tata Projects, Local PEB"
            className="min-w-0 w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formId}-phone`} className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Phone Number *</label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className="min-w-0 w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
        <div>
          <label htmlFor={`${formId}-email`} className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Email Address</label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email@company.com"
            className="min-w-0 w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-category`} className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Product / Supply Division *</label>
        <select
          id={`${formId}-category`}
          name="category"
          required
          value={form.category}
          onChange={handleChange}
          className="min-w-0 w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-base lg:text-sm focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
        >
          <option value="">Select a category…</option>
          {productCategories.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
          <option value="General Industrial Supply">General Industrial Supply</option>
          <option value="Project Supply Coordination">Project Supply Coordination</option>
          <option value="Bird Protection Netting Solutions">Bird Protection Netting Solutions</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${formId}-message`} className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Project Details &amp; Quantities *</label>
        <textarea
          id={`${formId}-message`}
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Specify requirement — product names, quantities, grades (e.g. 8.8, 10.9), delivery location in Odisha, and timeline..."
          className="min-w-0 w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-base lg:text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors resize-y font-['Heebo']"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#ff571d] text-white py-4 px-4 sm:px-8 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#e04a15] transition-all rounded-sm flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 disabled:opacity-60"
      >
        <span>{loading ? 'Routing to Desk...' : 'Send Enquiry via WhatsApp'}</span>
        <LuSend className="w-4 h-4 shrink-0 ml-1 stroke-[2]" />
      </button>
    </form>
  );
}
