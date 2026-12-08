export const COMPANY_INFO = {
  name: 'SOJWORLD INTERNATIONAL LOGISTICS LTD',
  shortName: 'SOJWORLD',
  address:
    'Road 4, Oreofe Estate, Elewi Odo, Lagelu, Iwo Road, Monatan, Akobo, Ibadan, Oyo State, Nigeria.',
  phone: '+2348059405025',
  phoneHref: 'tel:+2348059405025',
  secondaryPhone: '+2349068602029',
  secondaryPhoneHref: 'tel:+2349068602029',
  phones: [
    { display: '+2348059405025', href: 'tel:+2348059405025' },
    { display: '+2349068602029', href: 'tel:+2349068602029' },
  ],
  email: 'sojworldintlogltd@gmail.com',
  emailHref: 'mailto:sojworldintlogltd@gmail.com',
  whatsappBase: 'https://wa.me/2348059405025',
  whatsappPrefilled:
    'https://wa.me/2348059405025?text=Hello%20Sojworld%20International%20Logistics%20LTD%2C%20I%20would%20like%20to%20make%20an%20enquiry%20about%20your%20logistics%2C%20warehousing%2C%20and%20general%20merchandise%20services.',
};

export const IMAGES = {
  heroTruck: '/src/assets/images/hero_cargo_truck_1796727331561.jpg',
  airFreight: '/src/assets/images/service_air_freight_1796727332777.jpg',
  oceanFreight: '/src/assets/images/service_ocean_freight_1796727332828.jpg',
  roadFreight: '/src/assets/images/service_road_freight_1796727333673.jpg',
  containerTerminal: '/src/assets/images/service_container_terminal_1796727333196.jpg',
  warehouseLogistics: '/src/assets/images/service_warehouse_logistics_1796727333264.jpg',
};

export const SERVICES = [
  {
    slug: 'air-freight',
    title: 'Air Freight',
    displayTitle: 'CHARTER AIR FREIGHT',
    category: 'air-sea',
    image: IMAGES.airFreight,
    shortDescription:
      'Priority air cargo transit for urgent commercial shipments, high-value goods, and time-critical international deliveries.',
    fullDescription:
      'Sojworld International Logistics LTD coordinates scheduled and charter air freight solutions engineered for cargo that demands speed, careful handling, and predictable airport-to-door timelines.',
    highlights: [
      'Express and consolidated air cargo scheduling across major international aviation corridors',
      'Priority airway bill preparation, customs pre-clearance, and tarmac-to-door coordination',
      'Secure handling for time-sensitive commercial inventory, equipment spares, and commercial samples',
      'Seamless inland haulage connection from airport cargo terminals to Ibadan, Lagos, and nationwide destinations',
    ],
    cargoTypes: [
      'Commercial merchandise & electronics',
      'Industrial spare parts & urgent machinery',
      'Pharmaceutical & temperature-controlled parcels',
      'High-priority commercial documents & samples',
    ],
    leadSteps: [
      'Airway booking & cargo dimension verification',
      'Export packaging, security screening & documentation',
      'Direct or consolidated air uplift to destination airport',
      'Customs release & final inland delivery',
    ],
  },
  {
    slug: 'ocean-freight',
    title: 'Ocean Freight',
    displayTitle: 'CONTINENTAL OCEAN FREIGHT',
    category: 'air-sea',
    image: IMAGES.oceanFreight,
    shortDescription:
      'Full Container Load (FCL) and Less-than-Container Load (LCL) maritime shipping built for volume efficiency and global reach.',
    fullDescription:
      'One customer can fill a full container load, or share container capacity with scheduled LCL consolidation. We manage maritime bookings, port terminal handling, and vessel coordination across key international shipping lanes.',
    highlights: [
      'Dedicated 20ft, 40ft, and High-Cube Full Container Load (FCL) charters',
      'Cost-effective Less-than-Container Load (LCL) consolidation for smaller commercial consignments',
      'End-to-end Bill of Lading documentation and seaport terminal coordination',
      'Direct drayage and inland container haulage between seaports and client warehouses',
    ],
    cargoTypes: [
      'Palletized bulk trade goods & retail stock',
      'Construction materials & industrial hardware',
      'Agricultural commodities & packaged exports',
      'Machinery, vehicles & oversized project freight',
    ],
    leadSteps: [
      'Container allocation & vessel schedule lock-in',
      'Cargo stuffing, sealing & port gate-in',
      'Ocean transit monitoring & manifest processing',
      'Port clearance & container haulage to destination',
    ],
  },
  {
    slug: 'road-transportation',
    title: 'Road Transportation',
    displayTitle: 'ROAD TRANSPORTATION',
    category: 'land-handling',
    image: IMAGES.roadFreight,
    shortDescription:
      'Dependable overland trucking across Ibadan, Oyo State, Lagos corridors, and inter-state commercial routes across Nigeria.',
    fullDescription:
      'Our road freight operations bridge seaports, airports, industrial parks, and regional distribution points with disciplined fleet dispatch and cargo protection from loading bay to final drop-off.',
    highlights: [
      'Dedicated Full Truckload (FTL) and scheduled Less-than-Truckload (LTL) linehaul',
      'Containerized chassis haulage linking Lagos ports directly with Ibadan and regional hubs',
      'Route planning and dispatch supervision for commercial, wholesale, and industrial freight',
      'Careful loading oversight with sealed cargo security protocols',
    ],
    cargoTypes: [
      '20ft & 40ft containerized port cargo',
      'Palletized wholesale & FMCG inventory',
      'Manufacturing raw materials & factory supplies',
      'Inter-state commercial distribution consignments',
    ],
    leadSteps: [
      'Vehicle assignment matched to cargo tonnage & volume',
      'Scheduled pickup & physical cargo tally at origin',
      'Supervised highway transit along planned corridors',
      'Signed proof of delivery at receiver warehouse',
    ],
  },
  {
    slug: 'cargo-handling',
    title: 'Cargo Handling',
    displayTitle: 'CARGO HANDLING',
    category: 'land-handling',
    image: IMAGES.containerTerminal,
    shortDescription:
      'Disciplined loading, offloading, container stuffing, palletization, and terminal supervision that safeguards freight integrity.',
    fullDescription:
      'Every movement between ship, aircraft, truck, and warehouse introduces risk. Sojworld International Logistics LTD executes structured cargo handling procedures to protect packaging, prevent shifting, and keep freight moving smoothly.',
    highlights: [
      'Container stuffing, stripping, lashing, and weight-balanced stowage supervision',
      'Export-grade palletization, shrink-wrapping, crating, and cargo labeling',
      'Port and terminal cargo inspection, tally verification, and damage prevention checks',
      'Specialized handling coordination for heavy, fragile, or non-standard freight',
    ],
    cargoTypes: [
      'Fragile commercial equipment & boxed goods',
      'Heavy crated industrial machinery',
      'Multi-SKU export pallets & consolidated shipments',
      'Bulk bagged and drummed industrial cargo',
    ],
    leadSteps: [
      'Pre-handling cargo inspection & packaging assessment',
      'Palletization, crating, or container lashing execution',
      'Weight balancing & manifest label verification',
      'Handoff clearance to outbound carrier or warehouse bay',
    ],
  },
  {
    slug: 'international-shipping',
    title: 'International Shipping',
    displayTitle: 'INTERNATIONAL SHIPPING',
    category: 'air-sea',
    image: IMAGES.heroTruck,
    shortDescription:
      'Cross-border door-to-door and port-to-port freight coordination connecting Nigerian businesses with global trade hubs.',
    fullDescription:
      'We orchestrate multi-border cargo movements connecting origin suppliers and destination consignees across international corridors, uniting air, sea, and road transport under single-point operational accountability.',
    highlights: [
      'Single-point coordination for multi-leg international freight movements',
      'Transparent incoterm guidance covering EXW, FOB, CIF, and DDP shipments',
      'Synchronized transit handoffs between overseas agents, ports, and Nigerian inland haulage',
      'Proactive documentation checks before cargo departs origin',
    ],
    cargoTypes: [
      'Cross-border commercial procurement orders',
      'International trade & wholesale imports',
      'Export-bound Nigerian manufactured & agricultural products',
      'Corporate equipment & project consignments',
    ],
    leadSteps: [
      'Route selection & commercial incoterm alignment',
      'Origin pickup, export formalities & carrier booking',
      'International linehaul & customs pre-alerting',
      'Final clearance & domestic delivery',
    ],
  },
  {
    slug: 'freight-forwarding',
    title: 'Freight Forwarding',
    displayTitle: 'FREIGHT FORWARDING',
    category: 'supply-chain',
    image: IMAGES.containerTerminal,
    shortDescription:
      'Strategic carrier sourcing, route optimization, and freight documentation management from origin to final destination.',
    fullDescription:
      'As your freight forwarding partner, Sojworld International Logistics LTD handles carrier negotiations, cargo consolidation, transit routing, and shipping paperwork so your team can focus on core business operations.',
    highlights: [
      'Multi-carrier capacity planning across air, ocean, and overland networks',
      'Preparation and audit of Air Waybills, Bills of Lading, packing lists, and commercial invoices',
      'Freight consolidation to reduce per-unit shipping expenditure',
      'Responsive dispatch communication throughout every stage of transit',
    ],
    cargoTypes: [
      'Multi-supplier consolidated commercial orders',
      'Regular B2B import/export replenishment cargo',
      'Time-sensitive commercial procurement freight',
      'Specialized industrial & commercial shipments',
    ],
    leadSteps: [
      'Shipment profile review & carrier routing plan',
      'Documentation compilation & space reservation',
      'Cargo consolidation & transit milestone supervision',
      'Destination release & delivery coordination',
    ],
  },
  {
    slug: 'import-export-logistics',
    title: 'Import and Export Logistics',
    displayTitle: 'IMPORT & EXPORT LOGISTICS',
    category: 'supply-chain',
    image: IMAGES.roadFreight,
    shortDescription:
      'Structured inbound and outbound trade logistics, regulatory documentation support, and port-to-warehouse execution.',
    fullDescription:
      'International trade succeeds when documentation, port formalities, and inland transport move in lockstep. We guide importers and exporters through compliance checks, port release procedures, and outbound cargo preparation.',
    highlights: [
      'Import and export documentation review to minimize port delays and demurrage risk',
      'Coordination of Form M, PAAR, certificates of origin, and shipping manifests',
      'Port clearance liaison and swift container evacuation to inland destinations',
      'Outbound export staging, inspection coordination, and port gate-in scheduling',
    ],
    cargoTypes: [
      'Commercial imports for wholesale & retail distribution',
      'Industrial inputs & manufacturing machinery',
      'Processed goods & agricultural export consignments',
      'Cross-border regional trade shipments',
    ],
    leadSteps: [
      'Trade document audit & regulatory compliance checklist',
      'Customs & port clearance coordination',
      'Terminal release & container/cargo evacuation',
      'Warehouse receiving or outbound vessel loading',
    ],
  },
  {
    slug: 'warehousing-distribution',
    title: 'Warehousing and Distribution',
    displayTitle: 'WAREHOUSING & DISTRIBUTION',
    category: 'supply-chain',
    image: IMAGES.warehouseLogistics,
    shortDescription:
      'Secure commercial warehousing, inventory storage, cross-docking, and scheduled regional distribution for cargo and wholesale stock.',
    fullDescription:
      'Sojworld International Logistics LTD operates structured warehousing and distribution solutions for businesses needing dependable inventory holding, container devanning, and regional order fulfillment across Ibadan and commercial corridors nationwide.',
    highlights: [
      'Clean, organized pallet racking and bulk floor storage for commercial inventory and merchandise',
      'Cross-docking and container devanning for rapid regional redistribution',
      'Inbound receiving inspection, SKU tallying, stock control, and dispatch staging',
      'Scheduled regional delivery runs coordinated from warehouse bays to retail or wholesale buyers',
    ],
    cargoTypes: [
      'Palletized consumer goods & wholesale merchandise',
      'Seasonal commercial inventory & buffer stock',
      'Import consignments awaiting regional split-delivery',
      'Export lots staged for container consolidation',
    ],
    leadSteps: [
      'Inbound receiving, tallying & warehouse bay assignment',
      'Organized pallet storage, stock logging, or cross-dock sorting',
      'Order picking, repacking & dispatch manifest prep',
      'Scheduled road distribution to final recipients',
    ],
  },
  {
    slug: 'general-merchandise',
    title: 'General Merchandise',
    displayTitle: 'GENERAL MERCHANDISE',
    category: 'supply-chain',
    image: IMAGES.warehouseLogistics,
    shortDescription:
      'General merchandise sourcing, wholesale stock handling, consolidation, and coordinated trade distribution for growing businesses.',
    fullDescription:
      'Alongside freight transportation and warehousing, Sojworld International Logistics LTD handles general merchandise operations—coordinating bulk trade goods, wholesale procurement logistics, inventory staging, and reliable delivery to retailers and institutional buyers.',
    highlights: [
      'General merchandise procurement logistics and supplier consolidation',
      'Quality inspection, batch sorting, repackaging, and commercial labeling',
      'Integrated warehouse holding linked directly to regional delivery schedules',
      'Seamless inbound import and domestic distribution support for general merchandise',
    ],
    cargoTypes: [
      'Fast-moving consumer goods (FMCG) & retail stock',
      'General wholesale merchandise & packaged products',
      'Corporate supplies & commercial equipment orders',
      'Consolidated multi-vendor general merchandise shipments',
    ],
    leadSteps: [
      'General merchandise specification & supplier coordination',
      'Receiving inspection, sorting & inventory verification',
      'Warehouse staging or direct route consolidation',
      'Delivered fulfillment to commercial buyers and outlets',
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'End-to-End Accountability',
    description:
      'One dedicated logistics partner coordinating pickup, cargo handling, freight forwarding, customs documentation, and final delivery without fragmented handoffs.',
  },
  {
    number: '02',
    title: 'Multi-Modal & Warehousing',
    description:
      'Flexible routing across air freight, ocean containers, overland haulage, warehousing, and general merchandise distribution tailored to your cargo and inventory needs.',
  },
  {
    number: '03',
    title: 'Disciplined Cargo Security',
    description:
      'Structured tallying, careful container stuffing, sealed transit protocols, and supervised terminal operations designed to protect goods at every mile.',
  },
  {
    number: '04',
    title: 'Direct Local & Global Dispatch',
    description:
      'Operating from Ibadan, Oyo State with direct coordination across Nigerian port corridors, regional highways, and international air and sea gateways.',
  },
];

export const GLOBAL_CAPABILITIES = [
  {
    mode: 'Air Corridors',
    headline: 'Time-Critical Aviation Freight',
    detail:
      'Priority uplifts and consolidated air cargo services built for urgent commercial stock, equipment spares, and high-value shipments requiring rapid transit.',
  },
  {
    mode: 'Maritime Network',
    headline: 'Full & Shared Container Shipping',
    detail:
      'FCL and LCL ocean freight solutions connecting major global seaports with disciplined terminal release and inland container evacuation.',
  },
  {
    mode: 'Overland Fleet',
    headline: 'Ibadan, Lagos & Nationwide Haulage',
    detail:
      'Dependable road transport linking seaports, airports, warehouses, and industrial destinations across Oyo State and Nigeria.',
  },
];

export const SHIPPING_PROCESS = [
  {
    step: '01',
    title: 'Request a Quote',
    description:
      'Share your cargo origin, destination, weight, and preferred shipping method for a clear operational plan.',
  },
  {
    step: '02',
    title: 'Cargo Pickup & Handling',
    description:
      'Our team coordinates collection, weight verification, export packaging, and compliant shipping documentation.',
  },
  {
    step: '03',
    title: 'Freight Transit & Clearance',
    description:
      'Your shipment moves by air, ocean, or road with proactive milestone supervision and customs coordination.',
  },
  {
    step: '04',
    title: 'Safe Final Delivery',
    description:
      'We complete terminal release, overland distribution, and verified handoff straight to your destination.',
  },
];
