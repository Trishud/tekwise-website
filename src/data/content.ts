export const SITE_CONFIG = {
  brandName: 'Tekwise Smart Solutions',
  shortName: 'Tekwise',
  tagline: 'Smarter Fleet Management & Cold Chain Solutions',
  domain: 'tekwise.co.ke',
  // Swap to https://track.tekwise.co.ke once white-label CNAME is live
  portalUrl: 'https://track.tekwise.co.ke',
  email: 'jnganga@tekwise.co.ke',
  phoneDisplay: '+254 721 276 099',
  phoneHref: 'tel:+254721276099',
  whatsappHref:
    'https://wa.me/254721276099?text=Hello%20Tekwise%2C%20I%20would%20like%20to%20book%20a%20fleet%20%26%20cold%20chain%20demo.',
  location: 'Nairobi, Kenya · Serving East Africa',
} as const

export const CAPABILITY_PILLARS = [
  {
    label: 'Cold Chain & Cold Storage IoT',
    detail: 'Paperless wireless temperature & humidity traceability',
  },
  {
    label: '99.2% Accurate Fuel Sensors',
    detail: 'Calibrated capacitive probes, refill verification & siphon alerts',
  },
  {
    label: 'Connected M2M Fleet',
    detail: 'Live GPS, multi-protocol cloud sync & automated drop-point geofencing',
  },
  {
    label: 'Field Force & Video Support',
    detail: 'Driver & sales clerk Android app with control-room video calls',
  },
  {
    label: 'Instant Self-Onboarding',
    detail: 'QR/IMEI tracker setup, calibration profiles & instant sub-orgs',
  },
] as const

export interface PlatformModule {
  id: 'cold-chain' | 'fuel' | 'routes' | 'onboarding' | 'remote'
  tabLabel: string
  headline: string
  summary: string
  capabilities: { title: string; description: string }[]
  specs: { label: string; value: string }[]
}

export const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: 'cold-chain',
    tabLabel: 'Cold Chain & Reefer',
    headline: 'Eliminate paper logs with continuous thermal traceability',
    summary:
      'Protect dairy, fresh produce, and pharmaceutical cargo across refrigerated trucks and cold rooms with wireless IoT sensors, fridge unit monitoring, and drop-point temperature stamps.',
    capabilities: [
      {
        title: 'Drop-Point Temperature & Arrival Proof',
        description:
          'Automatically capture exact cargo temperature, arrival time, stop duration, and missed drop points at every customer geofence.',
      },
      {
        title: 'Wireless BLE & Multi-Zone Probes',
        description:
          'Monitor chilled, frozen, and ambient compartments independently alongside door-open switches and compressor status.',
      },
      {
        title: 'Cold Room & Warehouse Traceability',
        description:
          'Replace manual clipboard temperature checks with automated 24/7 wireless temperature and humidity logging and instant excursion alerts.',
      },
    ],
    specs: [
      { label: 'Sensor Inputs', value: 'Temp · Humidity · Door · Fridge' },
      { label: 'Compliance Logs', value: 'Per-Drop & Trip PDF / Excel' },
      { label: 'Alert Channels', value: 'Web Portal · Mobile · Email' },
    ],
  },
  {
    id: 'fuel',
    tabLabel: 'Fuel Intelligence',
    headline: '99.2% sensor accuracy to eliminate fuel shrinkage',
    summary:
      'Stop unauthorized siphoning and reconcile every liter purchased against actual distance covered across heavy transport trucks, tankers, and backup generators.',
    capabilities: [
      {
        title: 'High-Precision Capacitive Probes',
        description:
          'Custom-calibrated tank sensors filter out road slosh and terrain vibration to deliver up to 99.2% volumetric accuracy.',
      },
      {
        title: 'Refill & Sudden Drain Detection',
        description:
          'Distinguish legitimate station refuels from rapid unauthorized fuel drops with exact liter volume, timestamp, and GPS location.',
      },
      {
        title: 'Custom Consumption Reporting',
        description:
          'Benchmark liters-per-100km across routes, vehicles, and drivers to identify excessive idling and mechanical waste.',
      },
    ],
    specs: [
      { label: 'Sensor Accuracy', value: 'Up to 99.2% Calibrated' },
      { label: 'Event Detection', value: 'Refills · Drains · Idling' },
      { label: 'Reconciliation', value: 'Fuel Card vs. Tank Volume' },
    ],
  },
  {
    id: 'routes',
    tabLabel: 'Dispatch & Field App',
    headline: 'Unite route spreadsheets, drivers, sales clerks, and control room',
    summary:
      'Upload daily delivery schedules with custom Excel templates, track live route progress, and connect field staff directly to your dispatch desk.',
    capabilities: [
      {
        title: 'Custom Excel Route Import Templates',
        description:
          'Import multi-sheet daily dispatch spreadsheets in seconds with automatic customer geofence matching and missed-stop tracking.',
      },
      {
        title: 'Driver & Sales Clerk Mobile Modes',
        description:
          'Drivers sign in at route start and sign off after delivery while sales clerks log store check-ins, drop comments, and missed stop reasons.',
      },
      {
        title: 'Control Room Video Call Queue',
        description:
          'Escalate field or cold-chain issues immediately with built-in multi-technician incoming video calls from the dispatch control room.',
      },
    ],
    specs: [
      { label: 'Dispatch Input', value: 'Custom Excel / CSV Templates' },
      { label: 'Mobile Client', value: 'Tekwise Field Visits (Android)' },
      { label: 'Cloud Sync', value: 'Multi-Protocol & Server-to-Server' },
    ],
  },
  {
    id: 'onboarding',
    tabLabel: 'Self-Onboarding & Sub-Orgs',
    headline: 'Bring new fleets, trackers, and sub-organizations online in minutes',
    summary:
      'Skip long setup queues with guided fleet self-onboarding. Register GPS trackers by QR or IMEI, apply automated sensor calibration profiles, bulk-import Excel geofences and routes, and spin up isolated client sub-organizations on demand.',
    capabilities: [
      {
        title: 'QR & IMEI Tracker Registration',
        description:
          'Scan device QR codes or enter IMEI numbers to bind compatible GPS trackers, wireless BLE temperature probes, and fuel sensors directly to vehicles.',
      },
      {
        title: 'Automated Sensor Calibration & Bulk Excel Import',
        description:
          'Apply standardized tank and thermal calibration profiles while uploading customer geofences, delivery stops, and route manifests in bulk from Excel.',
      },
      {
        title: 'Instant Sub-Organization Creation',
        description:
          'Provision dedicated multi-tenant client or depot sub-organizations with role-based permissions for dispatchers, fleet managers, drivers, and sales clerks.',
      },
    ],
    specs: [
      { label: 'Device Provisioning', value: 'QR Scan · IMEI · Multi-Protocol' },
      { label: 'Data Import', value: 'Bulk Excel Geofences & Routes' },
      { label: 'Tenant Model', value: 'Instant Client Sub-Organizations' },
    ],
  },
  {
    id: 'remote',
    tabLabel: 'Remote & Server Rooms',
    headline: 'Wireless IoT environmental monitoring for critical facilities',
    summary:
      'Extend Tekwise telemetry beyond vehicles to protect data centers, server rooms, cold warehouses, and stationary backup power assets.',
    capabilities: [
      {
        title: 'Data Center & Server Room Protection',
        description:
          'Continuous ambient temperature and humidity sensing alerts IT teams before cooling failures threaten expensive servers and networking gear.',
      },
      {
        title: 'Easy-to-Deploy Wireless Sensors',
        description:
          'Install cost-effective battery-powered wireless IoT probes without invasive cabling across cold storage bays and technical rooms.',
      },
      {
        title: 'Unified Multi-Site Dashboard',
        description:
          'Monitor stationary facilities and moving fleets side by side under dedicated client sub-organizations with role-based access.',
      },
    ],
    specs: [
      { label: 'Environments', value: 'Server Rooms · Cold Stores · Depots' },
      { label: 'Connectivity', value: 'Wireless IoT / M2M Gateways' },
      { label: 'Access Model', value: 'Dedicated Client Sub-Orgs' },
    ],
  },
]

export const DEPLOYMENT_STEPS = [
  {
    step: '01',
    title: 'Guided Self-Onboarding or Technician Fitment',
    description:
      'Onboard existing compatible GPS hardware yourself via QR/IMEI registration, or schedule our technicians to install trackers, wireless temperature probes, door switches, and calibrated fuel sensors.',
  },
  {
    step: '02',
    title: 'Automated Calibration, Sub-Orgs & Bulk Import',
    description:
      'Spin up dedicated sub-organizations, apply automated sensor calibration profiles, and bulk-import customer delivery geofences and Excel route templates in minutes.',
  },
  {
    step: '03',
    title: 'Commercial Go-Live & After-Sales Support',
    description:
      'Your dispatchers, drivers, and sales clerks go live on web and Android with live control-room video support and responsive local Kenyan technical assistance.',
  },
] as const

export const INDUSTRIES = [
  {
    name: 'Dairy & Cold-Chain Distribution',
    description:
      'End-to-end chilled and frozen traceability for dairy processors, reefer trucks, and cold storage depots eliminating manual paper logs.',
    highlights: ['Drop-point temp stamps', 'Reefer & cold room probes', 'Excel route import'],
  },
  {
    name: 'Pharmaceuticals & Healthcare',
    description:
      'Strict thermal and humidity chain-of-custody records for vaccines, medical supplies, and regional cold-storage clinics.',
    highlights: ['Excursion escalation alerts', 'Audit-ready compliance logs', 'Door-open tracking'],
  },
  {
    name: 'Commercial Freight & Fuel Logistics',
    description:
      'M2M corridor visibility, 99.2%-accurate tank fuel security, and driver behavior reporting for long-haul transport fleets.',
    highlights: ['Anti-siphoning fuel probes', 'Refill vs. drain detection', 'Corridor geofences'],
  },
  {
    name: 'FMCG Distribution & Data Centers',
    description:
      'Field-force delivery check-ins for sales clerks alongside wireless temperature monitoring for server rooms and critical IT racks.',
    highlights: ['Driver & sales clerk app', 'Control-room video queue', 'Server room IoT sensors'],
  },
] as const
