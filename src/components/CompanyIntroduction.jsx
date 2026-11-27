import React from 'react';
import { Link } from 'react-router-dom';

export default function CompanyIntroduction() {
  return (
    <>
      <p>
        Shree Krishna Traders, headquartered at Rajendranagar, Madhupatna, Cuttack, is a trusted industrial supply and infrastructure solutions partner serving major projects across Odisha.
      </p>
      <p>
        We support civil contractors, PEB fabricators, industries, and site execution with quality materials, contract trading, and end-to-end infrastructure execution.
      </p>
      <p>
        With GST-compliant invoicing, Manufacturer Test Certificates (MTC), and direct site delivery, we ensure reliable supplies and seamless project operations across Odisha.
      </p>
      <p className="rounded-r-lg border-l-4 border-[#ff571d] bg-[#eef4ff] p-4 text-[#001134] sm:p-5">
        <strong className="font-semibold">Have a project to execute or materials to procure?</strong>{' '}
        Partner with Shree Krishna Traders for dependable supplies, expert support, and seamless infrastructure execution. <Link to="/contact" className="font-semibold text-[#a8350d] underline underline-offset-4 hover:text-[#001134] transition-colors">Contact us today</Link> and let’s build success together!
      </p>
    </>
  );
}
