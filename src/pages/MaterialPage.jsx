import { useState } from 'react'
import { Link } from 'react-router-dom'

const MATERIAL_MODELS = [
  {
    name: 'S-3216 SUPER PLUS L – Loader with Grab Bucket',
    desc: 'High capacity front loader equipped with dual-claw hydraulic grab bucket, specifically engineered for biomass mills, sugar waste, and crop husks handling.',
    image: '/Image/S-3216-SUPER-L-Loader-with-Grab.webp',
    metric: {
      liftCap: '1,500 kg',
      liftHeight: '3.65 m',
      power: '55 kW (74 HP)',
      reach: '1.2 m'
    },
    imperial: {
      liftCap: '3,300 lbs',
      liftHeight: '12.0 ft',
      power: '74 HP',
      reach: '3.9 ft'
    }
  },
  {
    name: 'S-3216 SUPER PLUS THL – Telescopic Loader with Grab Bucket',
    desc: 'Telescopic extending boom arm system combined with a heavy-duty sugarcane and scrap grapple grabber claw to stack high cargo tiers.',
    image: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Grab.webp',
    metric: {
      liftCap: '2,500 kg',
      liftHeight: '7.0 m',
      power: '55 kW (74 HP)',
      reach: '3.7 m'
    },
    imperial: {
      liftCap: '5,500 lbs',
      liftHeight: '23.0 ft',
      power: '74 HP',
      reach: '12.1 ft'
    }
  },
  {
    name: 'S-3216 SUPER PLUS L – Telescopic Loader with Standard Bucket',
    desc: 'Versatile multi-purpose telescopic arm utility handler fitted with a standard clean shovel loader bucket for sand, concrete, and soil grading operations.',
    image: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Standard.webp',
    metric: {
      liftCap: '3,000 kg',
      liftHeight: '7.0 m',
      power: '55 kW (74 HP)',
      reach: '3.7 m'
    },
    imperial: {
      liftCap: '6,600 lbs',
      liftHeight: '23.0 ft',
      power: '74 HP',
      reach: '12.1 ft'
    }
  }
]

export default function MaterialPage() {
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
          <span className="font-semibold text-slate-700">Material Handling Equipment</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 items-stretch bg-slate-900 text-white min-h-[300px]">
          <div className="lg:col-span-5 bg-[#1e2022] p-8 md:p-12 flex flex-col justify-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#fc9700] tracking-tight">
              MATERIAL HANDLING EQUIPMENT
            </h1>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
              Shree Sadar Material Handlers and Telescopic Loaders are specifically designed to optimize work efficiency inside bagasse piles, cotton yards, and heavy-duty logistics mills in India.
            </p>
          </div>
          <div className="lg:col-span-5 h-60 lg:h-auto overflow-hidden">
            <img src="/Image/S-3216-SUPER-L-Telescopic-Loader-with-Grab.webp" alt="Material Handling banner" className="w-full h-full object-cover opacity-85" />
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
        {MATERIAL_MODELS.map((model) => {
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
                      <span className="text-slate-400 block font-bold">Max. Lift Capacity</span>
                      <span className="font-extrabold text-slate-800">{spec.liftCap}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-bold">Max. Lift Height</span>
                      <span className="font-extrabold text-slate-800">{spec.liftHeight}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-bold">Max. Engine Power</span>
                      <span className="font-extrabold text-slate-800">{spec.power}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-bold">Max. Forward Reach</span>
                      <span className="font-extrabold text-slate-800">{spec.reach}</span>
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
