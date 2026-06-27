import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const APPLICATIONS_DATA = {
  sugar: {
    title: 'Sugar Industry Solutions',
    subtitle: 'High-Efficiency Grapple Grabbers & Loaders for Sugarcane Processing',
    heroBg: '/Image/S-3216-SUPER-BHL-Backhoe.webp',
    desc: 'Sugarcane harvesting and milling require high-capacity material handling equipment that operates continuously. SEC-Shree Sadar offers specialized grapple attachments and loaders that handle bagasse, raw cane, and sugar waste with speed and safety.',
    benefits: [
      'Dual-claw grapple grabbers with high closing pressure prevents payload loss.',
      'Specialized sugarcane grab buckets stack cargo higher for maximum truck loading capacity.',
      'Heavy-duty cooling systems built to handle hot boiler ashes and dusty mill floors.'
    ],
    recommendedProducts: [
      {
        name: 'S-3216 SUPER PLUS THL – Telescopic Loader with Grab Bucket',
        image: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Grab.webp',
        desc: 'Telescopic extending boom arm system combined with sugarcane grapple grabber claw to stack high cargo tiers.',
        link: '/products/material-handling-equipment'
      },
      {
        name: 'S-2225 – Single Boom Grabber',
        image: '/Image/S-2225-3.webp',
        desc: 'Heavy-duty agricultural grapple loader engineered specifically for sugarcane mills and biomass logistics.',
        link: '/products/tractor-attachments'
      }
    ]
  },
  cotton: {
    title: 'Cotton Bales & Handling',
    subtitle: 'Soft & High-Volume Cotton Bale Handling Attachments',
    heroBg: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Grab.webp',
    desc: 'Cotton ginning and bale storage require precise loading without damaging the valuable fibers. Our specialized cotton grab buckets and standard wheel loaders are engineered to execute loading cycles quickly, optimizing warehouse space.',
    benefits: [
      'Smooth contact grab surfaces designed not to tear cotton packaging bags.',
      'High reach boom capability permits high stacking tiers in ginning mills.',
      'Quick-shift joystick controls for effortless loader navigation.'
    ],
    recommendedProducts: [
      {
        name: 'S-3216 SUPER PLUS L – Loader with Grab Bucket',
        image: '/Image/S-3216-SUPER-L-Loader-with-Grab.webp',
        desc: 'High capacity front loader equipped with dual-claw hydraulic grab bucket, specifically engineered for soft bulk cotton bales.',
        link: '/products/material-handling-equipment'
      },
      {
        name: 'S-2212 II – Loaders',
        image: '/Image/S-2212-–-Loaders-1.webp',
        desc: 'Tractor loader featuring self-leveling linkages, heavy-duty mounting frameworks for cotton mills.',
        link: '/products/tractor-attachments'
      }
    ]
  },
  'bio-coal': {
    title: 'Bio Coal & Biomass Handling',
    subtitle: 'Fuel Processing, Husk Stacking and Boiler Feed Material Handling',
    heroBg: '/Image/S-3216-SUPER-BHL-Backhoe.webp',
    desc: 'Biomass mills, bio-coal briquette operations, and husk depots process loose organic matter with extremely low bulk density. SEC-Shree Sadar high-capacity scrap loaders and telehandlers with huge shovel buckets handle high volumes of material with ease.',
    benefits: [
      'Huge bucket volumes (up to 1.1 m³) designed for light materials like husks and straw.',
      'Extremely high dump heights (up to 7 meters) to easily feed boilers and high cargo trailers.',
      'Protected hydraulic piping systems preventing damage from branches and loose trash.'
    ],
    recommendedProducts: [
      {
        name: 'S-3216 SUPER PLUS L – Loader with Grab Bucket',
        image: '/Image/S-3216-SUPER-L-Loader-with-Grab.webp',
        desc: 'Front loader equipped with dual-claw grab bucket, engineered for loose biomass and crop husks handling.',
        link: '/products/material-handling-equipment'
      },
      {
        name: 'S-3216 SUPER PLUS THL – Telescopic Loader with Grab Bucket',
        image: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Grab.webp',
        desc: 'Telescopic extending boom arm combined with grapple grabber claw to stack high cargo tiers in bio-coal yards.',
        link: '/products/material-handling-equipment'
      }
    ]
  },
  road: {
    title: 'Road & Infrastructure Works',
    subtitle: 'Precision Grading and Ground Compaction Engineering',
    heroBg: '/Image/MG-5-1320.webp',
    desc: 'Road building and soil grading require robust power and precision blade controls. Our line of motor graders and heavy loaders provides road contractors with fuel-efficient, powerful grading options to deliver flat, perfectly prepared roadways.',
    benefits: [
      'Ashok Leyland and Kirloskar engines delivering high grader torque at low RPMs.',
      'Precision hydraulic control systems allowing micro-adjustments to the grader blade angle.',
      'Robust 4-wheel-drive systems enabling grading on muddy slopes and wet soils.'
    ],
    recommendedProducts: [
      {
        name: 'MG-5 ROADKING PLUS 4X4 MOTOR GRADER',
        image: '/Image/MG-5-1320.webp',
        desc: 'Innovative Motor Grader: 101 H.P engine and Carraro transmission with ROPS/FOPS cabin safety.',
        link: '/products/motor-grader'
      },
      {
        name: 'S-3216 SUPER PLUS BHL – Backhoe Loader',
        image: '/Image/S-3216-SUPER-BHL-Backhoe.webp',
        desc: 'Trusted Backhoe Loader: BS-V technology ensures reliability, fuel efficiency, power & productive performance.',
        link: '/products/construction-equipments'
      }
    ]
  },
  paper: {
    title: 'Paper Mill Raw Handling',
    subtitle: 'Pulpwood Stacking and Waste Paper Recycle Logistics',
    heroBg: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Standard.webp',
    desc: 'Paper mills receive logs, wood chips, and recycled waste bales in massive quantities. Handling this volume of raw material requires versatile equipment. SEC-Shree Sadar telescopic handlers and heavy loaders are perfect for unloading wood trunks and recycling bins.',
    benefits: [
      'High telescoping reach handles log stacks up to 7 meters high.',
      'Durable structure and puncture-resistant tires for industrial paper mills.',
      'High breakout force and heavy payload lifting capacities.'
    ],
    recommendedProducts: [
      {
        name: 'S-3216 SUPER PLUS L – Telescopic Loader with Standard Bucket',
        image: '/Image/S-3216-SUPER-L-Telescopic-Loader-with-Standard.webp',
        desc: 'Versatile multi-purpose telescopic arm handler fitted with a standard clean shovel loader bucket.',
        link: '/products/material-handling-equipment'
      },
      {
        name: 'S-3216 SUPER PLUS L – Loader',
        image: '/Image/S-3216-SUPER-loder.webp',
        desc: 'Highly productive front-loading machine designed to efficiently handle pulpwood chips and bulk loading.',
        link: '/products/construction-equipments'
      }
    ]
  }
}

export default function Applications() {
  const { appId } = useParams()
  const data = APPLICATIONS_DATA[appId] || APPLICATIONS_DATA.sugar

  return (
    <div className="bg-[#f3f4f6] text-slate-800 min-h-screen pb-16">
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 text-xs text-slate-500 flex gap-2 items-center">
          <Link to="/" className="hover:text-slate-800">Home</Link>
          <span>/</span>
          <span className="text-slate-400">Applications</span>
          <span>/</span>
          <span className="font-semibold text-slate-700">{data.title}</span>
        </div>

        {/* Dynamic header banner */}
        <div className="grid grid-cols-1 lg:grid-cols-10 items-stretch bg-slate-900 text-white min-h-[300px]">
          <div className="lg:col-span-5 bg-[#1e2022] p-8 md:p-12 flex flex-col justify-center space-y-4">
            <span className="text-xs font-bold text-[#fc9700] uppercase tracking-wider">SEC-Shree Sadar Applications</span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#fc9700] tracking-tight uppercase">
              {data.title}
            </h1>
            <h2 className="text-sm font-semibold text-amber-500">{data.subtitle}</h2>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-light">
              {data.desc}
            </p>
          </div>
          <div className="lg:col-span-5 h-60 lg:h-auto overflow-hidden">
            <img src={data.heroBg} alt={data.title} className="w-full h-full object-cover opacity-85" />
          </div>
        </div>
      </div>

      {/* Main content grids */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Industry Benefits (Left) */}
        <div className="lg:col-span-1 bg-white border border-slate-200 p-6 rounded-lg shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">Why Choose SEC-RJMT?</h3>
          <ul className="space-y-4">
            {data.benefits.map((benefit, idx) => (
              <li key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-600">
                <span className="w-6 h-6 rounded-full bg-[#fc9700]/20 text-[#fc9700] font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Recommended Products (Right) */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-bold text-slate-900">Recommended Heavy Machinery</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.recommendedProducts.map((prod) => (
              <div key={prod.name} className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
                <div>
                  <div className="h-44 bg-slate-50 border-b border-slate-100 overflow-hidden relative flex items-center justify-center">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-contain p-2 group-hover:scale-102 transition-transform duration-350"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-amber-500 transition-colors">
                      {prod.name}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {prod.desc}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    to={prod.link}
                    className="inline-block bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2 px-4 rounded transition-all"
                  >
                    View Specifications
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Inquiry Callout CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mt-4">
        <div className="bg-[#1e2022] text-white p-8 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6 border-l-4 border-[#fc9700] shadow-sm">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-lg font-bold text-[#fc9700]">Need a customized solution for your facility?</h3>
            <p className="text-slate-400 text-xs max-w-xl">
              Our engineers specialize in crafting custom sugarcane claw buckets, bulk crop loaders, and industrial attachments compatible with major tractor models.
            </p>
          </div>
          <Link
            to="/contact"
            className="bg-[#fc9700] hover:bg-amber-500 text-slate-950 font-bold text-xs py-2.5 px-6 rounded whitespace-nowrap shadow transition-all"
          >
            Get Custom Quote
          </Link>
        </div>
      </section>
    </div>
  )
}
