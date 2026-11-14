import React from 'react';
import { Link } from 'react-router-dom';

export default function CompanyIntroduction() {
  return (
    <>
      <p>
        <strong className="text-[#001134]">Shree Krishna Traders</strong>, headquartered at Rajendranagar, Madhupatna, Cuttack, is a trusted industrial supply and infrastructure solutions partner serving major projects across Odisha.
      </p>
      <p>
        We support civil contractors, PEB fabricators, industries, and site execution with quality materials, contract trading, and end-to-end infrastructure execution.
      </p>
      <p>
        With GST-compliant invoicing, Manufacturer Test Certificates (MTC), and direct site delivery, we ensure reliable supplies and seamless project operations across Odisha.
      </p>
      <p>
        Have a project to execute or materials to procure? Partner with Shree Krishna Traders for dependable supplies, expert support, and seamless infrastructure execution. <Link to="/contact" className="font-semibold text-[#ff571d] underline underline-offset-4 hover:text-[#001134] transition-colors">Contact us today</Link> and let’s build success together.
      </p>
    </>
  );
}
