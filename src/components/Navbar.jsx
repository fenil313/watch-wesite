import React, { useState } from 'react';
import { useNav } from '../context/NavContext';
import { 
  HiOutlineMenuAlt3, HiOutlineX, HiOutlineSearch, 
  HiOutlineUser, HiOutlineShoppingBag, HiChevronDown 
} from 'react-icons/hi';

const Navbar = () => {
  // toggleMenu comes from your NavContext to control the sidebar
  const { isMenuOpen, toggleMenu } = useNav(); 
  const [activeMenu, setActiveMenu] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <nav className="relative w-full bg-white z-[100]" onMouseLeave={() => setActiveMenu(null)}>
      {/* 1. Header Main */}
      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between border-b border-gray-100">
        
        {/* MOBILE MENU BUTTON - Now linked to toggleMenu */}
        <button 
          onClick={toggleMenu} 
          className="lg:hidden text-2xl active:scale-90 transition-transform"
          aria-label="Toggle Menu"
        >
          <HiOutlineMenuAlt3 />
        </button>
        
        {/* BRANDING */}
        <div className="flex flex-col items-center select-none cursor-pointer">
           <span className="text-2xl font-black tracking-[0.3em]">SYLVI</span>
           <span className="text-[7px] tracking-[0.4em] text-gray-400 uppercase">Race with time</span>
        </div>

        {/* DESKTOP LINKS */}
        <ul className="hidden lg:flex items-center gap-8 h-full">
          {["WATCHES", "COLLECTION", "ACCESSORIES", "EXCLUSIVE", "GIFTS"].map((item) => (
            <li 
              key={item}
              onMouseEnter={() => item === "COLLECTION" ? setActiveMenu("COLLECTION") : setActiveMenu(null)}
              className="relative h-full flex items-center text-[11px] font-bold tracking-[0.15em] cursor-pointer group"
            >
              {item} {item === "COLLECTION" && <HiChevronDown className="ml-1 text-[10px]" />}
              <span className="absolute bottom-5 left-0 w-0 h-[2px] bg-black transition-all duration-500 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* SEARCH & ICONS */}
        <div className="flex items-center gap-4 lg:gap-6">
          {/* Desktop Search Bar */}
          <div className="hidden md:flex items-center bg-gray-50 border border-gray-100 rounded-full px-4 py-2 focus-within:border-gray-300">
            <HiOutlineSearch className="text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Iconic Watches" 
              className="bg-transparent outline-none text-[12px] w-32 lg:w-48 font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 lg:gap-5 text-xl">
            <HiOutlineSearch className="md:hidden cursor-pointer" />
            <HiOutlineUser className="cursor-pointer" />
            <HiOutlineShoppingBag className="cursor-pointer" />
          </div>
        </div>
      </div>

      {/* 2. MOBILE SIDEBAR REVEAL */}
      <div className={`fixed inset-0 z-[200] lg:hidden transition-all duration-500 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        {/* Dark Overlay */}
        <div 
          className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`} 
          onClick={toggleMenu} 
        />
        
        {/* Sidebar Content */}
        <div className={`absolute left-0 top-0 h-full w-[80%] max-w-[350px] bg-white shadow-2xl transition-transform duration-500 ease-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="p-6 flex justify-between items-center border-b">
            <span className="font-bold tracking-widest text-sm">MENU</span>
            <button onClick={toggleMenu}><HiOutlineX className="text-2xl" /></button>
          </div>
          
          <div className="flex flex-col">
            {["WATCHES", "COLLECTION", "ACCESSORIES", "EXCLUSIVE", "GIFTS", "BRAND"].map((item) => (
              <div key={item} className="p-5 text-[13px] font-bold tracking-widest border-b border-gray-50 flex justify-between items-center group cursor-pointer active:bg-gray-50">
                {item}
                <HiChevronDown className="text-gray-400" />
              </div>
            ))}
            <div className="p-5 text-[13px] font-bold tracking-widest border-b border-gray-50 cursor-pointer">LOG IN</div>
          </div>

          {/* Mobile Socials */}
          <div className="absolute bottom-10 w-full text-center px-6">
            <p className="text-[10px] tracking-[0.2em] font-bold text-gray-400 mb-6">OFFICIAL CHANNEL</p>
            <div className="flex justify-center gap-5 text-xl">
              <HiOutlineUser /> {/* Replace with Brand Social Icons as needed */}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;