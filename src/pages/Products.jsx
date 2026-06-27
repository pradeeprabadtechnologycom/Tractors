import { Link } from 'react-router-dom'

export default function Products() {
  return (
    <div className="bg-[#f3f4f6] text-slate-800 min-h-screen pb-16">

      {/* Breadcrumbs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 text-xs text-slate-500 flex gap-2 items-center">
          <Link to="/" className="hover:text-slate-800">Home</Link>
          <span>/</span>
          <span className="font-semibold text-slate-700">Products</span>
        </div>

        {/* Title Banner */}
        <div className="bg-[#1e2022] text-white py-12 px-8 md:px-12">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#fc9700] tracking-tight">
              Products
            </h1>
          </div>
        </div>
      </div>

      {/* Directory Cards Grid (3 Columns) */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1: Machines */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <Link to="/products/machines" className="block">
              <div className="h-64 bg-slate-55 border-b border-slate-100 overflow-hidden relative flex items-center justify-center">
                <img
                  src="/Image/S-3216-SUPER-BHL-Backhoe.webp"
                  alt="Shree Sadar Machines"
                  className="w-full h-full object-contain p-4 opacity-95 group-hover:scale-102 transition-transform duration-350"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-amber-500 transition-colors">
                  Machines
                </h2>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                  Browse our full range of heavy engineering equipment, backhoes, excavators, loaders, and road rollers.
                </p>
              </div>
            </Link>
            <div className="p-6 pt-0">
              <Link
                to="/products/machines"
                className="text-xs font-bold text-[#fc9700] group-hover:text-amber-500 flex items-center gap-1 uppercase tracking-wider"
              >
                View Machines &rarr;
              </Link>
            </div>
          </div>

          {/* Card 2: Attachments */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <Link to="/products/tractor-attachments" className="block">
              <div className="h-64 bg-slate-55 border-b border-slate-100 overflow-hidden relative flex items-center justify-center">
                <img
                  src="/Image/s-2216-1.webp"
                  alt="Shree Sadar Attachments"
                  className="w-full h-full object-contain p-4 opacity-95 group-hover:scale-102 transition-transform duration-350"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-amber-500 transition-colors">
                  Attachments
                </h2>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                  Heavy duty front loaders, rear backhoes, scrap grapple booms, and wood grabbers compatible with utility tractors.
                </p>
              </div>
            </Link>
            <div className="p-6 pt-0">
              <Link
                to="/products/tractor-attachments"
                className="text-xs font-bold text-[#fc9700] group-hover:text-amber-500 flex items-center gap-1 uppercase tracking-wider"
              >
                View Attachments &rarr;
              </Link>
            </div>
          </div>

          {/* Card 3: Powertrain for OEM */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <Link to="/contact?subject=OEM Powertrain Query" className="block">
              <div className="h-64 bg-slate-55 border-b border-slate-100 overflow-hidden relative flex items-center justify-center">
                <img
                  src="/Image/MG-5-1320.webp"
                  alt="Shree Sadar Powertrain"
                  className="w-full h-full object-contain p-4 opacity-95 group-hover:scale-102 transition-transform duration-350"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-slate-900 group-hover:text-amber-500 transition-colors">
                  Powertrain for OEM
                </h2>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed">
                  Shree Sadar custom driveline systems, heavy axle components, Kirloskar engines, and transmission units built for original equipment manufacturers.
                </p>
              </div>
            </Link>
            <div className="p-6 pt-0">
              <Link
                to="/contact?subject=OEM Powertrain Query"
                className="text-xs font-bold text-[#fc9700] group-hover:text-amber-500 flex items-center gap-1 uppercase tracking-wider"
              >
                Inquire Powertrains &rarr;
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}
