import React, { useState } from 'react';
import { 
  FaInstagram, FaFacebookF, FaYoutube, 
  FaPinterestP, FaLinkedinIn 
} from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import { HiChevronDown } from 'react-icons/hi';

const Footer = () => {
  // State to manage which accordion section is open on mobile
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const footerData = [
    {
      id: "discover",
      title: "DISCOVER SYLVI",
      links: ["About Us", "Sustainability", "Business Inquiry", "Careers", "Affiliate Products", "Blog"]
    },
    {
      id: "useful",
      title: "USEFUL LINKS",
      links: ["Track Your Order", "Warranty Registration", "Contact Us", "Offers & Discounts", "Watch Care", "FAQs"]
    },
    {
      id: "policy",
      title: "OUR POLICY & TERMS",
      links: ["Warranty Instructions", "Return & Refund Policy", "Shipping Policy", "Privacy Policy", "Terms & Conditions"]
    }
  ];

  return (
    <footer className="bg-[#f9f9f9] lg:bg-white pt-10 lg:pt-20 pb-10 border-t border-gray-100 font-sans">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Responsive Grid: Accordions on Mobile, Columns on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-0 lg:gap-12 mb-10 lg:mb-20">
          
          {footerData.map((section) => (
            <div key={section.id} className="border-b lg:border-none border-gray-200">
              {/* Header: Clickable on mobile, static on desktop */}
              <button 
                onClick={() => toggleSection(section.id)}
                className="w-full lg:cursor-default flex justify-between items-center py-5 lg:py-0 lg:mb-6 outline-none"
              >
                <h4 className="text-[11px] font-black tracking-[0.2em] text-gray-900 uppercase">
                  {section.title}
                </h4>
                {/* Chevron: Only visible/animated on mobile */}
                <HiChevronDown className={`lg:hidden transition-transform duration-300 ${openSection === section.id ? 'rotate-180' : ''}`} />
              </button>

              {/* Links List: Accordion logic on mobile */}
              <ul className={`flex flex-col gap-3 overflow-hidden transition-all duration-300 lg:max-h-none ${
                openSection === section.id ? 'max-h-64 pb-6' : 'max-h-0 lg:max-h-none'
              }`}>
                {section.links.map((link, i) => (
                  <li key={i} className="text-[12px] font-medium text-gray-500 hover:text-black cursor-pointer transition-colors flex items-center gap-2">
                    {link}
                    {link === "Careers" && (
                      <span className="bg-gray-200 text-[8px] px-1.5 py-0.5 rounded italic">We're hiring!</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Brand & Social Section: Centered on mobile, Right-aligned on desktop */}
          <div className="flex flex-col items-center lg:items-end gap-10 mt-10 lg:mt-0">
            <div className="flex flex-col items-center lg:items-end">
               <span className="text-3xl font-black tracking-[0.3em]">SYLVI</span>
               <span className="text-[8px] tracking-[0.4em] text-gray-400 uppercase">Race with time</span>
            </div>

            <div className="space-y-4 text-center lg:text-right">
              <p className="text-[10px] tracking-[0.3em] font-black text-gray-400 uppercase">Official Channel</p>
              <div className="flex justify-center lg:justify-end gap-6 text-xl text-gray-800">
                <FaInstagram className="cursor-pointer hover:scale-110 transition" />
                <FaFacebookF className="cursor-pointer hover:scale-110 transition" />
                <FaYoutube className="cursor-pointer hover:scale-110 transition" />
                <FaXTwitter className="cursor-pointer hover:scale-110 transition" />
                <FaPinterestP className="cursor-pointer hover:scale-110 transition" />
                <FaLinkedinIn className="cursor-pointer hover:scale-110 transition" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-8 border-t lg:border-none pt-10 lg:pt-0">
          <p className="text-[10px] text-gray-400 font-medium tracking-wide text-center">
            © 2026 Sylvi® - A brand by SynergyX Trends Private Limited®
          </p>
          
       
        </div>
      </div>
    </footer>
  );
};

export default Footer;