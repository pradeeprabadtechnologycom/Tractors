import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiPhone, FiMail } from "react-icons/fi";
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [insightsDropdownOpen, setInsightsDropdownOpen] = useState(false)
  const [appsDropdownOpen, setAppsDropdownOpen] = useState(false)
  const navigate = useNavigate()

  const handleNavClick = (path) => {
    setMobileMenuOpen(false)
    setInsightsDropdownOpen(false)
    setAppsDropdownOpen(false)
    navigate(path)
  }

  return (
    <header className="sticky top-0 z-50 bg-white w-full shadow-[0_0_10px_rgba(0,0,0,0.31)]">
      <div className="max-w-7xl mx-auto flex items-stretch justify-between relative min-h-[85px] lg:min-h-[105px]">

        <div className="flex items-center py-3 shrink-0">
          <Link to="/" className="flex items-center gap-3 px-3 py-1.5 bg-white hover:shadow transition-shadow">
            <svg className="w-10 h-11 lg:w-12 lg:h-13 flex-shrink-0" viewBox="0 0 60 66" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="hexGrad" x1="0" y1="0" x2="60" y2="66" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f5c842" />
                  <stop offset="50%" stopColor="#fc9700" />
                  <stop offset="100%" stopColor="#e05a00" />
                </linearGradient>
              </defs>
              <path d="M30 2 L56 17 L56 49 L30 64 L4 49 L4 17 Z" fill="url(#hexGrad)" stroke="#c44d00" strokeWidth="1.5" />
              <text x="30" y="42" textAnchor="middle" fontFamily="Arial Black, sans-serif" fontWeight="900" fontSize="26" fill="white" letterSpacing="-1">SS</text>
            </svg>
            <div className="flex flex-col justify-center">
              <span className="text-xl lg:text-2xl font-black tracking-tight text-slate-900 leading-none" style={{ fontFamily: "'Arial Black', 'Impact', sans-serif" }}>SHREE SADAR</span>
              <span className="text-[7px] font-bold text-slate-500 mt-0.5 tracking-[0.15em] leading-none">LOADERS · BACKHOES · GRADERS</span>
            </div>
          </Link>
        </div>

        <div className="flex items-center pr-6 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col justify-between w-6 h-4 cursor-pointer focus:outline-none"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            <span className={`block h-0.5 w-full bg-slate-900 rounded transition-all duration-350 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-slate-900 rounded transition-all duration-350 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block h-0.5 w-full bg-slate-900 rounded transition-all duration-350 ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
        </div>

        <div className="hidden lg:flex flex-col items-stretch justify-center flex-grow pl-4">

          <div className="relative py-2.5 pr-10 flex items-center justify-end z-10 select-none">
            <div
              className="absolute inset-y-0 right-0 w-[84%] bg-[#1e2022] -z-10"
              style={{ clipPath: 'polygon(3% 0, 100% 0, 100% 100%, 0 100%)' }}
            ></div>
            {/*             
            <nav className="flex items-center gap-6 text-white text-[13px] font-semibold tracking-wide pr-6">
              <Link to="/about" className="hover:text-[#fc9700] transition-colors">About Us</Link>
              <Link to="/presence" className="hover:text-[#fc9700] transition-colors">Our Presence</Link>
              <Link to="/service" className="hover:text-[#fc9700] transition-colors">Service & Parts</Link>
              <Link to="/download" className="hover:text-[#fc9700] transition-colors">Download</Link>
              <Link to="/career" className="hover:text-[#fc9700] transition-colors">Career</Link>
              
              <div 
                className="relative group cursor-pointer"
                onMouseEnter={() => setInsightsDropdownOpen(true)}
                onMouseLeave={() => setInsightsDropdownOpen(false)}
              >
                <div className="flex items-center gap-1 hover:text-[#fc9700]">
                  <span>Insights</span>
                  <svg className="w-3 h-3 border-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {insightsDropdownOpen && (
                  <div className="absolute right-0 mt-2.5 w-48 bg-[#1e2022] border-t-2 border-[#fc9700] shadow-xl py-1 text-white text-xs font-medium z-50">
                    <button onClick={() => handleNavClick('/news')} className="w-full text-left px-4 py-2 hover:bg-[#fc9700] hover:text-slate-900 transition-colors">News & Update</button>
                    <button onClick={() => handleNavClick('/gallery')} className="w-full text-left px-4 py-2 hover:bg-[#fc9700] hover:text-slate-900 transition-colors">Gallery</button>
                  </div>
                )}
              </div>
            </nav> */}
            <div className="flex items-center gap-2 text-white text-sm font-semibold tracking-wide pr-6">
              <FiPhone size={18} className='text-orange-500' />
              <a href="tel:+919592463260">+91-9592463260</a> <a href="tel:+919991120012">9991120012</a> <a href="tel:+919138458390">9138458390</a>
            </div>
            <div className="flex items-center gap-2 text-white text-sm font-semibold tracking-wide pr-6">
              <FiMail size={18} className='text-orange-500' />
              <a href="mailto:info@shreesadarequipments.com">info@shreesadarequipments.com</a>
            </div>
          </div>

          <div className="relative py-3.5  flex items-center justify-end z-10">
            <div
              className="absolute inset-y-0 right-0 w-[96%] bg-[#fc9700] -z-10"
              style={{ clipPath: 'polygon(3% 0, 100% 0, 100% 100%, 0 100%)' }}
            ></div>

            <nav className="flex items-center gap-5 text-slate-900 font-bold pr-2 text-xs lg:text-sm">
              <Link to="/products/construction-equipments" className="hover:text-white transition-colors">Construction Equipments</Link>
              <Link to="/products/material-handling-equipment" className="hover:text-white transition-colors">Material Handling Equipment</Link>
              <Link to="/products/motor-grader" className="hover:text-white transition-colors">Motor Grader</Link>
              <Link to="/products/tractor-attachments" className="hover:text-white transition-colors">Tractor Attachments</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
            </nav>
          </div>

        </div>

      </div>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      <div className={`fixed top-0 bottom-0 left-0 w-80 max-w-full bg-white z-50 shadow-2xl overflow-y-auto p-6 flex flex-col gap-6 transition-transform duration-350 lg:hidden ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-between items-center pb-4 border-b border-slate-100">
          <span className="font-extrabold text-slate-800">Menu</span>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-slate-500 hover:text-slate-800 text-2xl font-bold cursor-pointer focus:outline-none"
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col gap-4 text-slate-800 text-sm font-bold">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Home</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">About Us</Link>
          <Link to="/products/construction-equipments" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Construction Equipments</Link>
          <Link to="/products/material-handling-equipment" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Material Handling Equipment</Link>
          <Link to="/products/motor-grader" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Motor Grader</Link>
          <Link to="/products/tractor-attachments" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Tractor Attachments</Link>
          <Link to="/service" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Service & Parts</Link>
          <Link to="/download" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Download</Link>
          <Link to="/career" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Career</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Contact Us</Link>
          <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500">Admin Panel</Link>

        </nav>
      </div>

    </header>
  )
}
