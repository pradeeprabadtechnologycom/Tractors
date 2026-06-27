import { useState } from 'react'
import { Link } from 'react-router-dom'

const GRADER_MODELS = [
  {
    name: 'S-3218 MINI GRADER',
    desc: 'Compact precision grader: 57 H.P, 2 W.D, B.S – III engine specifications, optimized for local village road infrastructure works and narrow passes.',
    image: '/Image/MG-5-1320.webp',
    metric: {
      bladeWidth: '2.50 m (8 ft)',
      operatingWeight: '5,600 kg',
      power: '42.5 kW (57 HP)',
      maxSpeed: '32 km/h'
    },
    imperial: {
      bladeWidth: '8.2 ft',
      operatingWeight: '12,320 lbs',
      power: '57 HP',
      maxSpeed: '19.8 mph'
    }
  },
  {
    name: 'S-90 ROADKING',
    desc: 'Flagship mid-tier grader: 90 H.P Kirloskar Engine & Carraro Transmission, 4 W.D – B.S III. Standard dual-hydraulic side-shift blade controls.',
    image: '/Image/MG-5-1320.webp',
    metric: {
      bladeWidth: '3.05 m (10 ft)',
      operatingWeight: '8,400 kg',
      power: '67 kW (90 HP)',
      maxSpeed: '38 km/h'
    },
    imperial: {
      bladeWidth: '10.0 ft',
      operatingWeight: '18,480 lbs',
      power: '90 HP',
      maxSpeed: '23.6 mph'
    }
  },
  {
    name: 'MG-5 ROADKING',
    desc: 'Heavy grading operations machine: 101 H.P Ashok Leyland Engine & Carraro Transmission, 4 W.D – B.S IV.',
    image: '/Image/MG-5-1320.webp',
    metric: {
      bladeWidth: '3.35 m (11 ft)',
      operatingWeight: '9,800 kg',
      power: '75 kW (101 HP)',
      maxSpeed: '40 km/h'
    },
    imperial: {
      bladeWidth: '11.0 ft',
      operatingWeight: '21,560 lbs',
      power: '101 HP',
      maxSpeed: '24.8 mph'
    }
  },
  {
    name: 'MG-5 ROADKING PLUS 4X4 MOTOR GRADER',
    desc: 'Latest innovative Motor Grader: 101 H.P Ashok Leyland Engine & Carraro Transmission, 4 W.D with ROPS & FOPS safety cabins. Offers improved performance, higher efficiency, and compliance with latest emission standards.',
    image: '/Image/MG-5-1320.webp',
    metric: {
      bladeWidth: '3.35 m (11 ft)',
      operatingWeight: '10,200 kg',
      power: '75 kW (101 HP)',
      maxSpeed: '40 km/h'
    },
    imperial: {
      bladeWidth: '11.0 ft',
      operatingWeight: '22,440 lbs',
      power: '101 HP',
      maxSpeed: '24.8 mph'
    }
  }
]

export default function GraderPage() {
  const [isImperial, setIsImperial] = useState(false)

  return (
    <div className="bg-[#f3f4f6] text-slate-800 min-h-screen pb-16">

      {/* Top Banner section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 text-xs text-slate-500 flex gap-2 items-center">
          <Link to="/" className="hover:text-slate-800 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-slate-800 transition-colors">Products</Link>
          <span>/</span>
          <Link to="/products/machines" className="hover:text-slate-800 transition-colors">Machines</Link>
          <span>/</span>
          <span className="font-semibold text-slate-700">Motor Graders</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 items-stretch bg-slate-950 text-white min-h-[300px]">
          <div className="lg:col-span-5 bg-[#1e2022] p-8 md:p-12 flex flex-col justify-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#fc9700] tracking-tight">
              MOTOR GRADER
            </h1>
            <h2 className="text-sm font-bold text-amber-500">Pioneering Motor Grader Excellence in India</h2>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
              Shree Sadar is a leading developer to manufacture motor graders with high H.P Engines, setting new benchmarks in the industry. Offers a range of motor graders that are successfully operating in the market. With a proven track record of success, performance, durability, and efficiency.
            </p>
          </div>
          <div className="lg:col-span-5 h-60 lg:h-auto overflow-hidden">
            <img src="/Image/MG-5-1320.webp" alt="Motor Grader banner" className="w-full h-full object-cover opacity-85" />
          </div>
        </div>
      </section>

      {/* Metric/Imperial panel */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex items-center justify-between">

        {/* Toggle Switch */}
        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold ${!isImperial ? 'text-slate-900' : 'text-slate-400'}`}>Metric</span>
          <button
            onClick={() => setIsImperial(!isImperial)}
            className="w-10 h-5 bg-slate-300 rounded-full relative focus:outline-none transition-colors"
          >
            <div className={`w-4 h-4 bg-[#fc9700] rounded-full absolute top-0.5 transition-all ${isImperial ? 'left-5.5' : 'left-0.5'}`}></div>
          </button>
          <span className={`text-xs font-bold ${isImperial ? 'text-slate-900' : 'text-slate-400'}`}>Imperial</span>
        </div>

        {/* Action tags */}
        <div className="flex gap-2">
          <button className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-extrabold px-4 py-2 rounded flex items-center gap-1 cursor-pointer">Compare</button>
          <button className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-extrabold px-4 py-2 rounded flex items-center gap-1 cursor-pointer">Filter</button>
        </div>
      </section>

      {/* Product Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {GRADER_MODELS.map((model) => {
          const spec = isImperial ? model.imperial : model.metric
          return (
            <div key={model.name} className="bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden flex flex-col justify-between">

              <div className="p-6 grid grid-cols-1 md:grid-cols-10 gap-6">

                {/* Left side preview */}
                <div className="md:col-span-4 h-40 bg-slate-50 border border-slate-100 rounded overflow-hidden flex items-center justify-center">
                  <img src={model.image} alt={model.name} className="w-full h-full object-contain p-2 opacity-95" />
                </div>

                {/* Right specs list */}
                <div className="md:col-span-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xs font-bold text-slate-900">{model.name}</h2>
                    <button className="border border-slate-300 hover:border-slate-500 text-slate-600 font-bold text-[10px] px-2 py-1 rounded">
                      + Compare
                    </button>
                  </div>

                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    {model.desc}
                  </p>

                  {/* Specs matrix */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-2 text-[10px] border-t border-slate-100">
                    <div>
                      <span className="text-slate-400 block font-bold">Blade Width</span>
                      <span className="font-extrabold text-slate-800">{spec.bladeWidth}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-bold">Operating Weight</span>
                      <span className="font-extrabold text-slate-800">{spec.operatingWeight}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-bold">Max. Engine Power</span>
                      <span className="font-extrabold text-slate-800">{spec.power}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-bold">Max. Travel Speed</span>
                      <span className="font-extrabold text-slate-800">{spec.maxSpeed}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom buttons */}
              <div className="grid grid-cols-2 text-xs font-bold border-t border-slate-150">
                <Link
                  to={`/contact?subject=Price Request for ${model.name}`}
                  className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 py-3 text-center transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  Request price
                </Link>
                <button
                  onClick={() => alert(`Brochure for Shree Sadar ${model.name} is downloading.`)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 py-3 text-center transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                  Download Brochure
                </button>
              </div>

            </div>
          )
        })}
      </section>

    </div>
  )
}
