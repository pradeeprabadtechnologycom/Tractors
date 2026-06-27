import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 text-sm mt-auto border-t border-slate-800">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Info & Branding Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border border-slate-700 px-3 py-1.5 rounded bg-slate-950 inline-flex shadow-sm">
            <div className="w-8 h-8 bg-[#fc9700] rounded flex items-center justify-center border border-slate-950 flex-shrink-0">
              <span className="text-slate-900 font-extrabold text-lg font-serif">SS</span>
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xl font-black tracking-tighter text-slate-100 leading-none">SHREE SADAR </span>
              <span className="text-[5.5px] font-bold text-white bg-slate-800 px-1 mt-0.5 tracking-wider rounded text-center">LOADERS-BACKHOES-GRADERS</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Shree Sadar is a leading manufacturer of high-performance loaders, backhoes, and motor graders engineered to optimize operations in agricultural, recycling, and construction industries.
          </p>
          <div className="flex gap-4">
            {/* Simple SVG Social Icons */}
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#fc9700] hover:text-slate-950 transition-colors flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#fc9700] hover:text-slate-950 transition-colors flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-[#fc9700] hover:text-slate-950 transition-colors flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
          </div>
        </div>

        {/* Machinery Directory Column */}
        <div className="space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-xs border-l-2 border-[#fc9700] pl-2">Equipment Lineup</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/products/construction-equipments" className="hover:text-[#fc9700] transition-colors">Backhoe Loaders</Link></li>
            <li><Link to="/products/construction-equipments" className="hover:text-[#fc9700] transition-colors">Tractor Front End Loaders</Link></li>
            <li><Link to="/products/motor-grader" className="hover:text-[#fc9700] transition-colors">Motor Graders</Link></li>
            <li><Link to="/products/material-handling-equipment" className="hover:text-[#fc9700] transition-colors">Sugarcane Loaders</Link></li>
            <li><Link to="/products/material-handling-equipment" className="hover:text-[#fc9700] transition-colors">Industrial Scrap Handling</Link></li>
            <li><Link to="/products/tractor-attachments" className="hover:text-[#fc9700] transition-colors">Tractor Attachments</Link></li>
          </ul>
        </div>

        {/* Applications Directory Column */}
        <div className="space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-xs border-l-2 border-[#fc9700] pl-2">Industry Focus</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/applications/sugar" className="hover:text-[#fc9700] transition-colors">Sugar Industry Solutions</Link></li>
            <li><Link to="/applications/cotton" className="hover:text-[#fc9700] transition-colors">Cotton Bales & Handling</Link></li>
            <li><Link to="/applications/bio-coal" className="hover:text-[#fc9700] transition-colors">Bio Coal & Biomass Handling</Link></li>
            <li><Link to="/applications/road" className="hover:text-[#fc9700] transition-colors">Road & Infrastructure Works</Link></li>
            <li><Link to="/applications/paper" className="hover:text-[#fc9700] transition-colors">Paper Mill Raw Handling</Link></li>
          </ul>
        </div>

        {/* Corporate Office & Contact Info */}
        <div className="space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-xs border-l-2 border-[#fc9700] pl-2">Contact Desk</h4>
          <p className="text-xs leading-relaxed text-slate-400">
            <strong>Shree Sadar Machineries Pvt. Ltd.</strong><br />
            Industrial Zone Plot 44-B,<br />
            New Delhi, India
          </p>
          <div className="text-xs space-y-1">
            <p><strong>Email:</strong> info@shreesadarequipments.com</p>
            <p><strong>Phone:</strong> +91 9592463260</p>
            <p><strong>Toll-Free:</strong> 1800-419-RJMT</p>
          </div>
        </div>

      </div>

      {/* Bottom Footer Section */}
      <div className="bg-slate-950 py-6 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
          <p>© {new Date().getFullYear()} MD WEB SOFT. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#fc9700] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#fc9700] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#fc9700] transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
