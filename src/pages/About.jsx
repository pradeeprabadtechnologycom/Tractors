export default function About() {
  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 space-y-12">

        {/* Intro */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">ABOUT Shree Sadar MACHINERY</span>
          <h1 className="text-3xl md:text-4xl font-black text-slate-800 tracking-tight">Pioneering Heavy Duty Loader Systems</h1>
          <p className="text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Shree Sadar is an Indian engineering corporation specializing in loaders, backhoes, and motor graders. We support agricultural harvests, biomass processing plants, and urban road works with heavy equipment.
          </p>
        </div>

        {/* Manufacturing Facilities */}
        <div className="bg-white border border-slate-205 shadow-md rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">State-of-the-Art Production</h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Our main fabrication and assembly yards in Delhi NCR leverage robotic welding lines, computerized metal cutting tables, and automated stress testing facilities to build heavy chassis structures.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              Every backhoe loader and motor grader goes through rigorous calibration checks before leaving the factory line.
            </p>
          </div>
          <div className="bg-slate-100 p-6 rounded-xl border border-slate-200 grid grid-cols-2 gap-4 text-center">
            <div className="bg-white p-3 rounded-lg shadow-sm border">
              <span className="text-xl font-black text-slate-800">12,000+</span>
              <p className="text-[10px] text-slate-400 mt-1 uppercase">Sq.m Facility</p>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border">
              <span className="text-xl font-black text-slate-800">4,500+</span>
              <p className="text-[10px] text-slate-400 mt-1 uppercase">Active Fleet</p>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border">
              <span className="text-xl font-black text-slate-800">38+</span>
              <p className="text-[10px] text-slate-400 mt-1 uppercase">Dealer Points</p>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border">
              <span className="text-xl font-black text-slate-800">100%</span>
              <p className="text-[10px] text-slate-400 mt-1 uppercase">Made in India</p>
            </div>
          </div>
        </div>

        {/* Corporate Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border p-6 rounded-xl space-y-2">
            <h3 className="font-extrabold text-slate-800 text-sm border-b pb-2">Customer First</h3>
            <p className="text-xs text-slate-500 leading-relaxed">We optimize machine downtime through telemetry alarms and rapid dealership dispatch systems.</p>
          </div>
          <div className="bg-white border p-6 rounded-xl space-y-2">
            <h3 className="font-extrabold text-slate-800 text-sm border-b pb-2">Green Biomass</h3>
            <p className="text-xs text-slate-500 leading-relaxed">We develop specialized agricultural attachment loader scoops that facilitate green fuel recycling operations.</p>
          </div>
          <div className="bg-white border p-6 rounded-xl space-y-2">
            <h3 className="font-extrabold text-slate-800 text-sm border-b pb-2">Precision Grading</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Our motor grader hydraulics enable builders to form high-precision grading road slopes easily.</p>
          </div>
        </div>

      </div>
    </div>
  )
}
