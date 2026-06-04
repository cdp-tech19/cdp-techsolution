import { Product } from './types';

export const ENTERPRISE_PRODUCTS: Product[] = [
  {
    id: 'prod-nvidia-a6000',
    name: 'NVIDIA RTX A6000 Workstation GPU',
    category: 'Workstations',
    price: 4650,
    brand: 'NVIDIA',
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=600',
    description: 'Unmatched computational power with 48GB GDDR6 dedicated memory to accelerate enterprise render nodes, modeling pipelines, and local AI training models.',
    specifications: [
      '48 GB GDDR6 ECC Memory',
      '4x DisplayPort 1.4 Output',
      '10,752 Ampere CUDA Cores',
      'Max Power Draw: 300W PCIe 4.0 x16'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'prod-cisco-cat9300',
    name: 'Cisco Catalyst 9300 Enterprise Switch',
    category: 'Networking',
    price: 3499,
    brand: 'Cisco',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=600',
    description: 'Lead stacking switch built for high performance. Supports Layer 3 routing, multi-gigabit copper connectivity, and hardware-embedded security defenses.',
    specifications: [
      '24x 10G/5G/2.5G Multi-Gig Ports',
      '4x Modular 10G SFP+ Uplinks',
      'StackWise-480 Stack Stacking Engine',
      'Secure Trustworthy Solutions Architecture'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'prod-alienware-m18',
    name: 'Alienware m18 R2 Workstation Laptop',
    category: 'Laptops',
    price: 2899,
    brand: 'Alienware',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=600',
    description: 'Desktop-grade workstation laptop for professional spatial rendering, architecture design suite, map simulation systems, and compute-heavy on-site engineering.',
    specifications: [
      'Intel Core i9-14900HX (24 Cores)',
      '64GB Dual-Channel DDR5 5600MHz RAM',
      'NVIDIA GeForce RTX 4090 16GB GPU',
      '18-inch QHD+ WQXGA IPS 165Hz Screen'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'prod-dell-u49',
    name: 'Dell UltraSharp 49 Curved Monitor',
    category: 'Accessories',
    price: 1249,
    brand: 'Dell',
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&q=80&w=600',
    description: 'An expansive curve panel designed for visual command environments, NOC tracking desks, multi-stream CCTV surveillance, and spreadsheet auditing.',
    specifications: [
      '49-inch 32:9 Aspect QHD Panel (5120x1440)',
      'Built-in USB-C KVM and Hub (90W PD)',
      'Dual Speaker Interstellar sound',
      'EyeSafe hardware blue-light filter'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'prod-dell-me5',
    name: 'Dell PowerVault ME5 SAN Storage Array',
    category: 'Accessories',
    price: 7850,
    brand: 'Dell',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=600',
    description: 'High availability NAS and SAN cluster storing critical structural databases, VMs, hotel logs, backups, and CCTV recordings with enterprise parity.',
    specifications: [
      'FC 16Gb or SAS 12Gb host links',
      'Expandable up to 2.4 Petabytes capacity',
      'Active Dual Hot-swap controllers',
      'High-speed auto SSD caching layers'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'prod-meraki-mr57',
    name: 'Cisco Meraki MR57 Wi-Fi 6E Access Point',
    category: 'Networking',
    price: 1680,
    brand: 'Cisco',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600',
    description: 'A cloud-managed flagship wireless router for dense guest Wi-Fi solutions, hotel resorts, conferences rooms, and secure isolated VLAN channels.',
    specifications: [
      'Tri-Band 2.4/5/6 GHz concurrent active',
      '7.8 Gbps aggregate physical interface',
      'Continuous automated channel optimization',
      'Built-in security radio for WIDS/WIPS protection'
    ],
    inStock: true,
    featured: false
  },
  {
    id: 'prod-unifi-udm-pro',
    name: 'Ubiquiti UniFi Dream Machine Pro Gateway',
    category: 'Networking',
    price: 650,
    brand: 'Ubiquiti',
    image: 'https://images.unsplash.com/photo-1597872200919-0127a446cb44?auto=format&fit=crop&q=80&w=600',
    description: 'Unified management console serving firewall security, networking routing, VPN tunnels, and smart IP camera recordings, all in a 1U-rack mounting chassis.',
    specifications: [
      'Dual WAN: 10G SFP+ and 2.5G RJ45 router',
      'Integrated Security Gateway with Threat ID',
      'Internal 3.5\" bay for CCTV surveillance NVR',
      'Total client configuration UI'
    ],
    inStock: true,
    featured: true
  },
  {
    id: 'prod-ubiq-g5pro',
    name: 'Ubiquiti UniFi Protect G5 Pro Camera',
    category: 'CCTV & Security',
    price: 420,
    brand: 'Ubiquiti',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=600',
    description: 'Fierce security surveillance camera with high definition resolution, customized optical zoom, and intelligent neural hardware for person/vehicle identification.',
    specifications: [
      'STUNNING 4K Ultra-HD (8MP) Video Sensor',
      '3x Motorized Optical zoom (Field 110-35 deg)',
      'IP67 weatherproof casing for resort outdoors',
      'High power infrared night vision + microphone'
    ],
    inStock: true,
    featured: false
  }
];

export const HOTEL_SUCCESS_STORIES = [
  {
    hotelName: 'Grand Azure Resort & Casino',
    location: 'Bangkok, Thailand',
    rooms: 420,
    challenge: 'Unpredictable guest Wi-Fi coverage across the 3-acre pool deck causing guest check-out complaints, coupled with an archaic PMS integration.',
    solution: 'CDP redesigned the resort with over 120 Cisco Meraki Wi-Fi 6E APs, custom fiber backhaul cabling, and engineered a real-time Opera PMS check-in gateway.',
    stats: {
      wifiSpeed: '99.9% uptime achieved',
      guestSat: '+47% positive reviews on TripAdvisor IT',
      receptionTime: '55% reduction in check-in delays'
    },
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
  },
  {
    hotelName: 'Metropolitan Suites & Spa',
    location: 'Chiang Mai, Thailand',
    rooms: 185,
    challenge: 'Needed a zero-trust network segmentation design to isolate Guest TVs, POS systems, PMS servers, and Back-Office assets.',
    solution: 'We installed redundant UniFi dream systems, designed firewall structures, integrated keycard elevators to the central network, and deployed smart 4K surveillance.',
    stats: {
      wifiSpeed: 'Seamless 1 Gbps dynamic VLAN scaling',
      guestSat: '0 system breaches logged',
      receptionTime: '4 hr response SLA active'
    },
    imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800'
  }
];

export const PARTNERS = [
  { name: 'Cisco Partner', logo: 'CISCO', url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=150' },
  { name: 'Dell Technologies Authorized', logo: 'DELL', url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=150' },
  { name: 'Microsoft Solutions Partner', logo: 'MICROSOFT', url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=150' },
  { name: 'Hewlett Packard Enterprise', logo: 'HP', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150' },
  { name: 'Ubiquiti Elite Partner', logo: 'UBIQUITI', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=150' }
];
