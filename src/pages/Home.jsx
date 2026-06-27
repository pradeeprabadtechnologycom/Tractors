import { useState } from 'react'
import { Link } from 'react-router-dom'

const PRODUCT_SELECTOR_DATA = {
  backhoe: {
    name: 'Backhoe Loaders',
    image: '/Image/S-3216-SUPER-BHL-Backhoe.webp',
    title: 'Better today, even better tomorrow',
    desc: 'All wheeled construction machines from Shree Sadar will start following the new Stage V emission standards from January 1, 2026. Shree Sadar Stage V wheeled machines range is engineered to reduce environmental impact while delivering top-notch performance. Investing in our equipment means contributing to a greener future and building more responsibly. Together, let\'s embrace advanced technology and sustainability, creating a stronger foundation for a better tomorrow with our Stage V machines.',
    buttonText: 'Explore Backhoe Loaders'
  },
  excavator: {
    name: 'Excavators',
    image: '/Image/MG-5-1320.webp',
    title: 'Precision Digging and Peak Efficiency',
    desc: 'Shree Sadar Heavy Excavators are designed for heavy mining and earth excavation. High-torque engines work in combination with intelligent hydraulics to minimize cycle times while cutting down fuel consumption. Operator visibility and safety structural designs ensure maximum workplace peace of mind.',
    buttonText: 'Explore Heavy Excavators'
  },
  mini: {
    name: 'Mini Excavators',
    image: '/Image/MG-5-1320.webp',
    title: 'Compact Power for Urban Spaces',
    desc: 'Tailored for narrow lanes and tight drainage projects, Shree Sadar Mini Excavators combine robust digging forces with zero tail-swing capability. Perfect for local utilities, internal demolition works, and landscaping.',
    buttonText: 'Explore Mini Excavators'
  },
  skidsteer: {
    name: 'Skid Steer Loaders',
    image: '/Image/s-2216-1.webp',
    title: 'Versatile Attachments Platform',
    desc: 'With a radial loader geometry and small turning circle, our Skid Steers operate seamlessly inside confined livestock sheds, factory rooms, and scrap depots. Switch attachments quickly with our quick-coupler valve.',
    buttonText: 'Explore Skid Steers'
  },
  telehandler: {
    name: 'Telehandlers',
    image: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Grab.webp',
    title: 'Reach and Lift Height Unmatched',
    desc: 'JCB-inspired telescopic handlers constructed to move payloads across high warehouse shelves and agricultural stacks. Features standard 4-wheel steering controls and proportional hydraulic boom reach mechanisms.',
    buttonText: 'Explore Telehandlers'
  },
  loader: {
    name: 'Wheel Loaders',
    image: '/Image/S-3216-SUPER-loder.webp',
    title: 'Bulk Handling Masterclass',
    desc: 'Shree Sadar Wheeled Loaders deliver heavy-duty loading performance. Large shovel bucket capacities combined with massive breakout force speeds up cargo shifts at concrete mixing yards and bulk sugarcane mills.',
    buttonText: 'Explore Wheel Loaders'
  }
}

export default function Home() {
  const [activeProduct, setActiveProduct] = useState('backhoe')

  return (
    <div className="w-full bg-white text-slate-800 font-sans flex flex-col">

      {/* 1. Hero Promo Section */}
      <section className="w-full">
        <div className="relative w-full h-[320px] md:h-[480px] bg-slate-900 overflow-hidden">
          {/* Main group shot banner */}
          <img
            src="/Image/S-3216-SUPER-BHL-Backhoe.webp"
            alt="Shree Sadar Machinery Lineup"
            className="w-full h-full object-cover object-center opacity-75"
          />
          {/* Subtle dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
        </div>

        {/* Hero Bottom Offers Content */}
        {/* <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10 space-y-4">
          <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Explore our exciting offers today
          </h1>
          <p className="text-slate-500 text-xs md:text-sm max-w-xl">
            Unlock new possibilities with Shree Sadar Backhoe, Excavator and Telehandler.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link 
              to="/products/construction-equipments"
              className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-5 rounded shadow-sm hover:shadow transition-all"
            >
              Backhoe Offers
            </Link>
            <Link 
              to="/products/material-handling-equipment"
              className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-5 rounded shadow-sm hover:shadow transition-all"
            >
              Telehandler Offers
            </Link>
            <Link 
              to="/products/motor-grader"
              className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-5 rounded shadow-sm hover:shadow transition-all"
            >
              Excavator Offers
            </Link>
          </div>
        </div> */}

      </section>

      {/* 2. Product Selector Icons Row */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-5 border-t border-slate-100">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight mb-8">Select your product</h2>

        {/* Horizontal icons listing */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-4 border-b border-slate-200 pb-6">
          {Object.entries(PRODUCT_SELECTOR_DATA).map(([key, data]) => {
            const isSelected = activeProduct === key
            return (
              <button
                key={key}
                onClick={() => setActiveProduct(key)}
                className="flex flex-col items-center gap-3 cursor-pointer group focus:outline-none"
              >
                {/* SVG Outline Icon based on category */}
                <div className={`w-16 h-12 flex items-center justify-center transition-all ${isSelected ? 'text-[#fc9700] scale-110' : 'text-slate-400 group-hover:text-slate-700'}`}>
                  {key === 'backhoe' && (
                    <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path d="M2 17h6m0 0v-4h4v4m-4 0h10M3 17a2 2 0 11-4 0 2 2 0 014 0zm14 0a2 2 0 11-4 0 2 2 0 014 0zm-6-8h4l2 4M8 13V9l3-2h4v6" />
                    </svg>
                  )}
                  {key === 'excavator' && (
                    <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path d="M1 18h16M3 14h10m-8 4v-4m6 4v-4m5 4h5M2 18a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm14 0a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM10 10l3-5 5 4-4 5H9" />
                    </svg>
                  )}
                  {key === 'mini' && (
                    <svg className="w-10 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path d="M2 18h10m-6-4h4v4M1 18a1 1 0 11-2 0 1 1 0 012 0zm10 0a1 1 0 11-2 0 1 1 0 012 0zM7 10l2-4 3 2-2 6" />
                    </svg>
                  )}
                  {key === 'skidsteer' && (
                    <svg className="w-10 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path d="M3 16h10M4 16a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0zm-7-6h4v6H7zm-3 2l6-4" />
                    </svg>
                  )}
                  {key === 'telehandler' && (
                    <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path d="M2 16h14m-12 0a2 2 0 11-4 0 2 2 0 014 0zm12 0a2 2 0 11-4 0 2 2 0 014 0zm-6-9l8 2M5 11l5-6h7v10" />
                    </svg>
                  )}
                  {key === 'loader' && (
                    <svg className="w-12 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                      <path d="M2 17h14m-12 0a2 2 0 11-4 0 2 2 0 014 0zm12 0a2 2 0 11-4 0 2 2 0 014 0zm-8-7h6l2 4H6zm10 4l4-5" />
                    </svg>
                  )}
                </div>

                {/* Text Label */}
                <span className={`text-xs font-bold transition-colors ${isSelected ? 'text-[#fc9700]' : 'text-slate-600 group-hover:text-slate-900'}`}>
                  {data.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Product Layout View */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 pt-10 items-center">
          {/* Left Visual */}
          <div className="lg:col-span-3 h-64 md:h-80 bg-slate-50 border border-slate-100 rounded-xl overflow-hidden shadow-md flex items-center justify-center">
            <img
              src={PRODUCT_SELECTOR_DATA[activeProduct].image}
              alt={PRODUCT_SELECTOR_DATA[activeProduct].name}
              className="w-full h-full object-contain p-4 opacity-95"
            />
          </div>

          {/* Right Copy */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 leading-tight">
              {PRODUCT_SELECTOR_DATA[activeProduct].title}
            </h3>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              {PRODUCT_SELECTOR_DATA[activeProduct].desc}
            </p>
            <div className="pt-2">
              <Link
                to={
                  activeProduct === 'telehandler' || activeProduct === 'loader'
                    ? '/products/material-handling-equipment'
                    : activeProduct === 'excavator' || activeProduct === 'mini'
                      ? '/products/motor-grader'
                      : '/products/construction-equipments'
                }
                className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2.5 px-6 rounded transition-all"
              >
                {PRODUCT_SELECTOR_DATA[activeProduct].buttonText}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Stage V Secondary Detail segment */}
      <section className="bg-slate-50 py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Text */}
          <div className="space-y-4 pr-0 lg:pr-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              To know more about Shree Sadar Stage V
            </h2>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              Shree Sadar Stage V machinery ranges are perfect for businesses looking to get ahead of the competition. They are designed to excel today and set new standards for tomorrow.
            </p>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              By integrating cutting-edge technology with exceptional efficiency, these machines not only enhance performance but also prioritize sustainability. Our range of machinery comes with a lower cost of ownership along with many other benefits which make it a perfect choice for your business.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2.5 px-6 rounded transition-all"
              >
                Learn more
              </Link>
            </div>
          </div>

          {/* Right Visual */}
          <div className="h-64 md:h-80 bg-slate-50 border border-slate-100 rounded-xl overflow-hidden shadow-md flex items-center justify-center">
            <img
              src="/Image/S-3216-SUPER-L-Telescopic-Loader-with-Standard.webp"
              alt="Shree Sadar Stage V Machinery"
              className="w-full h-full object-contain p-4 opacity-95"
            />
          </div>
        </div>
      </section>

      {/* 4. Services & Support Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 border-t border-slate-100">
        <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-8">Services & Support</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="h-44 bg-slate-950 overflow-hidden">
                <img src="/Image/S-3216-SUPER-BHL-Backhoe.webp" alt="Parts Online" className="w-full h-full object-cover opacity-85" />
              </div>
              <div className="p-5 space-y-3">
                <h3 className="font-extrabold text-slate-900 text-sm">Buy genuine Shree Sadar parts online today!</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Shree Sadar parts online platform offers seamless access to thousands of authentic components - delivered directly to you or collected at your local dealer.
                </p>
              </div>
            </div>
            <div className="p-5 pt-0">
              <Link
                to="/service"
                className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-4 rounded transition-all"
              >
                Shop now
              </Link>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="h-44 bg-slate-950 overflow-hidden">
                <img src="/Image/S-3216-SUPER-L-Loader-with-Grab.webp" alt="Maintenance Services" className="w-full h-full object-cover opacity-85" />
              </div>
              <div className="p-5 space-y-3">
                <h3 className="font-extrabold text-slate-900 text-sm">Shree Sadar Services</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Shree Sadar maintenance services to help you run efficiently, reduce costs, and minimize any downtime - so you can keep doing what you do best.
                </p>
              </div>
            </div>
            <div className="p-5 pt-0">
              <Link
                to="/service"
                className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-4 rounded transition-all"
              >
                Learn more
              </Link>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="h-44 bg-slate-950 overflow-hidden">
                <img src="/Image/MG-5-1320.webp" alt="Parts Catalog" className="w-full h-full object-cover opacity-85" />
              </div>
              <div className="p-5 space-y-3">
                <h3 className="font-extrabold text-slate-900 text-sm">Shree Sadar Parts</h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Take a look at our Shree Sadar parts catalogue to learn more about relying on genuine parts for a longer and stronger machine life.
                </p>
              </div>
            </div>
            <div className="p-5 pt-0">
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
