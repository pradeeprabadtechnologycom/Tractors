const DEFAULT_PRODUCTS = {
  construction: [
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
  ],
  material: [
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
  ],
  grader: [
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
  ],
  attachments: [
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
}

export const getProducts = (category) => {
  const localData = localStorage.getItem('rjmt_products')
  if (!localData) {
    localStorage.setItem('rjmt_products', JSON.stringify(DEFAULT_PRODUCTS))
    return DEFAULT_PRODUCTS[category] || []
  }
  try {
    const parsed = JSON.parse(localData)
    return parsed[category] || []
  } catch (e) {
    return DEFAULT_PRODUCTS[category] || []
  }
}

export const saveProducts = (category, products) => {
  const localData = localStorage.getItem('rjmt_products')
  let parsed = DEFAULT_PRODUCTS
  if (localData) {
    try {
      parsed = JSON.parse(localData)
    } catch (e) {
      parsed = DEFAULT_PRODUCTS
    }
  }
  parsed[category] = products
  localStorage.setItem('rjmt_products', JSON.stringify(parsed))
}
