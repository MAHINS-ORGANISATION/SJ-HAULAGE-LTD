import type { ImageSourcePropType } from 'react-native';
import { BLOG_COVER_IMAGES, SERVICE_IMAGES } from './images';

export interface Service {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  coverImage: ImageSourcePropType;
  color: string;
  gradient: readonly [string, string];
  features: string[];
  specifications: Record<string, string>;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: ImageSourcePropType;
  category: string;
  readTime: string;
  date: string;
  gradient: readonly [string, string];
}

export interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
  route: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
}

export interface OrderItem {
  serviceId: string;
  serviceName: string;
  pickupLocation: string;
  deliveryLocation: string;
  date: string;
  notes: string;
  color: string;
  quantity?: number;
}

export const COMPANY_INFO = {
  name: 'SJ HAULAGE LTD',
  appName: 'Haulix SJ',
  tagline: 'Reliable Road Freight Solutions',
  description:
    'SJ Haulage Ltd is a leading freight transport company specialising in road haulage services across the United Kingdom. We deliver excellence through reliability, efficiency, and a commitment to our customers\u2019 success.',
  email: 'info@sjhaulage.co.uk',
  phone: '+44 (0) 20 1234 5678',
  website: 'www.sjhaulage.co.uk',
  address: 'Unit 12, Logistics Park\nIndustrial Estate\nUnited Kingdom',
  established: '2015',
  version: '1.0.0',
};

export const services: Service[] = [
  {
    id: '1',
    name: 'Full Truckload',
    subtitle: 'FTL Transport',
    category: 'Road Freight',
    description:
      'Dedicated full truck exclusively for your large shipments with direct routing.',
    longDescription:
      'Our Full Truckload (FTL) service provides a complete vehicle dedicated solely to your shipment. This is the most efficient option for large volumes of freight, offering direct routes, faster transit times, and reduced risk of damage. Ideal for businesses requiring reliable, scheduled transportation of bulk goods.',
    coverImage: SERVICE_IMAGES[0],
    color: '#F97316',
    gradient: ['#F97316', '#EA580C'],
    features: [
      'Dedicated vehicle for your cargo',
      'Direct route with no intermediate stops',
      'Faster transit times guaranteed',
      'Suitable for 15\u201326 pallets',
      'Real-time GPS tracking',
      'Ideal for time-sensitive freight',
    ],
    specifications: {
      Capacity: 'Up to 26 tonnes',
      Vehicles: 'Curtainside, Box, Flatbed',
      Coverage: 'UK & Europe',
      Booking: 'Same day available',
    },
  },
  {
    id: '2',
    name: 'Part Load',
    subtitle: 'LTL Shipping',
    category: 'Road Freight',
    description:
      'Cost-effective shared truck space for smaller consignments and partial loads.',
    longDescription:
      'Our Part Load (LTL) service lets you share truck space with other shipments, making it a cost-effective solution for smaller consignments. Perfect for businesses that don\u2019t need a full truck but still require professional, reliable transportation.',
    coverImage: SERVICE_IMAGES[1],
    color: '#3B82F6',
    gradient: ['#3B82F6', '#2563EB'],
    features: [
      'Share space and reduce costs',
      'Flexible scheduling options',
      'Pallet and parcel friendly',
      'Regular scheduled routes',
      'Full tracking capability',
      'Consolidation service available',
    ],
    specifications: {
      Capacity: '1\u201315 pallets',
      Vehicles: 'Curtainside, Box Van',
      Coverage: 'UK Nationwide',
      Booking: '24\u201348 hours notice',
    },
  },
  {
    id: '3',
    name: 'Express Delivery',
    subtitle: 'Priority Service',
    category: 'Express',
    description:
      'Urgent same-day and next-day delivery for your time-critical shipments.',
    longDescription:
      'When time is critical, our Express Delivery service ensures your freight arrives on schedule. With dedicated vehicles and priority routing, we handle urgent shipments with the speed and care they demand.',
    coverImage: SERVICE_IMAGES[2],
    color: '#8B5CF6',
    gradient: ['#8B5CF6', '#7C3AED'],
    features: [
      'Same-day collection available',
      'Dedicated express vehicles',
      'Priority routing and handling',
      'Time-definite delivery windows',
      'Live tracking updates',
      'Proof of delivery confirmation',
    ],
    specifications: {
      Speed: 'Same day / Next day',
      Vehicles: 'Vans, Rigid, Artic',
      Coverage: 'UK & Ireland',
      Booking: 'Immediate dispatch',
    },
  },
  {
    id: '4',
    name: 'Container Haulage',
    subtitle: 'Port Services',
    category: 'Specialist',
    description:
      'Professional container transport from ports to your warehouse or distribution centre.',
    longDescription:
      'Our Container Haulage service provides seamless transport of shipping containers from major UK ports to your premises. We handle all sizes from 20ft to 45ft containers with our specialist equipment.',
    coverImage: SERVICE_IMAGES[3],
    color: '#14B8A6',
    gradient: ['#14B8A6', '#0D9488'],
    features: [
      '20ft, 40ft, and 45ft containers',
      'All major UK ports covered',
      'Tilt-trailer and skeletal trailers',
      'Port collection and delivery',
      'Customs clearance support',
      'Flexible storage options',
    ],
    specifications: {
      Containers: '20ft / 40ft / 45ft',
      Vehicles: 'Skeletal, Tilt-trailer',
      Ports: 'All major UK ports',
      Booking: '48 hours notice',
    },
  },
  {
    id: '5',
    name: 'Refrigerated Transport',
    subtitle: 'Cold Chain',
    category: 'Specialist',
    description:
      'Temperature-controlled haulage for perishable and sensitive goods.',
    longDescription:
      'Our refrigerated transport fleet maintains precise temperature control throughout the journey, ensuring your perishable goods arrive in perfect condition. From chilled foods to pharmaceuticals, we handle temperature-sensitive cargo with expertise.',
    coverImage: SERVICE_IMAGES[4],
    color: '#0EA5E9',
    gradient: ['#0EA5E9', '#0284C7'],
    features: [
      'Temperature range -25\u00B0C to +25\u00B0C',
      'GDP compliant for pharma',
      'Multi-temperature compartments',
      'Continuous temperature logging',
      'HACCP trained drivers',
      'Dual-evaporator systems',
    ],
    specifications: {
      Temperature: '-25\u00B0C to +25\u00B0C',
      Compliance: 'GDP, HACCP, BRC',
      Vehicles: 'Fridge Van, Fridge Rigid',
      Booking: '24 hours notice',
    },
  },
  {
    id: '6',
    name: 'Flatbed Transport',
    subtitle: 'Open Haulage',
    category: 'Specialist',
    description:
      'Flatbed haulage for construction materials, machinery, and oversized items.',
    longDescription:
      'Our flatbed transport service is perfect for cargo that doesn\u2019t fit in standard enclosed trailers. From construction materials to industrial machinery, our flatbed fleet handles it all with professional care.',
    coverImage: SERVICE_IMAGES[5],
    color: '#10B981',
    gradient: ['#10B981', '#059669'],
    features: [
      'Standard and step-frame flatbeds',
      'Crane off-loading available',
      'Securing and strapping expertise',
      'Abnormal load escorts arranged',
      'Construction site delivery',
      'HIAB crane vehicles available',
    ],
    specifications: {
      Capacity: 'Up to 29 tonnes',
      Length: 'Up to 13.6 metres',
      Vehicles: 'Flatbed, Step-frame, HIAB',
      Booking: '48 hours notice',
    },
  },
  {
    id: '7',
    name: 'Hazmat Transport',
    subtitle: 'ADR Compliant',
    category: 'Specialist',
    description:
      'Certified hazardous materials transportation with full ADR compliance.',
    longDescription:
      'Our ADR-certified fleet and trained drivers ensure the safe and compliant transport of hazardous materials. We handle all classes of dangerous goods with the highest safety standards and regulatory compliance.',
    coverImage: SERVICE_IMAGES[6],
    color: '#EF4444',
    gradient: ['#EF4444', '#DC2626'],
    features: [
      'All ADR classes handled',
      'Fully certified vehicles',
      'ADR-trained drivers',
      'Emergency response plans',
      'Complete documentation',
      'Insurance coverage included',
    ],
    specifications: {
      Classes: 'All ADR classes',
      Certification: 'ADR, DGSA compliant',
      Vehicles: 'Certified tankers, vans',
      Booking: '72 hours notice',
    },
  },
  {
    id: '8',
    name: 'Oversized Loads',
    subtitle: 'Heavy Haulage',
    category: 'Specialist',
    description:
      'Specialist transport for abnormal, oversized, and extra-heavy loads.',
    longDescription:
      'Our heavy haulage division specialises in the transport of abnormal and oversized loads. From industrial machinery to wind turbine components, we have the expertise and equipment to move the extraordinary.',
    coverImage: SERVICE_IMAGES[7],
    color: '#6366F1',
    gradient: ['#6366F1', '#4F46E5'],
    features: [
      'Low-loader and extendable trailers',
      'Police escort arrangement',
      'Route planning and surveys',
      'Bridge and height assessments',
      'STGO Cat 1, 2 & 3',
      'Project cargo management',
    ],
    specifications: {
      Weight: 'Up to 150 tonnes',
      Width: 'Up to 6.1 metres',
      Vehicles: 'Low-loader, Modular',
      Booking: 'By consultation',
    },
  },
  {
    id: '9',
    name: 'Warehouse & Storage',
    subtitle: 'Distribution Hub',
    category: 'Logistics',
    description:
      'Secure warehousing with pick, pack, and distribution services.',
    longDescription:
      'Our warehousing solutions offer secure, modern facilities with comprehensive inventory management. From short-term storage to long-term distribution partnerships, we provide flexible solutions tailored to your supply chain needs.',
    coverImage: SERVICE_IMAGES[8],
    color: '#F59E0B',
    gradient: ['#F59E0B', '#D97706'],
    features: [
      'Modern secure facilities',
      'Pick, pack, and dispatch',
      'Inventory management system',
      'Cross-docking capability',
      'Pallet and bulk storage',
      'CCTV and alarm systems',
    ],
    specifications: {
      Space: '50,000+ sq ft',
      Security: 'CCTV, Alarmed, Gated',
      System: 'WMS integrated',
      Access: '24/7 available',
    },
  },
  {
    id: '10',
    name: 'Last Mile Delivery',
    subtitle: 'Final Destination',
    category: 'Delivery',
    description:
      'Efficient last-mile delivery solutions for urban and rural destinations.',
    longDescription:
      'Our Last Mile Delivery service bridges the gap between distribution centres and final destinations. With an optimised delivery network and flexible scheduling, we ensure your goods reach their final stop efficiently.',
    coverImage: SERVICE_IMAGES[9],
    color: '#EC4899',
    gradient: ['#EC4899', '#DB2777'],
    features: [
      'Urban and rural coverage',
      'Time-slot delivery windows',
      'White glove service available',
      'Customer notification system',
      'Returns management',
      'Two-person delivery teams',
    ],
    specifications: {
      Vehicles: 'Vans, 7.5t, 18t',
      Windows: '2-hour time slots',
      Coverage: 'UK Nationwide',
      Booking: '24 hours notice',
    },
  },
  {
    id: '11',
    name: 'Cross-Docking',
    subtitle: 'Rapid Transfer',
    category: 'Logistics',
    description:
      'Streamlined cargo transfer for faster distribution without storage.',
    longDescription:
      'Our Cross-Docking service minimises storage time by transferring goods directly from inbound to outbound vehicles. This efficient process reduces handling, speeds up delivery, and optimises your supply chain.',
    coverImage: SERVICE_IMAGES[10],
    color: '#06B6D4',
    gradient: ['#06B6D4', '#0891B2'],
    features: [
      'Minimal storage time',
      'Rapid cargo transfer',
      'Consolidation and deconsolidation',
      'Quality inspection on transfer',
      'Schedule coordination',
      'Cost reduction through efficiency',
    ],
    specifications: {
      Turnaround: '2\u20134 hours typical',
      Docks: 'Multiple loading bays',
      System: 'Barcode & RFID',
      Hours: '24/7 operation',
    },
  },
  {
    id: '12',
    name: 'International Freight',
    subtitle: 'Cross-Border',
    category: 'International',
    description:
      'European road freight services with full customs and documentation support.',
    longDescription:
      'Our International Freight service covers major European routes with seamless border crossing support. We handle customs documentation, regulatory compliance, and provide end-to-end visibility for your cross-border shipments.',
    coverImage: SERVICE_IMAGES[11],
    color: '#0EA5E9',
    gradient: ['#0EA5E9', '#0369A1'],
    features: [
      'Major European routes covered',
      'Customs documentation handled',
      'T1/T2 transit documents',
      'Full regulatory compliance',
      'Multi-modal options',
      'End-to-end shipment visibility',
    ],
    specifications: {
      Routes: 'UK to EU & beyond',
      Documents: 'CMR, T1, EUR1',
      Customs: 'Full clearance service',
      Booking: '72 hours notice',
    },
  },
];

export const categories = [
  'All',
  'Road Freight',
  'Express',
  'Specialist',
  'Logistics',
  'Delivery',
  'International',
];

export const quickActions: QuickAction[] = [
  { id: '1', title: 'Services', icon: 'bus-outline', color: '#F97316', route: '/services' },
  { id: '2', title: 'Orders', icon: 'clipboard-outline', color: '#3B82F6', route: '/orders' },
  { id: '3', title: 'Contact', icon: 'mail', color: '#14B8A6', route: '/contact' },
  { id: '4', title: 'Blog', icon: 'newspaper', color: '#8B5CF6', route: '/blog' },
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Road Freight Transport in the UK',
    excerpt:
      'Exploring how technology, sustainability, and regulatory changes are reshaping the road freight industry.',
    content: `The UK road freight industry is undergoing a significant transformation. With advancements in technology, growing environmental awareness, and evolving regulations, the landscape of haulage is changing rapidly.\n\nElectric and hydrogen-powered trucks are beginning to make their mark on UK roads. Major manufacturers are investing billions in developing zero-emission heavy goods vehicles, with several models already in commercial trials.\n\nDigital transformation is also revolutionising the industry. From AI-powered route optimisation to blockchain-based supply chain tracking, technology is making freight transport more efficient, transparent, and reliable than ever before.\n\nThe government\u2019s commitment to net-zero emissions by 2050 is driving significant investment in green logistics infrastructure, including charging networks for electric HGVs and hydrogen refuelling stations.\n\nAt SJ Haulage, we\u2019re committed to staying at the forefront of these changes, ensuring our services evolve with the industry while maintaining the reliability our customers depend on.`,
    coverImage: BLOG_COVER_IMAGES[0],
    category: 'Industry',
    readTime: '5 min read',
    date: '15 Mar 2025',
    gradient: ['#F97316', '#EA580C'],
  },
  {
    id: '2',
    title: 'How to Choose the Right Haulage Service for Your Business',
    excerpt:
      'A comprehensive guide to selecting the perfect freight transport solution for your specific needs.',
    content: `Choosing the right haulage service can significantly impact your business operations and bottom line. Here\u2019s what to consider when making this important decision.\n\nFirst, assess your cargo requirements. Consider the size, weight, and nature of your goods. Full truckload (FTL) is ideal for large shipments, while less-than-truckload (LTL) offers cost savings for smaller consignments.\n\nNext, consider your timeline. If you need urgent delivery, express services with same-day or next-day options might be necessary. For regular, planned shipments, scheduled services offer better value.\n\nSpecialist requirements matter too. Temperature-sensitive goods need refrigerated transport, while hazardous materials require ADR-certified vehicles and drivers.\n\nFinally, look for a provider that offers transparency, reliability, and excellent communication. Real-time tracking, dedicated account management, and flexible solutions are hallmarks of a quality haulage partner.\n\nAt SJ Haulage, we work with you to understand your unique requirements and recommend the most suitable service from our comprehensive range.`,
    coverImage: BLOG_COVER_IMAGES[1],
    category: 'Guide',
    readTime: '4 min read',
    date: '28 Feb 2025',
    gradient: ['#3B82F6', '#2563EB'],
  },
  {
    id: '3',
    title: 'Sustainable Logistics: Our Green Initiatives',
    excerpt:
      'Discover how SJ Haulage is leading the charge towards environmentally responsible freight transport.',
    content: `Sustainability is no longer optional in the logistics industry \u2013 it\u2019s a business imperative. At SJ Haulage, we\u2019re taking concrete steps to reduce our environmental footprint.\n\nOur fleet modernisation programme ensures we operate the most fuel-efficient vehicles available. Euro 6 engines across our fleet significantly reduce NOx and particulate emissions compared to older models.\n\nRoute optimisation technology helps us minimise unnecessary mileage, reducing both fuel consumption and emissions. Our advanced planning systems ensure vehicles are loaded to maximum capacity, eliminating wasted journeys.\n\nWe\u2019re also investing in driver training programmes focused on eco-driving techniques. Small changes in driving behaviour can reduce fuel consumption by up to 15%, making a significant impact across our entire fleet.\n\nLooking ahead, we\u2019re actively exploring electric and alternative fuel vehicles for our urban delivery fleet, with plans to introduce our first zero-emission vehicles in the near future.\n\nSustainability isn\u2019t just good for the planet \u2013 it\u2019s good for business, reducing costs and meeting the growing demand from customers for greener supply chains.`,
    coverImage: BLOG_COVER_IMAGES[2],
    category: 'Sustainability',
    readTime: '4 min read',
    date: '10 Feb 2025',
    gradient: ['#10B981', '#059669'],
  },
  {
    id: '4',
    title: 'Understanding Supply Chain Resilience',
    excerpt:
      'Building a robust supply chain that can withstand disruptions and maintain service levels.',
    content: `Recent global events have highlighted the critical importance of supply chain resilience. From pandemics to geopolitical tensions, disruptions can occur at any time, making preparation essential.\n\nA resilient supply chain starts with diversification. Relying on a single supplier, route, or mode of transport creates vulnerability. By maintaining multiple options, businesses can adapt quickly when disruptions occur.\n\nVisibility is equally important. Real-time tracking and monitoring allow early identification of potential issues, enabling proactive rather than reactive responses. Modern logistics technology provides unprecedented visibility across the entire supply chain.\n\nStrong partnerships with reliable logistics providers form the backbone of supply chain resilience. A good haulage partner brings not just vehicles, but expertise, flexibility, and contingency planning to the table.\n\nAt SJ Haulage, we help our clients build resilient supply chains through flexible service options, advanced tracking technology, and dedicated account management that anticipates and responds to challenges.`,
    coverImage: BLOG_COVER_IMAGES[3],
    category: 'Logistics',
    readTime: '5 min read',
    date: '25 Jan 2025',
    gradient: ['#8B5CF6', '#7C3AED'],
  },
  {
    id: '5',
    title: 'Technology Driving Modern Freight Forward',
    excerpt:
      'How digital tools and smart systems are revolutionising the haulage industry.',
    content: `The freight transport industry is experiencing a digital revolution that\u2019s transforming every aspect of operations, from booking and planning to delivery and billing.\n\nTelematics systems now provide real-time data on vehicle location, speed, fuel consumption, and driver behaviour. This data enables better fleet management, improved safety, and significant cost savings.\n\nArtificial intelligence is being applied to route planning, predicting optimal routes based on traffic patterns, weather conditions, and delivery windows. The result is faster deliveries and reduced fuel consumption.\n\nElectronic proof of delivery (ePOD) systems have replaced paper-based processes, providing instant confirmation and reducing disputes. Customers can access delivery information in real-time, improving transparency and trust.\n\nWarehouse automation, including robotics and automated guided vehicles, is increasing efficiency in distribution centres, allowing faster processing of goods and more accurate picking.\n\nAt SJ Haulage, we embrace technology as a key differentiator, investing in the latest systems to provide our customers with efficient, transparent, and reliable service.`,
    coverImage: BLOG_COVER_IMAGES[4],
    category: 'Technology',
    readTime: '4 min read',
    date: '12 Jan 2025',
    gradient: ['#06B6D4', '#0891B2'],
  },
  {
    id: '6',
    title: 'Safety Standards in the Haulage Industry',
    excerpt:
      'Why safety is paramount in freight transport and how we maintain the highest standards.',
    content: `Safety is the cornerstone of professional haulage operations. At SJ Haulage, maintaining the highest safety standards is not just a regulatory requirement \u2013 it\u2019s a core value that drives everything we do.\n\nOur driver training programme goes beyond the minimum requirements. Regular assessments, advanced driving courses, and ongoing professional development ensure our team operates at the highest level of competence.\n\nVehicle maintenance is equally critical. Our fleet undergoes rigorous inspection schedules that exceed legal requirements. Preventive maintenance programmes identify and address potential issues before they become problems.\n\nLoad security is a specialised skill that our drivers take seriously. Proper securing of cargo prevents damage during transit and ensures safety for all road users. We invest in the best securing equipment and training.\n\nCompliance management is an ongoing commitment. From drivers\u2019 hours regulations to vehicle weight limits, our dedicated compliance team ensures every aspect of our operations meets or exceeds regulatory standards.\n\nSafety culture starts at the top and permeates every level of our organisation. Regular safety meetings, incident analysis, and continuous improvement processes keep safety at the forefront of our operations.`,
    coverImage: BLOG_COVER_IMAGES[5],
    category: 'Safety',
    readTime: '5 min read',
    date: '5 Jan 2025',
    gradient: ['#EF4444', '#DC2626'],
  },
];

export const privacyPolicyText = `Privacy Policy for Haulix SJ

Last updated: January 2025

1. INTRODUCTION

SJ Haulage Ltd ("we", "our", or "us") operates the Haulix SJ mobile application. This Privacy Policy explains our practices regarding information when you use our application.

2. NO DATA COLLECTION

We want to be completely transparent: Haulix SJ does NOT collect, store, or transmit any personal data or user information. The app operates entirely on your device.

3. LOCAL STORAGE ONLY

Any information you enter into the app (such as your profile details or order preferences) is stored locally on your device only. This data:
\u2022 Never leaves your device
\u2022 Is never transmitted to any server
\u2022 Is never shared with third parties
\u2022 Can be deleted at any time by you

4. NO PERMISSIONS REQUIRED

Haulix SJ does not request any device permissions. We do not access your:
\u2022 Camera
\u2022 Microphone
\u2022 Location
\u2022 Contacts
\u2022 Files (except PDFs generated by the app)
\u2022 Any other device features

5. NO THIRD-PARTY SERVICES

The app does not integrate with any third-party analytics, advertising, or tracking services.

6. PDF GENERATION

When you generate order confirmation PDFs, these are created and stored locally on your device. The PDF content is based solely on information you have voluntarily entered into the app.

7. CHILDREN'S PRIVACY

Our app does not collect any data from anyone, including children.

8. CHANGES TO THIS POLICY

We may update this Privacy Policy from time to time. Any changes will be reflected in the app with an updated date.

9. CONTACT US

If you have any questions about this Privacy Policy, please contact us at:
Email: ${COMPANY_INFO.email}
Phone: ${COMPANY_INFO.phone}`;
