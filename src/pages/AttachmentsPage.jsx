import { useState } from 'react'
import { Link } from 'react-router-dom'

const ATTACHMENT_MODELS = [
  {
    name: 'S-2216 II – Backhoe Loader',
    desc: 'BULL Agri series attachment is an innovation that contributes to India\'s Agricultural Industry and Productivity. This backhoe is easily detachable and attachable from the tractor within 8 to 12 minutes.',
    image: '/Image/s-2216-1.webp',
    metric: {
      digDepth: '3.60 m',
      reach: '4.20 m',
      tractorPower: '45+ HP',
      bucketCap: '0.20 cu.m'
    },
    imperial: {
      digDepth: '11.8 ft',
      reach: '13.8 ft',
      tractorPower: '45+ HP',
      bucketCap: '0.26 cu.yd'
    }
  },
  {
    name: 'S-2212 II – Loaders',
    desc: 'BULL Agri series loader attachment features self-leveling linkages, heavy-duty mounting frameworks, and single-joystick controls, built to speed up crop handling.',
    image: '/Image/S-2212-–-Loaders-1.webp',
    metric: {
      liftCap: '1,000 kg',
      dumpHeight: '3.30 m',
      tractorPower: '45-60 HP',
      bucketCap: '0.70 cu.m'
    },
    imperial: {
      liftCap: '2,200 lbs',
      dumpHeight: '10.8 ft',
      tractorPower: '45-60 HP',
      bucketCap: '0.91 cu.yd'
    }
  },
  {
    name: 'S-2219 Loaders',
    desc: 'S-2219 loaders are high performance attachments suitable for agriculture and industrial segments, featuring detachable buckets and quick-change hooks.',
    image: '/Image/S-2219-1.webp',
    metric: {
      liftCap: '1,200 kg',
      dumpHeight: '3.80 m',
      tractorPower: '50-65 HP',
      bucketCap: '0.80 cu.m'
    },
    imperial: {
      liftCap: '2,640 lbs',
      dumpHeight: '12.4 ft',
      tractorPower: '50-65 HP',
      bucketCap: '1.04 cu.yd'
    }
  },
  {
    name: 'S-2224 – Magic Loader',
    desc: 'Front end loader designed for medium tractors, with self-leveling and multi-utility attachments, making it the most cost-efficient magic loader on the market.',
    image: '/Image/S-2224-1.webp',
    metric: {
      liftCap: '900 kg',
      dumpHeight: '3.10 m',
      tractorPower: '40-55 HP',
      bucketCap: '0.60 cu.m'
    },
    imperial: {
      liftCap: '1,980 lbs',
      dumpHeight: '10.1 ft',
      tractorPower: '40-55 HP',
      bucketCap: '0.78 cu.yd'
    }
  },
  {
    name: 'S-2225 – Single Boom Grabber',
    desc: 'Heavy-duty agricultural grapple loader engineered specifically for cane harvest mills, biomass logistics, and forestry loading applications.',
    image: '/Image/S-2225-3.webp',
    metric: {
      liftCap: '800 kg',
      dumpHeight: '4.50 m',
      tractorPower: '50+ HP',
      bucketCap: 'Grapple Claw'
    },
    imperial: {
      liftCap: '1,760 lbs',
      dumpHeight: '14.8 ft',
      tractorPower: '50+ HP',
      bucketCap: 'Grapple Claw'
    }
  }
]

export default function AttachmentsPage() {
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
          <span className="font-semibold text-slate-700">Tractor Attachments</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 items-stretch bg-slate-900 text-white min-h-[300px]">
          <div className="lg:col-span-5 bg-[#1e2022] p-8 md:p-12 flex flex-col justify-center space-y-4">
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#fc9700] tracking-tight">
              TRACTOR ATTACHMENTS
            </h1>
            <h2 className="text-sm font-bold text-amber-500">BULL Agri Series</h2>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
              Convert your utility tractors into industrial grade earthmovers. BULL Agri series attachments contribute to India's Agricultural Industry and Productivity, easily detachable and mountable.
            </p>
          </div>
          <div className="lg:col-span-5 h-60 lg:h-auto overflow-hidden">
            <img src="/Image/s-2216-1.webp" alt="Tractor Attachments banner" className="w-full h-full object-cover opacity-85" />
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
        {ATTACHMENT_MODELS.map((model) => {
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
                    {spec.digDepth && (
                      <div>
                        <span className="text-slate-400 block font-bold">Max. Dig Depth</span>
                        <span className="font-extrabold text-slate-800">{spec.digDepth}</span>
                      </div>
                    )}
                    {spec.liftCap && (
                      <div>
                        <span className="text-slate-400 block font-bold">Max. Lift Capacity</span>
                        <span className="font-extrabold text-slate-800">{spec.liftCap}</span>
                      </div>
                    )}
                    {spec.dumpHeight && (
                      <div>
                        <span className="text-slate-400 block font-bold">Max. Dump Height</span>
                        <span className="font-extrabold text-slate-800">{spec.dumpHeight}</span>
                      </div>
                    )}
                    {spec.reach && (
                      <div>
                        <span className="text-slate-400 block font-bold">Max. Forward Reach</span>
                        <span className="font-extrabold text-slate-800">{spec.reach}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-slate-400 block font-bold">Required Tractor</span>
                      <span className="font-extrabold text-slate-800">{spec.tractorPower}</span>
                    </div>
                    {spec.bucketCap && (
                      <div>
                        <span className="text-slate-400 block font-bold">Bucket Capacity</span>
                        <span className="font-extrabold text-slate-800">{spec.bucketCap}</span>
                      </div>
                    )}
                    {spec.rotation && (
                      <div>
                        <span className="text-slate-400 block font-bold">Rotator Controls</span>
                        <span className="font-extrabold text-slate-800">{spec.rotation}</span>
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
