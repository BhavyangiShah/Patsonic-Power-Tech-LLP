const BASIC_GROUPS = [
  {
    match: ['pcc', 'power distribution', 'lt distribution', 'dg sync', 'transformer sync', 'amf', 'solar', 'acdb', 'dcdb', 'lv switchboard', 'power panel'],
    label: 'Power Panel Basics',
    items: [
      'Incoming supply voltage & rating (A)',
      'Fault level withstand (kA / 1 sec)',
      'Busbar material (Copper / Aluminium)',
      'Number of incomer & outgoing feeders',
      'Indoor / outdoor IP rating & delivery city',
    ],
  },
  {
    match: ['mcc', 'starter', 'vfd', 'soft starter', 'imcc', 'motor'],
    label: 'MCC & Motor Control Basics',
    items: [
      'Number of motors & kW / HP ratings',
      'Starter type (DOL, Star-Delta, VFD, Soft Starter)',
      'Control preference (Conventional / PLC / iMCC)',
      'Busbar rating & spare feeder requirement',
      'Site application & timeline',
    ],
  },
  {
    match: ['apfc', 'harmonic', 'capacitor', 'reactor', 'thyristor', 'power factor', 'neptune', 'digital meter'],
    label: 'APFC & Power Quality Basics',
    items: [
      'Total kVAR capacity required',
      'Current & target power factor',
      'Harmonic / VFD load % (for 7% or 14% detuned)',
      'Switching type (Contactor / Thyristor)',
      'Single- or 3-CT controller / step count',
    ],
  },
  {
    match: ['plug', 'socket', 'iec 60309', 'cee'],
    label: 'Industrial Plug & Socket Basics',
    items: [
      'Current rating (16A / 32A / 63A / 125A)',
      'Pole configuration (3P / 4P / 5P)',
      'Protection grade (IP44 / IP67)',
      'Mounting style (Plug, Socket, Interlocked, DB)',
      'Required quantity & delivery location',
    ],
  },
  {
    match: ['adcab', 'cable', 'wire', 'flexible', 'multicore', 'armored', 'submersible', 'welding'],
    label: 'ADCAB Cable Enquiry Basics',
    items: [
      'Cable type (FR / FRLS / HRFR / ZHFR / Solar / Armored)',
      'Core count & cross-section (sq. mm)',
      'Approximate length (metres / drums)',
      'Voltage grade & installation environment',
      'Delivery location & required timeline',
    ],
  },
  {
    match: ['plc', 'hmi', 'scada', 'dcs', 'automation', 'control panel', 'relay', 'timer', 'temperature', 'utility control'],
    label: 'Automation & Control Basics',
    items: [
      'Machine / process description',
      'Preferred PLC / HMI / SCADA brand (if any)',
      'Approximate I/O count (DI / DO / AI / AO)',
      'Communication protocol (Modbus / Profinet / Ethernet)',
      'New build or retrofit / commissioning scope',
    ],
  },
  {
    match: ['rtcc', 'tap changer'],
    label: 'RTCC Panel Basics',
    items: [
      'Transformer rating (MVA / kVA) & voltage ratio',
      'OLTC make & tap steps',
      'Control mode (Electro-mechanical / PLC-HMI)',
      'Parallel operation / AVR requirement',
      'Remote SCADA communication needs',
    ],
  },
  {
    match: ['bus duct', 'busduct', 'trunking'],
    label: 'Bus Duct Basics',
    items: [
      'Rated current (A) & short-circuit rating (kA)',
      'Conductor type (Copper / Aluminium)',
      'Route length, bends & tap-off count',
      'Indoor / outdoor installation & IP rating',
      'Transformer & panel connection points',
    ],
  },
  {
    match: ['ems', 'energy management', 'energy audit'],
    label: 'EMS & Energy Monitoring Basics',
    items: [
      'Number of panels / feeders to monitor',
      'Existing meter makes & Modbus availability',
      'Key parameters (kWh, kVA, PF, harmonics)',
      'Dashboard hosting (local server / cloud)',
      'Number of user stations & alert needs',
    ],
  },
  {
    match: ['turnkey', 'transformer', 'dg set', 'cable tray', 'installation', 'commissioning'],
    label: 'Turnkey Project Basics',
    items: [
      'Plant type & total connected load (kVA / kW)',
      'Scope required (HT/LT, Busduct, Automation, EMS, Site)',
      'Single-line diagram / BOQ status',
      'Site location (city / state / country)',
      'Target commissioning timeline',
    ],
  },
  {
    match: ['consultancy', 'engineering', 'service', 'maintenance', 'training', 'software', 'support'],
    label: 'Service & Consultancy Basics',
    items: [
      'Service type (Design, FAT/SAT, Commissioning, AMC, Training)',
      'Existing equipment / panel details',
      'Site location & plant shutdown window',
      'Key issue or project objective',
      'Preferred visit or schedule window',
    ],
  },
  {
    match: ['project', 'industry', 'power & energy', 'automotive', 'food', 'chemical', 'pharma', 'textile', 'material handling'],
    label: 'Industry Application Basics',
    items: [
      'Industry & process area',
      'Equipment / panel requirement',
      'Approximate load or line capacity',
      'Compliance or hazardous-area standards (if any)',
      'Project timeline & site location',
    ],
  },
  {
    match: ['manufacturing', 'quality', 'certification', 'brochure', 'leadership', 'about', 'gallery', 'general'],
    label: 'General Enquiry Basics',
    items: [
      'Your requirement (product, visit, brochure or partnership)',
      'Company name & industry sector',
      'Project location',
      'Preferred contact time / mode (call or email)',
    ],
  },
]

export const DEFAULT_CONTACT_BASICS = {
  label: 'Helpful Basics to Share',
  items: [
    'Product, panel or service needed',
    'Basic rating, capacity or quantity',
    'Industry & site location',
    'Expected timeline',
  ],
}

export function getContactBasics(interest = '') {
  const value = String(interest).trim().toLowerCase()
  if (!value) return DEFAULT_CONTACT_BASICS
  return BASIC_GROUPS.find((group) => group.match.some((term) => value.includes(term))) || DEFAULT_CONTACT_BASICS
}

export function buildBasicsTemplate(basics) {
  return basics.items.map((item) => `- ${item}: `).join('\n')
}
