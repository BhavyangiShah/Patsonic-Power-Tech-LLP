import { companyEmail, purchaseEmail } from '../setup'

export const legacyRoot = 'https://www.parasmaniswitchtech.com'
export const imagePath = (name) => `${import.meta.env.BASE_URL}images/legacy/${name}`
export const contact = {
  address: ['K1/884/3, near Toyota Service Center', 'Makarpura G.I.D.C. Estate', 'Vadodara, Gujarat 390010, India'],
  enquiry: ['+91 74056 50388', '+91 84605 85967'],
  purchase: '+91 90990 70425',
  email: companyEmail,
  purchaseEmail,
  map: 'https://maps.app.goo.gl/xjRbv2MDbMEav33L6',
}

export const productFamilies = [
  {
    slug: 'lv-switchboards', id: 'switchboards', name: 'LV switchboards', category: 'POWER DISTRIBUTION', icon: 'panel', art: 0,
    title: 'Power, properly connected.', image: 'pcc-panel.png', source: 'lv-switchboards',
    intro: 'Low-voltage distribution and motor-control assemblies designed around your electrical system, its loads and its operating environment.',
    body: 'From power distribution to motor starting, power-factor correction and standby transfer, the switchboard is a central connection in the electrical installation. Layout, protection, isolation, metering and maintenance access all need to work together.',
    features: ['Fixed and draw-out enclosure arrangements', 'Single- and double-front motor-control configurations', 'PLC/DCS interfaces and intelligent motor protection', 'Indoor and outdoor bus-duct arrangements', 'Application-specific switchgear and documentation', 'Access for cable termination, operation and maintenance'],
    note: 'The previous portfolio references PCC panels and bus ducts up to 6300 A. Ratings, fault withstand, protection coordination and compliance must be confirmed for each new project.',
    steps: ['Define loads and incoming supplies', 'Engineer protection and layout', 'Manufacture and inspect', 'Install, test and commission'],
  },
  {
    slug: 'automation-drives', id: 'automation', name: 'Automation & drives', category: 'INTELLIGENT CONTROL', icon: 'circuit', art: 1,
    title: 'Intelligence in every cycle.', image: 'industrial-automation-control-room-reference.jpg', imageAlt: 'Industrial control room screens, previous portfolio reference', source: 'automation-drives',
    intro: 'Connect PLC, DCS, HMI, SCADA and variable-speed drives into a control system that fits the way your process works.',
    body: 'Industrial machines need control strategies that adapt to their application. The engineering scope brings together hardware, software, visualization and communication, from a standalone machine to a plant-wide control system.',
    features: ['Application-specific hardware and software', 'Control-system modernization and integration', 'Centralized and distributed I/O architectures', 'Process visualization and operator interfaces', 'Drive speed, torque and power matching', 'Commissioning, training and ongoing support'],
    note: 'Hardware, software, environmental suitability and any safety-related functions are defined during project engineering. Equipment selection is subject to the application and approved specification.',
    steps: ['Understand the sequence', 'Select controls and drives', 'Develop and integrate software', 'Commission and train'],
  },
  {
    slug: 'turnkey-solutions', id: 'turnkey', name: 'Turnkey solutions', category: 'CONNECTED ENGINEERING', icon: 'layers', art: 2,
    title: 'One brief. A connected whole.', image: 'turnkey.jpg', source: 'turnkey-solution',
    intro: 'Electrical, automation and instrumentation scope connected from project concept through installation, commissioning and handover.',
    body: 'A turnkey approach brings design, procurement, equipment supply and field work into a coordinated project. Interfaces, responsibilities, cost and programme can be considered together rather than passed between disconnected packages.',
    features: ['PLC/DCS systems and software development', 'LT panels, HT panels and transformer integration', 'Field instrumentation and control wiring', 'Cable, cable-tray and termination work', 'Installation, erection and commissioning', 'Plant engineering and handover documentation'],
    applications: ['Conveyor systems', 'Utility plants', 'DM and water-treatment plants', 'Gas detection systems', 'Tank farms', 'Compressor systems', 'Airport baggage handling'],
    note: 'The final scope, programme, equipment package and commercial responsibilities are agreed in the project proposal.',
    steps: ['Design the complete scope', 'Plan equipment and interfaces', 'Build and install', 'Integrate and hand over'],
  },
  {
    slug: 'industrial-components', id: 'trading', name: 'Industrial components', category: 'THE RIGHT CONNECTION', icon: 'bolt', art: 3,
    title: 'Small parts. System-wide impact.', image: 'vfd-panel.jpg', source: 'automation-drives',
    intro: 'Bring the component requirement into the engineering conversation: drives, industrial wiring, sensors and the connections between them.',
    body: 'Component selection starts with the load, signal, duty and environment. Share an existing part number or an application brief so that compatibility, quantities and availability can be checked before supply.',
    features: ['AC/DC and variable-speed drive requirements', 'Power and control cable requirements', 'Sensor and field-device interfaces', 'Switchgear and protection requirements', 'Replacement and modernization enquiries', 'Technical compatibility and availability checks'],
    note: 'This is an enquiry-led component range, not a live stock catalogue. Brands, ratings, pricing and availability are confirmed by the team; no distribution authorization is implied.',
    steps: ['Share the application or part number', 'Check electrical compatibility', 'Confirm the supply scope', 'Coordinate delivery and integration'],
  },
]

export const productDetails = [
  {
    slug: 'pcc-panel', family: 'lv-switchboards', name: 'PCC panels', label: 'POWER CONTROL CENTRE', image: 'pcc-panel.png',
    intro: 'Control and distribute incoming electrical power with an arrangement engineered around the available supply and downstream loads.',
    paragraphs: ['A power control centre is normally located close to the power source. Its busbar arrangement, short-circuit duty, protection and cable terminations must therefore be considered as a complete assembly.', 'The earlier portfolio describes designs for fault levels up to 80 kA for one second and busbar temperature rise up to 40 degrees C above ambient. These are legacy reference capabilities, not a rating applicable to every panel.'],
    features: ['Incoming and outgoing feeder coordination', 'Short-circuit, overload and earth-fault protection', 'Undervoltage protection where specified', 'Space for cable termination and maintenance'],
  },
  {
    slug: 'mcc-panel', family: 'lv-switchboards', name: 'MCC panels', label: 'MOTOR CONTROL CENTRE', image: 'mcc-panel.jpg',
    intro: 'Bring motor starters, protection and control into one serviceable assembly.',
    paragraphs: ['Motor-control centres can accommodate motors of different ratings and starting arrangements. The legacy range includes direct-on-line, star-delta, soft-starter and autotransformer starting.', 'Local and remote operation, PLC/DCS interfaces, intelligent relays and suitable ventilation are considered with the motor duty and the maintenance approach.'],
    features: ['Fixed and draw-out construction options', 'Single- and double-front layouts', 'Intelligent and remote-I/O integration', 'Starter access and thermal management'],
  },
  {
    slug: 'apfc-panel', family: 'lv-switchboards', name: 'APFC panels', label: 'POWER-FACTOR CONTROL', image: 'apfc-panel.jpg',
    intro: 'Match reactive-power compensation to the electrical plant and its changing load.',
    paragraphs: ['Automatic power-factor correction panels use switched capacitor stages to help maintain the specified power factor. Automatic and manual operation can be incorporated.', 'Capacitor technology, switching and filtering depend on the load. Non-linear equipment such as UPS systems and VFDs requires particular consideration of harmonics and the compensation arrangement.'],
    features: ['Automatic and manual operating modes', 'Load-dependent capacitor-stage selection', 'Harmonic and non-linear load considerations', 'Thyristor switching where appropriate'],
  },
  {
    slug: 'amf-panel', family: 'lv-switchboards', name: 'AMF panels', label: 'STANDBY POWER TRANSFER', image: 'amf-panel.jpg',
    intro: 'Coordinate the transition between the normal supply and a standby generator.',
    paragraphs: ['An automatic mains failure arrangement monitors the incoming supply and initiates the standby-generator sequence when a qualifying supply failure occurs.', 'Once the normal supply is restored, the control scheme manages retransfer and the generator cooling period. Transfer logic, interlocking and protection are specified for the installation.'],
    features: ['Mains-supply monitoring', 'Generator start and transfer sequencing', 'Return-to-mains control', 'Cooling-period and interlocking requirements'],
  },
  {
    slug: 'bus-ducts', family: 'lv-switchboards', name: 'Bus ducts', label: 'HIGH-CURRENT CONNECTIONS', image: 'bus-ducts.jpg',
    intro: 'Connect high-current distribution equipment with an engineered busbar system.',
    paragraphs: ['Bus ducts carry aluminium or copper conductors inside an enclosure or insulating system, providing an alternative to power cables in suitable applications.', 'Indoor or outdoor duty, current rating, short-circuit withstand, support, installation clearances and interfaces are considered together. The earlier portfolio references assemblies up to 6300 A.'],
    features: ['Copper or aluminium conductor requirements', 'Indoor and outdoor arrangements', 'Equipment and panel interfaces', 'Mechanical support and installation planning'],
  },
  {
    slug: 'dcs-systems', family: 'automation-drives', name: 'DCS systems', label: 'DISTRIBUTED CONTROL', image: 'industrial-automation-control-room-reference.jpg', imageAlt: 'Industrial control room screens, previous portfolio reference',
    intro: 'Build a process-control architecture around plant availability and the way field signals are distributed.',
    paragraphs: ['Distributed control systems connect process control, field I/O and operator information. Architecture is selected with the process, operational requirements and integration boundaries in mind.', 'The previous portfolio covers standalone and hot-redundant DCS arrangements, with remote, centralized and zone-based I/O configurations.'],
    features: ['Standalone or redundant architecture', 'Remote, centralized and zone I/O', 'Process-control configuration', 'Integration, commissioning and operator support'],
  },
  {
    slug: 'plc-systems', family: 'automation-drives', name: 'PLC automation', label: 'MACHINE & PROCESS CONTROL', image: 'plc-panel.jpg',
    intro: 'Translate the operating sequence into an integrated control cabinet and software solution.',
    paragraphs: ['PLC-based automation connects controllers, drives, HMI and SCADA to the requirements of industrial processes and machines.', 'Engineering can include system design, procurement, software, commissioning and the control of building utilities such as HVAC and air-handling units.'],
    features: ['Machine and process sequencing', 'PLC, drive and HMI integration', 'Cabinet design and control wiring', 'Testing, commissioning and documentation'],
  },
  {
    slug: 'hmi-scada', family: 'automation-drives', name: 'HMI & SCADA', label: 'SEE THE PROCESS CLEARLY', image: 'hmi-scada.png',
    intro: 'Give operators a clear view of plant status, control and the information they need to act.',
    paragraphs: ['An operator interface brings process visualization and system monitoring into a considered workspace. Screens and operating functions should reflect the actual process and the people using it.', 'The legacy automation offering includes customized visualization, multilingual operation where required and integration through standardized hardware and software interfaces.'],
    features: ['Application-specific visualization', 'Operator control and monitoring', 'Controller and field-system communication', 'Requirements-led interface development'],
  },
  {
    slug: 'vfd-drives', family: 'automation-drives', name: 'VFD drives', label: 'CONTROL SPEED. MATCH DEMAND.', image: 'vfd-panel.jpg',
    intro: 'Match motor speed and torque to the process rather than running every application at a fixed operating point.',
    paragraphs: ['A variable-frequency drive changes the power supplied to a motor to suit the driven equipment. Appropriate selection and control can reduce energy consumption and improve system operation.', 'The application determines the required speed range, torque characteristic, motor compatibility, protection and integration. Benefits depend on the load and duty cycle, not simply on installing a drive.'],
    features: ['Speed and torque matching', 'Pump and fan duty optimization', 'Reduced mechanical stress where applicable', 'Process integration and commissioning'],
  },
]

export const serviceAreas = [
  { title: 'Engineering & design', icon: 'layers', text: 'Industrial automation and low-voltage system design for new installations and upgrades.', deliverables: ['General-arrangement drawings', 'Control schemes and wiring diagrams', 'Cable layouts and termination schedules', 'Field-instrument loop diagrams'] },
  { title: 'Site support', icon: 'factory', text: 'Installation support, pre-commissioning, commissioning and system acceptance testing.', deliverables: ['Installation coordination', 'Pre-commissioning checks', 'FAT and SAT support', 'Commissioning and handover'] },
  { title: 'Training', icon: 'grid', text: 'On-site and classroom training around the systems that operators and engineers actually use.', deliverables: ['DCS and PLC systems', 'HMI and SCADA operation', 'Drives and motor control', 'LV switchgear components'] },
  { title: 'Software development', icon: 'circuit', text: 'System coding and application development for PLC, DCS and SCADA installations.', deliverables: ['Sequence and control development', 'Operator visualization', 'System integration', 'Testing and commissioning support'] },
  { title: 'Energy audit', icon: 'bolt', text: 'Review plant energy use and identify application-specific opportunities for improvement.', deliverables: ['Review operating requirements', 'Assess equipment duty', 'Identify saving opportunities', 'Plan implementation priorities'] },
  { title: 'Maintenance support', icon: 'panel', text: 'Support system availability through preventive maintenance, breakdown assistance and agreed service arrangements.', deliverables: ['Preventive maintenance', 'Breakdown support', 'Annual maintenance enquiries', 'System upgrade planning'] },
]

export const industryApplications = [
  { slug: 'power', name: 'Power & distribution', icon: 'bolt', image: 'power-distribution-industries.jpg', applications: ['Distribution-system design', 'HP / LP bypass systems', 'Substation design', 'Boiler automation'] },
  { slug: 'automotive', name: 'Automotive', icon: 'factory', image: 'automotive.jpg', applications: ['Foundry machines', 'Wheel-rim plants', 'Paint-shop applications'] },
  { slug: 'paper', name: 'Pulp & paper', icon: 'layers', image: 'pulp-paper.jpg', applications: ['Winder machines', 'Cutter machines', 'Paper machines', 'Board machines'] },
  { slug: 'textile', name: 'Textile', icon: 'grid', image: 'textile-industries.jpg', applications: ['Extruders with heater control', 'Texturing machines', 'Printing machines', 'Winders'] },
  { slug: 'oil-gas', name: 'Oil & gas', icon: 'circuit', image: 'oil-gas.jpg', applications: ['Offshore platform applications', 'Gas compressors', 'Air compressors'] },
  { slug: 'food', name: 'Food & beverages', icon: 'layers', image: 'food-beverages.jpg', applications: ['Plant-wide central automation', 'Food-packaging machines', 'Flour-mill automation', 'Can filling and bottling'] },
  { slug: 'chemical', name: 'Chemical & pharmaceutical', icon: 'flask', image: 'chemical-pharmaceuticals.jpg', applications: ['Distillation-column automation', 'Process energy management', 'Chiller plants and spray dryers', 'Sterilizer automation'] },
  { slug: 'plastic', name: 'Plastics', icon: 'grid', image: 'plastic-industries.jpg', applications: ['Multilayer extruders', 'Bag-filling machines', 'Packaging machines'] },
  { slug: 'handling', name: 'Material handling & cranes', icon: 'factory', image: 'material-handling-cranes.jpg', applications: ['Dust-control and fire-fighting systems', 'Conveyors', 'Stackers', 'Cranes'] },
]

export const galleryImages = [
  ['PCC assembly', 'pcc-panel.png', 'Switchboards'], ['Motor-control panel', 'mcc-panel.jpg', 'Switchboards'],
  ['APFC assembly', 'apfc-panel.jpg', 'Switchboards'], ['AMF control panel', 'amf-panel.jpg', 'Switchboards'],
  ['Bus-duct assembly', 'bus-ducts.jpg', 'Switchboards'], ['PLC control panel', 'plc-panel.jpg', 'Automation'],
  ['PLC cabinet', 'plc-cabinet.png', 'Automation'], ['Variable-frequency drive panel', 'vfd-panel.jpg', 'Automation'],
  ['HMI / SCADA interface', 'hmi-scada.png', 'Automation'], ['Turnkey engineering', 'turnkey.jpg', 'Integration'],
  ['Site-support reference', 'site-support.png', 'Integration'],
].map(([title, image, category]) => ({ title, image, category }))

export const routeTitles = {
  '/': 'Power. Precision. Possibility.',
  '/about': 'About the company', '/about/leadership': 'Our leadership', '/products': 'Our solutions',
  '/services': 'Engineering services', '/services/consultancy': 'Engineering & consultancy',
  '/services/industrial': 'Industrial services', '/projects': 'Projects & industries',
  '/gallery': 'Product gallery', '/careers': 'Careers', '/contact': 'Contact',
  ...Object.fromEntries(productFamilies.map((item) => [`/products/${item.slug}`, item.name])),
  ...Object.fromEntries(productDetails.map((item) => [`/products/${item.family}/${item.slug}`, item.name])),
}

