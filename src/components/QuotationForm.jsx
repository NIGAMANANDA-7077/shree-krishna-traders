import React, { useState } from 'react';
import { LuSend, LuCircleCheck } from 'react-icons/lu';
import { companyInfo, productCategories } from '../data/companyData';

export default function QuotationForm() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', category: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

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
      <div className="bg-white border border-[#E2E8F0] rounded-sm p-10 flex flex-col items-center justify-center text-center min-h-[400px] gap-6 shadow-[0_4px_24px_rgba(0,17,52,0.06)]">
        <div className="w-16 h-16 rounded-full bg-[#ff571d]/10 flex items-center justify-center">
          <LuCircleCheck className="w-8 h-8 text-[#ff571d] stroke-[2]" />
        </div>
        <div>
          <h3 className="font-['Oswald'] font-bold text-2xl text-[#001134] uppercase mb-2">Quotation Sent!</h3>
          <p className="font-['Heebo'] text-sm text-[#64748b]">Your request has been routed to our WhatsApp technical desk. We will respond shortly.</p>
        </div>
        <button
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center gap-2 border-2 border-[#001134] text-[#001134] px-6 py-2.5 font-['Oswald'] font-semibold uppercase tracking-widest text-xs hover:bg-[#001134] hover:text-white transition-all rounded-sm"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#E2E8F0] rounded-sm p-8 space-y-5 shadow-[0_4px_24px_rgba(0,17,52,0.06)]">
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
          <label className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Full Name *</label>
          <input
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
        <div>
          <label className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Company / Contractor Name</label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. L&T, Tata Projects, Local PEB"
            className="w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Phone Number *</label>
          <input
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 XXXXX XXXXX"
            className="w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
        <div>
          <label className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Email Address</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="email@company.com"
            className="w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
          />
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Product / Supply Division *</label>
        <select
          name="category"
          required
          value={form.category}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-sm focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors font-['Heebo']"
        >
          <option value="">Select a category…</option>
          {productCategories.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
          <option value="General Industrial Supply">General Industrial Supply</option>
          <option value="Project Supply Coordination">Project Supply Coordination</option>
          <option value="Bird Safety Net Installation">Bird Safety Net Installation</option>
        </select>
      </div>

      <div>
        <label className="block text-[10px] font-['Heebo'] font-bold text-[#64748b] uppercase tracking-wider mb-1.5">Project Details &amp; Quantities *</label>
        <textarea
          name="message"
          required
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Specify requirement — product names, quantities, grades (e.g. 8.8, 10.9), delivery location in Odisha, and timeline..."
          className="w-full px-4 py-3 rounded-sm bg-[#F4F6F9] border border-[#E2E8F0] text-[#001134] text-sm placeholder-[#94a3b8] focus:outline-none focus:border-[#ff571d] focus:bg-white transition-colors resize-none font-['Heebo']"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#ff571d] text-white py-4 px-8 font-['Oswald'] font-semibold uppercase tracking-widest text-sm hover:bg-[#e04a15] transition-all rounded-sm flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5 disabled:opacity-60"
      >
        <span>{loading ? 'Routing to Desk...' : 'Send Enquiry via WhatsApp'}</span>
        <LuSend className="w-4 h-4 ml-1 stroke-[2]" />
      </button>
    </form>
  );
}
