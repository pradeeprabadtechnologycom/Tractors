import { Link } from 'react-router-dom'

const MACHINE_CATEGORIES = [
  {
    name: 'Agricultural Tractors',
    link: '/products/tractor-attachments',
    svg: (
      <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M4 17h16M5 17a2 2 0 11-4 0 2 2 0 014 0zm14 0a2 2 0 11-4 0 2 2 0 014 0zm-8-8h4l2 4M8 13V9l3-2h4v6" />
      </svg>
    )
  },
  {
    name: 'Backhoe Loaders',
    link: '/products/construction-equipments',
    svg: (
      <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M2 17h6m0 0v-4h4v4m-4 0h10M3 17a2 2 0 11-4 0 2 2 0 014 0zm14 0a2 2 0 11-4 0 2 2 0 014 0zm-6-8h4l2 4M8 13V9l3-2h4v6" />
      </svg>
    )
  },
  {
    name: 'Mini Excavators',
    link: '/products/motor-grader',
    svg: (
      <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M2 18h10m-6-4h4v4M1 18a1 1 0 11-2 0 1 1 0 012 0zm10 0a1 1 0 11-2 0 1 1 0 012 0zM7 10l2-4 3 2-2 6" />
      </svg>
    )
  },
  {
    name: 'Skid Steer Loaders',
    link: '/products/construction-equipments',
    svg: (
      <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M3 16h10M4 16a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zm-7-6h4v6H7zm-3 2l6-4" />
      </svg>
    )
  },
  {
    name: 'Telehandlers',
    link: '/products/material-handling-equipment',
    svg: (
      <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M2 16h14m-12 0a2 2 0 11-4 0 2 2 0 014 0zm12 0a2 2 0 11-4 0 2 2 0 014 0zm-6-9l8 2M5 11l5-6h7v10" />
      </svg>
    )
  },
  {
    name: 'Excavators',
    link: '/products/motor-grader',
    svg: (
      <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M1 18h16M3 14h10m-8 4v-4m6 4v-4m5 4h5M2 18a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm14 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM10 10l3-5 5 4-4 5H9" />
      </svg>
    )
  },
  {
    name: 'Wheel Loaders',
    link: '/products/material-handling-equipment',
    svg: (
      <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path d="M2 17h14m-12 0a2 2 0 11-4 0 2 2 0 014 0zm12 0a2 2 0 11-4 0 2 2 0 014 0zm-8-7h6l2 4H6zm10 4l4-5" />
      </svg>
    )
  }
]

export default function Machines() {
  return (
    <div className="bg-[#f3f4f6] text-slate-800 min-h-screen pb-16">

      {/* Top Breadcrumb row */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 text-xs text-slate-500 flex gap-2 items-center">
          <Link to="/" className="hover:text-slate-800">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-slate-800">Products</Link>
          <span>/</span>
          <span className="font-semibold text-slate-700">Machines</span>
        </div>

        {/* Dynamic group header banner */}
        <div className="grid grid-cols-1 lg:grid-cols-10 items-stretch bg-slate-900 text-white min-h-[320px]">
          <div className="lg:col-span-4 bg-[#1e2022] p-8 md:p-12 flex flex-col justify-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#fc9700] tracking-tight">
              Machines
            </h1>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
              Shree Sadar machinery plays a huge part in sculpting the modern world. From agriculture to construction, power generation and access, our machines are on site in over 150 countries around the globe. It's a fact that we're immensely proud of.
            </p>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
              In a world that's increasingly under pressure from environmental degradation, finding innovative and sustainable solutions to our customers' needs and managing the resources that go into our products is more important than ever.
            </p>
          </div>
          <div className="lg:col-span-6 h-64 lg:h-auto overflow-hidden relative">
            <img src="/Image/S-3216-SUPER-BHL-Backhoe.webp" alt="Shree Sadar Machines catalog lineup" className="w-full h-full object-cover opacity-85" />
          </div>
        </div>
      </section>

      {/* Grid of machines outline icons */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 bg-white border-b border-slate-200 mt-8 rounded-lg shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 text-center">
          {MACHINE_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={cat.link}
              className="flex flex-col items-center gap-3 p-4 rounded-lg border border-slate-100 hover:border-amber-400/80 hover:bg-slate-50 transition-all group"
            >
              <div className="text-slate-400 group-hover:text-[#fc9700] transition-colors scale-110">
                {cat.svg}
              </div>
              <span className="text-xs font-bold text-slate-700 group-hover:text-slate-900 transition-colors">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Services Row */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="h-48 bg-slate-900 overflow-hidden">
                <img src="/Image/S-3216-SUPER-L-Loader-with-Grab.webp" alt="Shree Sadar Services" className="w-full h-full object-cover opacity-85" />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-base font-extrabold text-slate-900">Shree Sadar Services</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Shree Sadar maintenance services to help you run efficiently, reduce costs, and minimize any downtime - so you can keep doing what you do best.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <Link
                to="/service"
                className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-4 rounded transition-all"
              >
                Learn more
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="h-48 bg-slate-900 overflow-hidden">
                <img src="/Image/S-3216-SUPER-BHL-Backhoe.webp" alt="Shree Sadar LiveLink" className="w-full h-full object-cover opacity-85" />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-base font-extrabold text-slate-900">Get maximum control with Shree Sadar LiveLink</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Increase uptime, reduce admin and get the metrics you need to make better decisions about your machines - learn more about LiveLink from Shree Sadar today.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <Link
                to="/service"
                className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-4 rounded transition-all"
              >
                Learn more
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="h-48 bg-slate-900 overflow-hidden">
                <img src="/Image/MG-5-1320.webp" alt="Shree Sadar Parts" className="w-full h-full object-cover opacity-85" />
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-base font-extrabold text-slate-900">Shree Sadar Parts</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Take a look at our Shree Sadar parts catalogue to learn more about relying on genuine parts for a longer and stronger machine life.
                </p>
              </div>
            </div>
            <div className="p-6 pt-0">
              <Link
                to="/service"
                className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-4 rounded transition-all"
              >
                Learn more
              </Link>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}
