import { useState } from 'react'
import { Link } from 'react-router-dom'

const CONSTRUCTION_MODELS = [
  {
    name: 'S-3216 SUPER PLUS BHL – Backhoe Loader',
    desc: 'Company introduced a cost efficient with latest stage 5 technology S-3216 SUPER PLUS BHL backhoe Loader ensuring reliability, fuel efficient, comfort, powerful & productive performance.',
    image: '/Image/S-3216-SUPER-BHL-Backhoe.webp',
    metric: {
      digDepth: '4.77 m',
      shovelCap: '1.0 m³',
      power: '55 kW (74 HP)',
      dumpHeight: '2.74 m',
      bucketCap: '0.26 m³'
    },
    imperial: {
      digDepth: '15.6 ft',
      shovelCap: '1.3 cu.yd',
      power: '74 HP',
      dumpHeight: '9.0 ft',
      bucketCap: '0.34 cu.yd'
    }
  },
  {
    name: 'S-3216 SUPER PLUS L – Loader',
    desc: 'Highly productive front-loading machine designed to efficiently handle all earthwork and bulk agricultural loading tasks at a low cost.',
    image: '/Image/S-3216-SUPER-loder.webp',
    metric: {
      digDepth: '--',
      shovelCap: '1.1 m³',
      power: '55 kW (74 HP)',
      dumpHeight: '2.74 m',
      bucketCap: '--'
    },
    imperial: {
      digDepth: '--',
      shovelCap: '1.4 cu.yd',
      power: '74 HP',
      dumpHeight: '9.0 ft',
      bucketCap: '--'
    }
  }
]

export default function ConstructionPage() {
  const [isImperial, setIsImperial] = useState(false)

  const handleBrochureDownload = (name) => {
    alert(`Brochure for Shree Sadar ${name} is downloading in the background.`);
  }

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
          <span className="font-semibold text-slate-700">Construction Equipments</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 items-stretch bg-slate-900 text-white min-h-[300px]">
          <div className="lg:col-span-5 bg-[#1e2022] p-8 md:p-12 flex flex-col justify-center space-y-4">
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#fc9700] tracking-tight">
              CONSTRUCTION EQUIPMENTS
            </h1>
            <h2 className="text-sm font-bold text-amber-500">Shree Sadar Company Is A Trusted Name In The Backhoe Loader Market</h2>
            <p className="text-slate-300 text-xs leading-relaxed font-light">
              With hard work, dedication, use of latest technology, commitment to excellence, customer satisfaction & vast experience of over more than 35 years in the field of backhoe loader. Company introduced S-3216 SUPER PLUS BHL ensuring reliability, fuel efficiency, power & productive performance.
            </p>
            <p className="text-slate-300 text-xs leading-relaxed font-light">
              This powerful machine is designed to efficiently handle all earthwork tasks at a low cost, providing customers with maximum benefits within a limited budget. This is a Make in India Backhoe Loader S-3216 SUPER BHL PLUS.
            </p>
          </div>
          <div className="lg:col-span-5 h-60 lg:h-auto overflow-hidden">
            <img src="/Image/S-3216-SUPER-BHL-Backhoe.webp" alt="Construction Equipment banner" className="w-full h-full object-cover opacity-85" />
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

      {/* Product Cards Grid (2 Columns) */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {CONSTRUCTION_MODELS.map((model) => {
          const spec = isImperial ? model.imperial : model.metric
          return (
            <div key={model.name} className="bg-white border border-slate-200 shadow-sm rounded-lg overflow-hidden flex flex-col justify-between">

              <div className="p-6 grid grid-cols-1 md:grid-cols-10 gap-6">

                {/* Left side preview */}
                <div className="md:col-span-4 h-40 bg-slate-50 border border-slate-100 rounded overflow-hidden flex items-center justify-center">
                  <img src={model.image} alt={model.name} className="w-full h-full object-contain p-2 opacity-95" />
                </div>

                {/* Right side specs */}
                <div className="md:col-span-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-sm font-bold text-slate-900">{model.name}</h2>
                    <button className="border border-slate-300 hover:border-slate-500 text-slate-600 font-bold text-[10px] px-2 py-1 rounded">
                      + Compare
                    </button>
                  </div>

                  <p className="text-slate-500 text-[11px] leading-relaxed">
                    {model.desc}
                  </p>

                  {/* Specs matrix */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-2 text-[10px] border-t border-slate-100">
                    {spec.digDepth !== '--' && (
                      <div>
                        <span className="text-slate-400 block font-bold">Max. Dig Depth</span>
                        <span className="font-extrabold text-slate-800">{spec.digDepth}</span>
                      </div>
                    )}
                    {spec.shovelCap && (
                      <div>
                        <span className="text-slate-400 block font-bold">Loader Shovel Capacity</span>
                        <span className="font-extrabold text-slate-800">{spec.shovelCap}</span>
                      </div>
                    )}
                    {spec.power && (
                      <div>
                        <span className="text-slate-400 block font-bold">Max. Engine Power</span>
                        <span className="font-extrabold text-slate-800">{spec.power}</span>
                      </div>
                    )}
                    {spec.dumpHeight && (
                      <div>
                        <span className="text-slate-400 block font-bold">Loader Dump Height</span>
                        <span className="font-extrabold text-slate-800">{spec.dumpHeight}</span>
                      </div>
                    )}
                    {spec.bucketCap !== '--' && (
                      <div>
                        <span className="text-slate-400 block font-bold">Bucket Capacity</span>
                        <span className="font-extrabold text-slate-800">{spec.bucketCap}</span>
                      </div>
                    )}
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
                  onClick={() => handleBrochureDownload(model.name)}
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
