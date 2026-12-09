import { Product } from '../types/product';

// Centralised Product Database containing all detailed product configurations.
// To add a new product to Navtech Solutions catalog, simply append an object here.
// Image paths point directly to the existing files under /images/ in the public folder.
export const products: Product[] = [
  {
    id: 'ts101basic-4g',
    slug: 'ts101basic-4g',
    name: 'TS101Basic 4G (AIS140)',
    subtitle: 'AIS 140 Certified 4G Telematics Gateway',
    description: 'The TS101Basic 4G is a certified, military-grade AIS 140 GPS tracking device designed for commercial vehicle fleets. Featuring sub-meter positioning accuracy, multi-CAN bus interfaces, and robust backup power modules, it delivers extreme reliability in demanding transit scenarios.',
    // =======================================================
    // PRODUCT HERO IMAGE
    // Replace image by changing heroImage inside products.ts
    // Image Location:
    // public/images/
    // =======================================================
    heroImage: '/images/products/TS101Basic 4G.png',
    // =======================================================
    // PRODUCT GALLERY IMAGES
    // Replace images inside products.ts gallery array
    // =======================================================
    gallery: [
      '/images/products/TS101Basic 4G.png',
      '/images/products/AT101.png'
    ],
    heroPoints: [
      { id: 1, title: '4G LTE Connectivity', x: '4%', y: '16%', icon: 'Zap' },
      { id: 2, title: 'AIS 140 Certified', x: '96%', y: '22%', icon: 'Shield' },
      { id: 3, title: 'IRNSS/NavIC Receiver', x: '2%', y: '74%', icon: 'Compass' },
      { id: 4, title: 'Internal Backup Power', x: '96%', y: '68%', icon: 'Battery' }
    ],
    highlights: [
      {
        title: 'AIS 140 Certified (IRNSS/GPS)',
        description: 'Approved by national regulatory authorities with dual-IP streaming capability and panic button hardware integration.'
      },
      {
        title: 'Sub-Meter Positioning Accuracy',
        description: 'Multi-constellation GNSS chip (GPS, GLONASS, Galileo, BeiDou, IRNSS) for precise real-time coordinates.'
      },
      {
        title: 'Multi-Sensor CAN Integration',
        description: 'Reads direct vehicle ECU parameters, digital fuel inputs, temperature logs, and custom load cells.'
      },
      {
        title: 'Intelligent Edge Power Management',
        description: 'Ultra-low battery drain with an internal rechargeable lithium-polymer backup battery for continuous offline tracking.'
      }
    ],
    features: [
      {
        title: '4G LTE Telemetry',
        description: 'High-speed data transmission with automatic fallback to 3G/2G in remote areas.',
        iconName: 'Zap',
        coordinates: { x: 28, y: 30, labelPosition: 'left' }
      },
      {
        title: 'Internal Backup Battery',
        description: '850mAh high-temperature resistant Li-Polymer battery backup for up to 72 hours of standby tracking.',
        iconName: 'Battery',
        coordinates: { x: 32, y: 72, labelPosition: 'left' }
      },
      {
        title: 'IP67 Waterproof Enclosure',
        description: 'Robust, dust-proof, and waterproof casing to withstand harsh under-the-hood engine environments.',
        iconName: 'Shield',
        coordinates: { x: 72, y: 25, labelPosition: 'right' }
      },
      {
        title: 'Dual SIM Slot Config',
        description: 'Dual carrier redundancy automatically switching to the strongest network signal.',
        iconName: 'Cpu',
        coordinates: { x: 68, y: 68, labelPosition: 'right' }
      }
    ],
    technicalSpecifications: [
      { parameter: 'GNSS Engine', value: 'GPS, GLONASS, Galileo, BeiDou, IRNSS' },
      { parameter: 'Frequency Bands', value: '4G LTE-FDD: B1/B3/B5/B8; 2G GSM: 900/1800MHz' },
      { parameter: 'SIM Interface', value: 'Dual Micro SIM slots (Auto-failover)' },
      { parameter: 'Power Inputs', value: '9V - 36V DC vehicle battery range' },
      { parameter: 'Internal Battery', value: '3.7V 850mAh rechargeable Li-Polymer' },
      { parameter: 'Analog / Digital Inputs', value: '4 Digital Inputs, 2 Analog Inputs, 2 Outputs' },
      { parameter: 'Communication Interface', value: 'RS232/RS485 & CAN Bus OBD compatibility' },
      { parameter: 'Operating Temperature', value: '-25°C to +85°C ambient range' },
      { parameter: 'Ingress Protection', value: 'IP67 certified dust/water resistance' }
    ],
    applications: [
      { title: 'Logistics & Cargo', description: 'Real-time routing, dispatch security, and geofencing limits.', iconName: 'Truck' },
      { title: 'Public Transport', description: 'AIS 140 safety tracking, emergency panic alarm integration, SOS telemetry.', iconName: 'Bus' },
      { title: 'Construction Fleet', description: 'Monitor engine hours, fuel utilization levels, and equipment runtimes.', iconName: 'HardHat' },
      { title: 'Waste Management', description: 'Collection updates, payload details, and bin lifting location tags.', iconName: 'Recycle' }
    ],
    downloads: [
      { title: 'TS101Basic 4G Technical Datasheet', description: 'Complete hardware specifications, GNSS/4G architecture, electrical pinouts, and AIS 140 compliance.', fileUrl: '/datasheets/ts101basic-4g-datasheet.pdf', fileSize: '151 KB PDF' },
      { title: 'TS101Basic 4G Installation Manual', description: 'Step-by-step wiring configurations for 12V and 24V commercial vehicle installations.', fileUrl: '/datasheets/ts101basic-4g-manual.pdf', fileSize: '151 KB PDF' }
    ],
    faq: [
      { question: 'What is AIS 140 certification, and why is it required?', answer: 'AIS 140 is the standard mandated by the Government of India for intelligent transport systems. It requires vehicle tracking devices to support dual IP addresses, emergency buttons (SOS panic triggers), and multi-constellation GNSS tracking including India\'s IRNSS satellite system.' },
      { question: 'Does the TS101 support direct CAN Bus reading?', answer: 'Yes. The TS101Basic 4G comes with integrated CAN Bus and OBD interfaces to read parameters like vehicle speed, odometer reading, RPM, fuel level, and engine error codes directly from the vehicle ECU.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'TS101Basic 4G (AIS140) GPS Tracker | Navtech Solutions',
      description: 'Acquire Navtech Solutions certified TS101 4G AIS 140 GPS tracker. Features sub-meter accuracy, dual SIM redundancy, CAN bus interface, and emergency button inputs.',
      keywords: ['AIS 140 GPS Tracker', '4G vehicle tracking device', 'TS101Basic 4G', 'fleet telematics gateway', 'sub-meter GPS']
    }
  },
  {
    id: 'bharat101-plus-4g',
    slug: 'bharat101-plus-4g',
    name: 'BHARAT101 PLUS 4G (AIS140)',
    subtitle: 'AIS 140 Compliant Advanced Telematics Device',
    description: 'The BHARAT101 PLUS 4G is a premier vehicle tracking system designed for transit compliance and heavy machinery diagnostics. Equipped with secure network modules and advanced sensor interfaces, it enables seamless remote command operations.',
    // =======================================================
    // PRODUCT HERO IMAGE
    // Replace image by changing heroImage inside products.ts
    // =======================================================
    heroImage: '/images/products/BHARAT101 PLUS 4G.png',
    // =======================================================
    // PRODUCT GALLERY IMAGES
    // Replace images inside products.ts gallery array
    // =======================================================
    gallery: [
      '/images/products/BHARAT101 PLUS 4G.png',
      '/images/products/AT101.png'
    ],
    heroPoints: [
      { id: 1, title: '4G LTE Reliability', x: '4%', y: '16%', icon: 'Zap' },
      { id: 2, title: 'AIS 140 Approved', x: '96%', y: '22%', icon: 'Shield' },
      { id: 3, title: 'Dual IP Streaming', x: '2%', y: '74%', icon: 'Activity' },
      { id: 4, title: 'Heavy Duty Enclosure', x: '96%', y: '68%', icon: 'Shield' }
    ],
    highlights: [
      { title: 'Compliance Redefined', description: 'Meets every governmental standard for public transport and hazardous cargo vehicle telemetry.' },
      { title: 'Anti-Tamper Housing', description: 'Embedded casing sensors detect device disassembly or removal and immediately report alert logs.' }
    ],
    features: [
      { title: '4G LTE Reliability', description: 'Ensures persistent tracking updates even in crowded metropolitan or remote highway paths.', iconName: 'Zap', coordinates: { x: 50, y: 20, labelPosition: 'top' } },
      { title: 'Heavy Duty Enclosure', description: 'IP67 rated, heat-resistant structure built to survive extreme truck operations.', iconName: 'Shield', coordinates: { x: 50, y: 80, labelPosition: 'bottom' } }
    ],
    technicalSpecifications: [
      { parameter: 'Hardware Model', value: 'BHARAT101 PLUS 4G' },
      { parameter: 'GNSS Mode', value: 'GPS + IRNSS (NavIC) dual-mode tracking' },
      { parameter: 'Data Bandwidth', value: '4G LTE network with automatic 3G/2G fallback' },
      { parameter: 'Operating Voltage', value: '9V to 36V DC wide-range vehicle input' },
      { parameter: 'Regulatory Compliance', value: 'AIS 140 certified with Dual-IP streaming support' },
      { parameter: 'Emergency Interface', value: 'Dedicated digital inputs for SOS panic buttons' },
      { parameter: 'Tamper Security', value: 'Embedded casing disassembly detection & alert triggers' },
      { parameter: 'Ingress Protection', value: 'IP67 heavy-duty, heat-resistant enclosure' },
      { parameter: 'Remote Management', value: 'Over-the-air remote command & diagnostic operations' }
    ],
    applications: [
      { title: 'School Bus Fleets', description: 'Student safety, tracking stops, and speed limit governance.', iconName: 'Bus' },
      { title: 'Construction Machinery', description: 'Track excavator locations, engine load hours, and prevent diesel theft.', iconName: 'HardHat' }
    ],
    downloads: [
      { title: 'BHARAT101 PLUS 4G Technical Datasheet', description: 'Complete specifications, sensor interfaces, and AIS 140 compliance overview.', fileUrl: '/datasheets/bharat101-plus-4g-datasheet.pdf', fileSize: '130 KB PDF' },
      { title: 'BHARAT101 PLUS 4G Installation Manual', description: 'Heavy vehicle installation guidelines, SOS panic trigger wiring, and validation steps.', fileUrl: '/datasheets/bharat101-plus-4g-manual.pdf', fileSize: '132 KB PDF' }
    ],
    faq: [
      { question: 'Does the BHARAT101 PLUS support panic buttons?', answer: 'Yes. It features dedicated digital inputs to connect panic buttons for emergency alerts.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'BHARAT101 PLUS 4G (AIS140) Tracker | Navtech Solutions',
      description: 'Acquire Navtech Solutions certified BHARAT101 PLUS 4G GPS tracker. Built for enterprise commercial fleets and transit regulatory compliance.',
      keywords: ['BHARAT101 PLUS', 'AIS 140 GPS tracker', 'Navtech Solutions GPS', 'commercial vehicle tracking']
    }
  },
  {
    id: 'ux101-al',
    slug: 'ux101-al',
    name: 'UX101 - AL (AIS140)',
    subtitle: 'AIS 140 Intelligent Vehicle Tracking Terminal',
    description: 'The UX101 - AL is a high-performance, compact telematics terminal engineered for logistics, dispatch, and commercial transit routing. It integrates analog inputs for fuel monitoring and digital sensor systems in a lightweight, modern layout.',
    // =======================================================
    // PRODUCT HERO IMAGE
    // Replace image by changing heroImage inside products.ts
    // =======================================================
    heroImage: '/images/products/UX101 - AL.png',
    // =======================================================
    // PRODUCT GALLERY IMAGES
    // Replace images inside products.ts gallery array
    // =======================================================
    gallery: [
      '/images/products/UX101 - AL.png',
      '/images/products/AT101.png'
    ],
    heroPoints: [
      { id: 1, title: 'Sub-Meter GNSS', x: '4%', y: '16%', icon: 'Compass' },
      { id: 2, title: '4G Telemetry Stream', x: '96%', y: '22%', icon: 'Zap' },
      { id: 3, title: 'Analog Sensor Port', x: '2%', y: '74%', icon: 'Sliders' },
      { id: 4, title: 'Compact Footprint', x: '96%', y: '68%', icon: 'Shield' }
    ],
    highlights: [
      { title: 'Sub-meter GNSS', description: 'Precise coordinates for efficient logistics routing.' },
      { title: 'Compact Footprint', description: 'Easy installation inside standard dashboards without wire clutter.' }
    ],
    features: [
      { title: 'Analog Sensor Input', description: 'Integrates with fuel rods and temperature sensors.', iconName: 'Sliders', coordinates: { x: 30, y: 50, labelPosition: 'left' } },
      { title: 'LTE connectivity', description: 'Reliable 4G telemetry streams to FMS platforms.', iconName: 'Zap', coordinates: { x: 70, y: 50, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Device Model', value: 'UX101 - AL (AIS140)' },
      { parameter: 'GNSS Positioning', value: 'Sub-meter multi-constellation GNSS precision' },
      { parameter: 'Cellular Band', value: '4G LTE-FDD reliable FMS telemetry stream' },
      { parameter: 'Input Ports', value: '2 Digital inputs, 1 Analog sensor input' },
      { parameter: 'Sensor Compatibility', value: 'Supports analog fuel level rods & temperature probes' },
      { parameter: 'Regulatory Compliance', value: 'AIS 140 intelligent vehicle tracking terminal' },
      { parameter: 'Form Factor', value: 'Compact lightweight chassis for standard dashboard mounting' },
      { parameter: 'Ingress Protection', value: 'Splash-proof housing (protective secondary casing advised under-bonnet)' }
    ],
    applications: [
      { title: 'Logistics Fleet', description: 'Manage route execution, trip histories, and active geofences.', iconName: 'Truck' }
    ],
    downloads: [
      { title: 'UX101 - AL Technical Datasheet', description: 'AIS 140 terminal specifications, I/O port parameters, and sensor integration.', fileUrl: '/datasheets/ux101-al-datasheet.pdf', fileSize: '129 KB PDF' },
      { title: 'UX101 - AL Installation Manual', description: 'Step-by-step wiring instructions and analog sensor setup for installer teams.', fileUrl: '/datasheets/ux101-al-manual.pdf', fileSize: '131 KB PDF' }
    ],
    faq: [
      { question: 'Is the UX101 - AL waterproof?', answer: 'The casing is splash-proof. For under-the-bonnet installation, a protective secondary casing is recommended.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'UX101 - AL (AIS140) GPS Tracker | Navtech Solutions',
      description: 'Acquire the Navtech Solutions UX101 - AL GPS tracker terminal. High fidelity tracking for commercial trucks and passenger fleets.',
      keywords: ['UX101 - AL', 'AIS 140 tracker', 'Navtech Solutions', 'fleet GPS device']
    }
  },
  {
    id: 'ux101-al-plus-plus',
    slug: 'ux101-al-plus-plus',
    name: 'UX101 - AL++ (AIS140)',
    subtitle: 'Ultra Telematics Gateway with Multi-Sensor Support',
    description: 'The UX101 - AL++ is our most advanced hardware terminal in the UX series. It provides extensive interfaces for CAN bus decoding, multi-sensor loops, driver RFID validation, and two-way voice modules.',
    // =======================================================
    // PRODUCT HERO IMAGE
    // Replace image by changing heroImage inside products.ts
    // =======================================================
    heroImage: '/images/products/UX101 - AL++.png',
    // =======================================================
    // PRODUCT GALLERY IMAGES
    // Replace images inside products.ts gallery array
    // =======================================================
    gallery: [
      '/images/products/UX101 - AL++.png',
      '/images/products/AT101.png'
    ],
    heroPoints: [
      { id: 1, title: 'CAN Bus Port', x: '4%', y: '16%', icon: 'Cpu' },
      { id: 2, title: 'Two-Way Voice Link', x: '96%', y: '22%', icon: 'Activity' },
      { id: 3, title: 'Sub-Meter GNSS', x: '2%', y: '74%', icon: 'Compass' },
      { id: 4, title: 'Rugged Enclosure', x: '96%', y: '68%', icon: 'Shield' }
    ],
    highlights: [
      { title: 'Maximum Interfaces', description: 'RS232, RS485, and CAN bus compatibility on a single mainboard.' },
      { title: 'Dynamic Edge Computing', description: 'Calculates active driver behavior variables and sends alert flags instantly.' }
    ],
    features: [
      { title: 'CAN Bus Port', description: 'Direct interface with vehicle electronics to extract RPM and engine codes.', iconName: 'Cpu', coordinates: { x: 30, y: 30, labelPosition: 'left' } },
      { title: 'Two-way Voice Link', description: 'Dedicated voice channel connecting cab drivers to fleet operators.', iconName: 'Activity', coordinates: { x: 70, y: 70, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Device Model', value: 'UX101 - AL++ (AIS140)' },
      { parameter: 'Communication Ports', value: '1 CAN Bus, 1 RS232, 1 RS485 on mainboard' },
      { parameter: 'Engine Diagnostics', value: 'Direct CAN Bus decoding (RPM, ECU error codes)' },
      { parameter: 'Internal Memory', value: 'Offline flash buffer for up to 50,000 coordinates' },
      { parameter: 'Audio & Driver ID', value: 'Two-way cab voice channel & driver RFID validation' },
      { parameter: 'Edge Analytics', value: 'On-board dynamic driver behavior flag computation' },
      { parameter: 'Positioning Accuracy', value: 'Sub-meter GNSS localization' },
      { parameter: 'Sensor Architecture', value: 'Multi-sensor loop ready (reefer temperature & door monitoring)' }
    ],
    applications: [
      { title: 'Refrigerated Fleets', description: 'Monitor multiple temperature zones and open doors.', iconName: 'Snowflake' }
    ],
    downloads: [
      { title: 'UX101 - AL++ Spec Sheet', description: 'Full architectural specifications, CAN bus & RS232/RS485 pin interfaces.', fileUrl: '/datasheets/ux101-al-plus-plus-datasheet.pdf', fileSize: '130 KB PDF' }
    ],
    faq: [
      { question: 'Does the AL++ store data offline?', answer: 'Yes. If cellular network service is unavailable, it saves tracking points in its internal flash memory and uploads them automatically when signal returns.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'UX101 - AL++ Advanced Telematics Gateway | Navtech Solutions',
      description: 'Acquire Navtech Solutions premium UX101 - AL++ GPS tracker. Supports CAN bus engine data decoding and multi-sensor configurations.',
      keywords: ['UX101 - AL++', 'CAN bus tracker', 'advanced GPS telematics', 'multi-sensor GPS gateway']
    }
  },
  {
    id: 'bharat101-with-irnss',
    slug: 'bharat101-with-irnss',
    name: 'BHARAT101 WITH IRNSS (AIS140)',
    subtitle: 'IRNSS Enabled Regulatory Compliant GPS Tracker',
    description: 'The BHARAT101 WITH IRNSS is a specialized vehicle tracking unit designed for maximum compliance. Utilizing India\'s proprietary IRNSS (NavIC) satellite array, it guarantees high-security, uninterrupted localization.',
    // =======================================================
    // PRODUCT HERO IMAGE
    // Replace image by changing heroImage inside products.ts
    // =======================================================
    heroImage: '/images/products/BHARAT101- WITH IRNSS.png',
    // =======================================================
    // PRODUCT GALLERY IMAGES
    // Replace images inside products.ts gallery array
    // =======================================================
    gallery: [
      '/images/products/BHARAT101- WITH IRNSS.png',
      '/images/products/AT101.png'
    ],
    heroPoints: [
      { id: 1, title: 'NavIC Satellite Lock', x: '4%', y: '16%', icon: 'Compass' },
      { id: 2, title: 'AIS 140 Certified', x: '96%', y: '22%', icon: 'Shield' },
      { id: 3, title: 'Dual IP Server Sync', x: '2%', y: '74%', icon: 'Zap' },
      { id: 4, title: 'SOS Panic Port', x: '96%', y: '68%', icon: 'Activity' }
    ],
    highlights: [
      { title: 'NavIC Satellite Support', description: 'Utilizes Indian regional navigation satellites to ensure tracking precision across the Indian subcontinent.' },
      { title: 'Dual IP Transmissions', description: 'Streams coordinates to both government control server clusters and private FMS software simultaneously.' }
    ],
    features: [
      { title: 'IRNSS/NavIC Receiver', description: 'Dual-frequency receiver lock to access secure satellite structures.', iconName: 'Zap', coordinates: { x: 50, y: 25, labelPosition: 'top' } },
      { title: 'Panic Input Line', description: 'Direct connection to driver and passenger SOS emergency buttons.', iconName: 'Shield', coordinates: { x: 50, y: 75, labelPosition: 'bottom' } }
    ],
    technicalSpecifications: [
      { parameter: 'Device Model', value: 'BHARAT101 WITH IRNSS (AIS140)' },
      { parameter: 'Sensing Platform', value: 'IRNSS (NavIC) + GPS + GLONASS multi-constellation' },
      { parameter: 'Receiver Lock', value: 'Dual-frequency NavIC + GNSS regional positioning' },
      { parameter: 'Regulatory Stamp', value: 'AIS 140 / CDAC certified for Indian transit compliance' },
      { parameter: 'Transmission Mode', value: 'Simultaneous Dual-IP streaming (Gov + Private FMS)' },
      { parameter: 'Safety Interface', value: 'Dedicated driver & passenger SOS panic input line' },
      { parameter: 'Primary Applications', value: 'Public transport, hazmat cargo & oil tanker fleets' }
    ],
    applications: [
      { title: 'Oil Tankers', description: 'Hazardous cargo routing, strict speeds, emergency warnings.', iconName: 'Droplet' }
    ],
    downloads: [
      { title: 'BHARAT101 IRNSS Technical Datasheet', description: 'IRNSS / NavIC specs, dual-IP architecture, and AIS 140 certification overview.', fileUrl: '/datasheets/bharat101-with-irnss-datasheet.pdf', fileSize: '154 KB PDF' }
    ],
    faq: [
      { question: 'What is IRNSS?', answer: 'IRNSS (also known as NavIC) is an independent regional satellite system developed by India, offering high-fidelity positioning services inside the region.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'BHARAT101 WITH IRNSS GPS Tracker | Navtech Solutions',
      description: 'Acquire Navtech Solutions IRNSS / NavIC certified AIS 140 tracking device. Compliant with public transit regulatory standards.',
      keywords: ['IRNSS GPS tracker', 'NavIC vehicle tracking', 'AIS 140 IRNSS device', 'Navtech Solutions BHARAT101']
    }
  },
  {
    id: 'ts101-basic-ev',
    slug: 'ts101-basic-ev',
    name: 'TS101 BASIC EV',
    subtitle: 'Specialized Electric Vehicle Telematics Gateway',
    description: 'The TS101 BASIC EV is a specialized tracking hardware solution designed for electric vehicles. It supports high-voltage battery inputs, motor temperature readings, state of charge (SoC) parameters, and battery health telemetry.',
    // =======================================================
    // PRODUCT HERO IMAGE
    // Replace image by changing heroImage inside products.ts
    // =======================================================
    heroImage: '/images/products/TS101 BASIC EV.png',
    // =======================================================
    // PRODUCT GALLERY IMAGES
    // Replace images inside products.ts gallery array
    // =======================================================
    gallery: [
      '/images/products/TS101 BASIC EV.png',
      '/images/products/AT101.png'
    ],
    heroPoints: [
      { id: 1, title: 'EV State of Charge', x: '4%', y: '16%', icon: 'Battery' },
      { id: 2, title: '100V DC Safe Input', x: '96%', y: '22%', icon: 'Zap' },
      { id: 3, title: 'BMS CAN Decoding', x: '2%', y: '74%', icon: 'Cpu' },
      { id: 4, title: 'Thermal Alarms', x: '96%', y: '68%', icon: 'Thermometer' }
    ],
    highlights: [
      { title: 'EV State of Charge (SoC)', description: 'Monitor electric battery levels, consumption ratios, and remaining distance calculations in real-time.' },
      { title: 'High Voltage Safety', description: 'Isolated wiring designed to handle vehicle voltages up to 100V DC safely.' }
    ],
    features: [
      { title: 'EV CAN Protocol Decode', description: 'Decodes state of charge (SoC) and temperature inputs directly from BMS systems.', iconName: 'Cpu', coordinates: { x: 30, y: 50, labelPosition: 'left' } },
      { title: 'Battery Alert Dispatcher', description: 'Sends alarms for low battery thresholds, cell overheating, and charge status.', iconName: 'Activity', coordinates: { x: 70, y: 50, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Device Model', value: 'TS101 BASIC EV' },
      { parameter: 'Voltage Input Range', value: '9V to 100V DC isolated high-voltage protection' },
      { parameter: 'EV Architecture Support', value: 'Compatible with 48V, 60V & 72V electric vehicle packs' },
      { parameter: 'BMS Communication', value: 'CAN Bus / RS485 BMS protocol decoding' },
      { parameter: 'Battery Telemetry', value: 'Real-time State of Charge (SoC) & remaining range' },
      { parameter: 'Thermal & Motor Metrics', value: 'Motor temperature & battery cell heat monitoring' },
      { parameter: 'Smart Alerting', value: 'Low SoC threshold, cell overheat & charger connection events' }
    ],
    applications: [
      { title: 'E-Rikshaws & Three Wheelers', description: 'Monitor state of charge, passenger locations, and charging profiles.', iconName: 'Zap' },
      { title: 'Electric Delivery Vans', description: 'Predict delivery ranges, review cell temperatures, log charging times.', iconName: 'Truck' }
    ],
    downloads: [
      { title: 'TS101 BASIC EV Technical Datasheet', description: '9V–100V DC EV gateway specifications, BMS CAN decoding, and thermal alarms.', fileUrl: '/datasheets/ts101-basic-ev-datasheet.pdf', fileSize: '150 KB PDF' },
      { title: 'TS101 BASIC EV Installation Manual', description: 'High-voltage isolation guidelines, BMS CAN/RS485 connection, and EV wiring guide.', fileUrl: '/datasheets/ts101-basic-ev-manual.pdf', fileSize: '152 KB PDF' }
    ],
    faq: [
      { question: 'What voltage can this device support?', answer: 'The TS101 BASIC EV supports voltage inputs up to 100V DC, making it ideal for standard 48V, 60V, and 72V electric vehicle systems.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'TS101 BASIC EV Tracker | Electric Vehicle Telematics | Navtech Solutions',
      description: 'Acquire Navtech Solutions specialized TS101 BASIC EV tracker. Monitor battery SoC, motor temperature levels, and charger connection times.',
      keywords: ['electric vehicle tracker', 'EV telematics gateway', 'BMS CAN tracker', 'state of charge tracking']
    }
  },
  {
    id: 'at101-4g',
    slug: 'at101-4g',
    name: 'AT101 4G',
    subtitle: 'Long-Life Wireless Asset Tracker',
    description: 'The AT101 4G is a standalone, battery-powered asset tracker designed for shipping containers, trailers, and valuable assets. Operating on a large internal battery with smart sleep algorithms, it tracks cargo locations without vehicle power connections.',
    // =======================================================
    // PRODUCT HERO IMAGE
    // Replace image by changing heroImage inside products.ts
    // =======================================================
    heroImage: '/images/products/AT101.png',
    // =======================================================
    // PRODUCT GALLERY IMAGES
    // Replace images inside products.ts gallery array
    // =======================================================
    gallery: [
      '/images/products/AT101.png',
      '/images/products/TS101Basic 4G.png'
    ],
    heroPoints: [
      { id: 1, title: '3-Year Battery Life', x: '4%', y: '16%', icon: 'Battery' },
      { id: 2, title: 'Magnetic Mount', x: '96%', y: '22%', icon: 'Shield' },
      { id: 3, title: 'Optical Tamper Alert', x: '2%', y: '74%', icon: 'ShieldAlert' },
      { id: 4, title: '4G LTE Telemetry', x: '96%', y: '68%', icon: 'Zap' }
    ],
    highlights: [
      { title: 'Standalone Operations', description: 'Runs on long-life internal lithium cells. No wires or connection required.' },
      { title: 'Magnets Mount', description: 'Powerful industrial magnets allow fast placement onto shipping container frames.' }
    ],
    features: [
      { title: 'High-Capacity Cell', description: 'Provides up to 3 years of tracking updates (1 position per day format).', iconName: 'Battery', coordinates: { x: 50, y: 30, labelPosition: 'top' } },
      { title: 'Light Tamper Alert', description: 'Built-in optical sensor detects if the device is removed from the asset and sends alerts.', iconName: 'Shield', coordinates: { x: 50, y: 70, labelPosition: 'bottom' } }
    ],
    technicalSpecifications: [
      { parameter: 'Device Model', value: 'AT101 4G Wireless Asset Tracker' },
      { parameter: 'Cellular Link', value: '4G LTE standalone asset telemetry' },
      { parameter: 'Battery Chemistry', value: 'High-capacity Lithium-Thionyl Chloride (replaceable, non-rechargeable)' },
      { parameter: 'Battery Endurance', value: 'Up to 3 years standby (1 position/day sleep schedule)' },
      { parameter: 'Integrated Sensors', value: 'Optical light sensor, 3-axis motion sensor, temperature sensor' },
      { parameter: 'Tamper Security', value: 'Optical light removal detection with instant alert dispatch' },
      { parameter: 'Mounting Style', value: 'Zero-wiring standalone unit with heavy-duty industrial magnets' }
    ],
    applications: [
      { title: 'Cargo Containers', description: 'Track sea cargo containers, logistics crates, and international shipments.', iconName: 'Box' }
    ],
    downloads: [
      { title: 'AT101 4G Specification Sheet', description: 'Standalone 4G asset tracking specs, Lithium-Thionyl Chloride endurance, and tamper alerts.', fileUrl: '/datasheets/at101-4g-datasheet.pdf', fileSize: '134 KB PDF' }
    ],
    faq: [
      { question: 'Is the battery rechargeable?', answer: 'No. The AT101 4G uses high-capacity industrial Lithium-Thionyl Chloride batteries to ensure extreme lifespan. The battery cell is replaceable once depleted.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'AT101 4G Wireless Asset Tracker | Navtech Solutions',
      description: 'Acquire Navtech Solutions standalone AT101 4G asset tracker. Features magnetic attachment, optical tamper alerts, and multi-year battery life.',
      keywords: ['asset tracker device', 'wireless container GPS', 'magnetic tracker 4G', 'long-life battery GPS']
    }
  },
  
  // =================================-------------------------
  // Mappings for redirect example slugs matching the prompt requirements
  // =================================-------------------------
  {
    id: 'tm100-4g',
    slug: 'tm100-4g',
    name: 'Trackmaster TM100 4G',
    subtitle: 'Compact 4G Telematics Gateway & GPS Tracker',
    description: 'The Trackmaster TM100 4G is a compact, high-precision GPS tracking device designed for modern fleets. Fully compliant with international telematics standards, it provides sub-meter localization accuracy, CAN interface inputs, and robust backup battery power.',
    heroImage: '/images/products/TS101Basic 4G.png',
    gallery: ['/images/products/TS101Basic 4G.png', '/images/products/AT101.png'],
    heroPoints: [
      { id: 1, title: 'Sub-Meter GNSS', x: '4%', y: '16%', icon: 'Compass' },
      { id: 2, title: '4G LTE Stream', x: '96%', y: '22%', icon: 'Zap' },
      { id: 3, title: '72H Backup Power', x: '2%', y: '74%', icon: 'Battery' },
      { id: 4, title: 'IP65 Weatherproof', x: '96%', y: '68%', icon: 'Shield' }
    ],
    highlights: [
      { title: 'Sub-meter Accuracy', description: 'Advanced multi-constellation GNSS chipset.' },
      { title: 'Sleek Layout', description: 'Extremely small form factor for simple, hidden installations.' }
    ],
    features: [
      { title: '4G Connectivity', description: 'Ensures persistent tracking updates even in weak signal areas.', iconName: 'Zap', coordinates: { x: 30, y: 50, labelPosition: 'left' } },
      { title: 'Backup Power', description: 'Internal battery keeps tracking active for up to 72 hours if main power fails.', iconName: 'Battery', coordinates: { x: 70, y: 50, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Hardware Model', value: 'Trackmaster TM100 4G' },
      { parameter: 'GNSS Engine', value: 'GPS, GLONASS, Galileo, BeiDou, IRNSS (Sub-meter)' },
      { parameter: 'Cellular Connectivity', value: '4G LTE telemetry with weak-signal persistence' },
      { parameter: 'Voltage Input', value: '9V to 36V DC' },
      { parameter: 'Backup Battery', value: 'Internal backup power (Up to 72 hours offline tracking)' },
      { parameter: 'Diagnostic Interface', value: 'CAN interface & OBD vehicle speed / trouble code reading' },
      { parameter: 'Ingress Protection', value: 'IP65 dust resistance in ultra-compact covert housing' }
    ],
    applications: [
      { title: 'Logistics Fleet', description: 'Trip tracking, geo-routing, and arrival time projections.', iconName: 'Truck' }
    ],
    downloads: [
      { title: 'TM100 Specification Sheet', description: 'Compact 4G tracker specifications, 72-hour backup power, and OBD interfaces.', fileUrl: '/datasheets/tm100-4g-datasheet.pdf', fileSize: '149 KB PDF' }
    ],
    faq: [
      { question: 'Does the TM100 support engine diagnostics?', answer: 'Yes, it integrates with vehicle OBD ports to read engine speeds and error codes.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'Trackmaster TM100 4G GPS Tracker | Navtech Solutions',
      description: 'Acquire Navtech Solutions certified TM100 4G GPS tracker. Features sub-meter accuracy, internal backup power, and OBD diagnostics support.',
      keywords: ['TM100 4G GPS', 'Trackmaster telematics gateway', 'fleet diagnostics tracker']
    }
  },
  {
    id: 'mdvr-ai',
    slug: 'mdvr-ai',
    name: 'Navtech MDVR-AI Gateway',
    subtitle: 'AI-Powered Mobile DVR & Fleet Safety Console',
    description: 'The Navtech MDVR-AI is a premium fleet console supporting 4 channels of HD recording and real-time ADAS (Advanced Driver Assistance System) diagnostics. Backed by edge AI processors, it detects lane drifting, collision coordinates, and driver distraction alerts.',
    heroImage: '/images/products/UX101 - AL++.png',
    gallery: ['/images/products/UX101 - AL++.png', '/images/products/AT101.png'],
    heroPoints: [
      { id: 1, title: 'Edge AI 2.5 TOPS', x: '4%', y: '16%', icon: 'Cpu' },
      { id: 2, title: '4-Ch HD Video', x: '96%', y: '22%', icon: 'Video' },
      { id: 3, title: 'DSM Fatigue Warning', x: '2%', y: '74%', icon: 'Activity' },
      { id: 4, title: 'Anti-Shock Chassis', x: '96%', y: '68%', icon: 'Shield' }
    ],
    highlights: [
      { title: 'Edge AI Diagnostics', description: 'Real-time fatigue warning, lane departure warnings, and pedestrian sensors.' },
      { title: 'Full HD Recording', description: 'Saves 4 feeds concurrently to a secure shockproof solid-state SSD.' }
    ],
    features: [
      { title: 'Infrared Cabin Camera', description: 'Tracks driver drowsiness and focus levels in any lighting.', iconName: 'Activity', coordinates: { x: 30, y: 50, labelPosition: 'left' } },
      { title: 'Solid State Enclosure', description: 'Anti-shock suspension design prevents data loss in bumpy off-road zones.', iconName: 'Shield', coordinates: { x: 70, y: 50, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Hardware Model', value: 'Navtech MDVR-AI Gateway' },
      { parameter: 'AI Hardware Processor', value: '2.5 TOPS Neural Edge AI Engine' },
      { parameter: 'Video Input Channels', value: '4 concurrent channels AHD (1080P Full HD)' },
      { parameter: 'Cellular Band', value: '4G LTE FDD remote telemetry & live video streaming' },
      { parameter: 'Active Safety AI (ADAS)', value: 'Lane departure warning, pedestrian & collision detection' },
      { parameter: 'Driver Monitoring (DSM)', value: 'Infrared cabin camera for fatigue, drowsiness & phone usage alerts' },
      { parameter: 'Storage Media', value: 'Shockproof solid-state SSD local loop recording' },
      { parameter: 'Chassis Engineering', value: 'Anti-shock suspension enclosure for off-road & heavy fleets' }
    ],
    applications: [
      { title: 'Public Transport', description: 'Reefer security, student cabin validation, safety panic triggers.', iconName: 'Bus' }
    ],
    downloads: [
      { title: 'MDVR-AI Technical Spec', description: 'AI neural gateway specs, 4-channel AHD video parameters, ADAS & DSM overview.', fileUrl: '/datasheets/mdvr-ai-datasheet.pdf', fileSize: '129 KB PDF' }
    ],
    faq: [
      { question: 'What is DSM tracking?', answer: 'Driver Status Monitoring uses infrared camera arrays to detect driver sleepiness, phone usage, and distraction alerts.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'Navtech MDVR-AI Mobile DVR | Navtech Solutions',
      description: 'Acquire Navtech Solutions AI-driven Mobile DVR. Features ADAS collision avoidance, DSM fatigue alerts, and 4G remote live streams.',
      keywords: ['Mobile DVR AI', 'fleet ADAS camera', 'driver fatigue tracker']
    }
  },
  {
    id: 'fuel-sensor',
    slug: 'fuel-sensor',
    name: 'Fuel Sensor',
    subtitle: 'High-Precision Capacitive Fuel Level Sensor',
    description: 'The Fuel Sensor is an industrial capacitance probe built to measure vehicle fuel levels with extreme sub-millimeter precision. Combined with Trackmaster trackers, it maps fuel filling, consumption rates, and siphoning events.',
    heroImage: '/images/products/Fuelsensor.png',
    gallery: ['/images/products/Fuelsensor.png', '/images/products/TS101Basic 4G.png'],
    heroPoints: [
      { id: 1, title: '99.5% Resolution', x: '4%', y: '16%', icon: 'Sliders' },
      { id: 2, title: 'Instant Theft Alert', x: '96%', y: '22%', icon: 'Droplet' },
      { id: 3, title: 'Teflon Probe Tube', x: '2%', y: '74%', icon: 'Shield' },
      { id: 4, title: 'RS485 & Analog Link', x: '96%', y: '68%', icon: 'Zap' }
    ],
    highlights: [
      { title: '99.5% Resolution', description: 'Provides sub-millimeter measurements, filtering out fuel sloshing waves.' },
      { title: 'Theft Alerts', description: 'Pushes instant notifications to fleet operators when sudden fuel drops are logged.' }
    ],
    features: [
      { title: 'Teflon Sensor Tube', description: 'Corrosion-proof probe compatible with diesel, gasoline, and biodiesels.', iconName: 'Sliders', coordinates: { x: 50, y: 30, labelPosition: 'top' } },
      { title: 'IP67 Sealed Casing', description: 'Dust-proof and waterproof head unit built for heavy truck conditions.', iconName: 'Shield', coordinates: { x: 50, y: 70, labelPosition: 'bottom' } }
    ],
    technicalSpecifications: [
      { parameter: 'Hardware Model', value: 'Navtech Capacitive Fuel Sensor' },
      { parameter: 'Sensing System', value: 'Industrial capacitance liquid level measurement' },
      { parameter: 'Precision Limit', value: '±0.5% accuracy (99.5% resolution) with slosh filtering' },
      { parameter: 'Output Interfaces', value: 'RS485, RS232, Analog 0–5V telemetry outputs' },
      { parameter: 'Probe Material', value: 'Corrosion-proof Teflon coated sensor tube' },
      { parameter: 'Supported Fuels', value: 'Diesel, gasoline, and biodiesel blends' },
      { parameter: 'Field Sizing', value: 'Cut-to-length probe for custom tank depth + digital calibration' },
      { parameter: 'Ingress Protection', value: 'IP67 dust-proof & waterproof sealed head unit' }
    ],
    applications: [
      { title: 'Logistics Fleet', description: 'Analyze trip fuel economies and verify fuel station refuels.', iconName: 'Truck' }
    ],
    downloads: [
      { title: 'Fuel Sensor Technical Datasheet', description: 'Capacitive accuracy specs, Teflon probe ratings, and RS485/RS232/0-5V interfaces.', fileUrl: '/datasheets/fuel-sensor-datasheet.pdf', fileSize: '100 KB PDF' },
      { title: 'Fuel Sensor Installation Guide', description: 'Probe cutting precautions, tank mounting, digital calibration, and FMS setup.', fileUrl: '/datasheets/fuel-sensor-manual.pdf', fileSize: '102 KB PDF' }
    ],
    faq: [
      { question: 'Can the probe rod be cut to size?', answer: 'Yes. The sensor probe can be cut to fit the height of the vehicle fuel tank, followed by calibration.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'Fuel Sensor | Fuel Level Monitor Probe | Navtech Solutions',
      description: 'Acquire Navtech Solutions capacitive fuel level sensor probe. High accuracy monitoring, theft detection alerts, and FMS integrations.',
      keywords: ['fuel sensor', 'capacitive fuel sensor', 'fuel level monitor', 'fuel theft sensor']
    }
  },
  {
    id: 'panic-button',
    slug: 'panic-button',
    name: 'Panic Button',
    subtitle: 'SOS Emergency Panic Alarm Button',
    description: 'The Panic Button is a heavy-duty, IP67-rated emergency alarm trigger designed to safeguard passenger and cargo transport. Connecting to Trackmaster hardware, it sends sub-meter coordinates and active alarms to administrative centers in real-time.',
    heroImage: '/images/products/Panicbutton.png',
    gallery: ['/images/products/Panicbutton.png', '/images/products/TS101Basic 4G.png'],
    heroPoints: [
      { id: 1, title: 'Instant SOS Trigger', x: '4%', y: '16%', icon: 'Zap' },
      { id: 2, title: 'IP67 Sealed Casing', x: '96%', y: '22%', icon: 'Shield' },
      { id: 3, title: 'Night LED Backlight', x: '2%', y: '74%', icon: 'Activity' },
      { id: 4, title: 'AIS 140 Compliant', x: '96%', y: '68%', icon: 'ShieldAlert' }
    ],
    highlights: [
      { title: 'Instant SOS Trigger', description: 'Edge-activated input triggers instant alerts bypass buffers.' },
      { title: 'Tactile Enclosure', description: 'Rugged build prevents accidental triggering while maintaining robust tactile feedback.' }
    ],
    features: [
      { title: 'Sealed IP67 Ingress', description: 'Protects contact switches from water splash, dust, or engine fluids.', iconName: 'Shield', coordinates: { x: 50, y: 30, labelPosition: 'top' } },
      { title: 'Direct Digital Link', description: 'Wired configuration ensures 100% signal delivery bypass interference.', iconName: 'Zap', coordinates: { x: 50, y: 70, labelPosition: 'bottom' } }
    ],
    technicalSpecifications: [
      { parameter: 'Hardware Model', value: 'Navtech SOS Panic Button' },
      { parameter: 'Device Type', value: 'AIS 140 Compliant Emergency SOS Trigger Switch' },
      { parameter: 'Wiring Interface', value: '2-Wire Direct Digital Input connection to VLT tracker' },
      { parameter: 'Trigger Response', value: 'Edge-activated instant SOS dispatch bypassing packet buffers' },
      { parameter: 'Switch Illumination', value: 'Low-power internal LED backlight for night-time visibility' },
      { parameter: 'Mechanical Design', value: 'Rugged tactile housing engineered to prevent accidental activation' },
      { parameter: 'Ingress Protection', value: 'IP67 certified dust, water splash & engine fluid resistance' }
    ],
    applications: [
      { title: 'Public Transport', description: 'Provide emergency alarm options for passengers and bus drivers.', iconName: 'Bus' }
    ],
    downloads: [
      { title: 'Panic Button Technical Datasheet', description: 'SOS emergency trigger specs, IP67 ingress protection, and AIS 140 readiness.', fileUrl: '/datasheets/panic-button-datasheet.pdf', fileSize: '96 KB PDF' },
      { title: 'Panic Button Installation Manual', description: '2-wire digital input electrical layouts, cabin placement & testing guide.', fileUrl: '/datasheets/panic-button-manual.pdf', fileSize: '97 KB PDF' }
    ],
    faq: [
      { question: 'Is the button backlit?', answer: 'Yes, it features a low-power internal LED backlight for clear night-time visibility.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'Panic Button | SOS Emergency Tracker Button | Navtech Solutions',
      description: 'Acquire Navtech Solutions certified emergency SOS panic button. Secure, waterproof, and ideal for public transit regulations.',
      keywords: ['panic button', 'emergency button', 'SOS tracker button', 'AIS 140 panic button']
    }
  },
  {
    id: 'navtech-fms',
    slug: 'navtech-fms',
    name: 'Fleet Management System',
    subtitle: 'Enterprise-Grade Fleet Telemetry & IoT Control Dashboard',
    description: 'The Navtech Fleet Management System (FMS) is a centralized analytics console that aggregates real-time tracking, fuel metrics, engine diagnostics, and security alerts. Perfect for transport networks, heavy equipment fleets, and transit services.',
    heroImage: '/images/software/dashboard-showcase.png',
    gallery: ['/images/software/dashboard-showcase.png', '/images/products/TS101Basic 4G.png'],
    heroPoints: [
      { id: 1, title: 'Real Time Tracking', x: '4%', y: '16%', icon: 'Compass' },
      { id: 2, title: 'Fuel Monitoring', x: '96%', y: '22%', icon: 'Droplet' },
      { id: 3, title: 'Geofencing Alerts', x: '2%', y: '74%', icon: 'Map' },
      { id: 4, title: 'Driver Behaviour Logs', x: '96%', y: '68%', icon: 'Activity' }
    ],
    highlights: [
      { title: 'Unified Operations Dashboard', description: 'Monitors fuel consumption, trip history logs, active geofences, and alarms.' },
      { title: 'High Fidelity Real-Time Live Map', description: 'Shows vehicle coordinates, movement vectors, and telemetry statuses.' }
    ],
    features: [
      { title: 'Dynamic Fuel Auditing', description: 'Generates detailed fuel consumption, refueling, and siphon alerts.', iconName: 'Sliders', coordinates: { x: 30, y: 50, labelPosition: 'left' } },
      { title: 'Edge Analytics Warnings', description: 'Identifies engine trouble codes, overspeed alerts, and harsh braking.', iconName: 'Cpu', coordinates: { x: 70, y: 50, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Software Platform', value: 'NavTech Fleet Management System (FMS)' },
      { parameter: 'Application Type', value: 'Enterprise SaaS Cloud Telematics Dashboard' },
      { parameter: 'Hosting Architecture', value: 'Dedicated high-availability telemetry cloud server cluster' },
      { parameter: 'API & Integration', value: 'HTTPS REST API endpoints & real-time WebSocket streams' },
      { parameter: 'Live Map & Routing', value: 'High-fidelity live GPS coordinates, trip playback & geofencing' },
      { parameter: 'Fuel & Sensor Audits', value: 'Refuel logs, siphon theft detection & temperature zone alerts' },
      { parameter: 'Diagnostics & Safety', value: 'ECU fault codes, overspeeding, harsh braking & panic alarms' },
      { parameter: 'Cross-Device Access', value: 'Fully responsive across desktop, tablet & mobile browsers' }
    ],
    applications: [
      { title: 'Enterprise Logistics', description: 'Plan paths, manage fuel budgets, and monitor transit safety.', iconName: 'Truck' }
    ],
    downloads: [
      { title: 'FMS Capability Brochure', description: 'Overview of fleet management modules, fuel auditing, alarms, and REST/WebSocket APIs.', fileUrl: '/datasheets/navtech-fms-datasheet.pdf', fileSize: '283 KB PDF' }
    ],
    faq: [
      { question: 'Is the platform mobile-responsive?', answer: 'Yes, FMS operates on all modern tablet, mobile, and desktop web browsers.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'Fleet Management System | Telemetry Software | Navtech Solutions',
      description: 'Acquire Navtech Solutions enterprise-grade FMS software. Manage vehicle trackers, capacitive fuel rods, and diagnostic alarms.',
      keywords: ['fleet management system', 'fleet software', 'telemetry dashboard', 'FMS software']
    }
  },
  {
    id: 'can-obd',
    slug: 'can-obd',
    name: 'Navtech OBD-Link Gateway',
    subtitle: 'Plug-and-Play CAN OBD-II Fleet Diagnostics Tracker',
    description: 'The Navtech OBD-Link is a plug-and-play vehicle tracker that slots directly into vehicle OBD-II diagnostic ports. Ideal for passenger cars and light commercial fleets, it parses real-time check-engine trouble codes, fuel consumption logs, and odometer mileage.',
    heroImage: '/images/products/AT101.png',
    gallery: ['/images/products/AT101.png', '/images/products/TS101Basic 4G.png'],
    heroPoints: [
      { id: 1, title: 'Plug & Play 16-Pin', x: '4%', y: '16%', icon: 'Cpu' },
      { id: 2, title: 'Check Engine Codes', x: '96%', y: '22%', icon: 'Gauge' },
      { id: 3, title: 'Driver Behavior Scoring', x: '2%', y: '74%', icon: 'Activity' },
      { id: 4, title: 'Disconnection Alert', x: '96%', y: '68%', icon: 'AlertTriangle' }
    ],
    highlights: [
      { title: 'Plug and Play', description: 'Zero splicing of vehicle wires. Slots into standard OBD panels in seconds.' },
      { title: 'Check Engine Logs', description: 'Identifies engine trouble codes and logs parameters like coolant temps and RPM.' }
    ],
    features: [
      { title: 'OBD-II Connection', description: 'Standard 16-pin connector fits all modern passenger and light commercial vehicles.', iconName: 'Cpu', coordinates: { x: 30, y: 50, labelPosition: 'left' } },
      { title: 'Harsh Driving Alerts', description: 'Built-in g-sensors report rapid acceleration, hard braking, and swerves.', iconName: 'Activity', coordinates: { x: 70, y: 50, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Hardware Model', value: 'Navtech OBD-Link Gateway' },
      { parameter: 'Port Connection', value: 'OBD-II standard 16-pin diagnostic connector' },
      { parameter: 'Protocols Supported', value: 'ISO 15765-4 (CAN), ISO 9141-2 ECU interfaces' },
      { parameter: 'Cellular Band', value: '4G LTE telemetry network interface' },
      { parameter: 'Vehicle Data Parsed', value: 'Check-engine DTC codes, coolant temp, RPM, fuel & odometer' },
      { parameter: 'Driving Behavior', value: 'Built-in G-sensor (rapid acceleration, hard braking, swerves)' },
      { parameter: 'Tamper & Backup', value: 'Internal backup battery triggers instant unplug disconnect alerts' },
      { parameter: 'Installation Mode', value: 'Wire-free plug-and-play installation in seconds' }
    ],
    applications: [
      { title: 'Rental Vehicles', description: 'Log rental vehicle locations, engine errors, and track miles.', iconName: 'Car' }
    ],
    downloads: [
      { title: 'OBD-Link Technical Datasheet', description: 'Plug-and-play OBD-II CAN specifications, supported ISO protocols, and G-sensor alerts.', fileUrl: '/datasheets/can-obd-datasheet.pdf', fileSize: '133 KB PDF' },
      { title: 'OBD-Link Setup Manual', description: '16-pin OBD-II port plug-in guide, FMS registration, and unplug tamper testing.', fileUrl: '/datasheets/can-obd-manual.pdf', fileSize: '135 KB PDF' }
    ],
    faq: [
      { question: 'What happens if it is unplugged?', answer: 'The internal backup battery sends an instant disconnection alert to the FMS dashboard.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'Plug and Play OBD-II 4G GPS Tracker | Navtech Solutions',
      description: 'Acquire Navtech Solutions plug-and-play OBD-II 4G tracker. Built-in engine diagnostics, driver safety scoring, and easy setups.',
      keywords: ['OBD GPS tracker', 'OBD-II fleet tracker', 'plug and play GPS']
    }
  },
  {
    id: 'temperature-sensor',
    slug: 'temperature-sensor',
    name: 'Navtech Cold-Temp BLE Probe',
    subtitle: 'Industrial Wireless Cold Chain Temperature Sensor',
    description: 'The Navtech Cold-Temp BLE Probe is a high-accuracy temperature logging tag designed for cold-chain shipping container logistics and food safety transit. It provides wireless Bluetooth BLE transmission of temperature and door status logs.',
    heroImage: '/images/products/AT101.png',
    gallery: ['/images/products/AT101.png', '/images/products/TS101Basic 4G.png'],
    heroPoints: [
      { id: 1, title: '±0.3°C Precision', x: '4%', y: '16%', icon: 'Thermometer' },
      { id: 2, title: 'BLE 5.0 Wireless Range', x: '96%', y: '22%', icon: 'Zap' },
      { id: 3, title: '5-Year Sealed Cell', x: '2%', y: '74%', icon: 'Battery' },
      { id: 4, title: 'IP68 Waterproof', x: '96%', y: '68%', icon: 'Shield' }
    ],
    highlights: [
      { title: '±0.3°C Accuracy', description: 'Precise thermal sensor calibrated to detect variations down to 0.1°C.' },
      { title: '5-Year Battery Life', description: 'Sealed internal lithium battery provides maintenance-free wireless logging for years.' }
    ],
    features: [
      { title: 'Long Range Bluetooth', description: 'BLE 5.0 antenna transmits up to 100 meters to cabin GPS trackers.', iconName: 'Zap', coordinates: { x: 30, y: 50, labelPosition: 'left' } },
      { title: 'Hermetic IP68 Case', description: 'ABS waterproof casing withstands steam washdowns and deep refrigeration cycles.', iconName: 'Shield', coordinates: { x: 70, y: 50, labelPosition: 'right' } }
    ],
    technicalSpecifications: [
      { parameter: 'Hardware Model', value: 'Navtech Cold-Temp BLE Probe' },
      { parameter: 'Sensing Range', value: '-40°C to +80°C wide cold-chain spectrum' },
      { parameter: 'Thermal Accuracy', value: '±0.3°C (-20°C to +40°C), 0.1°C calibrated variation resolution' },
      { parameter: 'Wireless Connectivity', value: 'Bluetooth Low Energy (BLE 5.0)' },
      { parameter: 'Transmission Range', value: 'Up to 100 meters wireless link to cabin GPS gateway' },
      { parameter: 'Battery Longevity', value: 'Up to 5-year sealed lithium cell (maintenance-free)' },
      { parameter: 'Ingress Protection', value: 'Hermetically sealed IP68 waterproof food-safe ABS casing' },
      { parameter: 'Monitored Events', value: 'Real-time temperature logs & cargo door open/close status' }
    ],
    applications: [
      { title: 'Refrigerated Cargo', description: 'Monitor fresh foods, pharmaceutical vaccines, and dairy storage.', iconName: 'Snowflake' }
    ],
    downloads: [
      { title: 'Cold-Temp BLE Spec Brochure', description: 'Cold-chain BLE 5.0 specifications, thermal accuracy bounds, and IP68 washdown ratings.', fileUrl: '/datasheets/temperature-sensor-datasheet.pdf', fileSize: '134 KB PDF' }
    ],
    faq: [
      { question: 'Is the battery replaceable?', answer: 'To maintain the strict IP68 waterproof rating, the battery is hermetically sealed within the food-safe casing and cannot be replaced.' }
    ],
    cta: {
      title: 'Need a Custom Solution?',
      subtitle: 'We are here to help. Get in touch with our engineers for custom payloads, special CAN bus parameters, or private label software setups.',
      primaryBtnText: 'Request Price',
      secondaryBtnText: 'Let\'s Get Started'
    },
    seo: {
      title: 'Wireless BLE Temperature Sensor | Navtech Solutions',
      description: 'Acquire Navtech Solutions wireless temperature sensor tags. IP68 certified, BLE 5.0 tracking, and up to 5-year battery life.',
      keywords: ['cold chain temperature sensor', 'BLE temperature tag', 'reefer truck logger']
    }
  }
];

const SLUG_ALIASES: Record<string, string> = {
  'bharat101-plus': 'bharat101-plus-4g',
  'bharat101-irnss': 'bharat101-with-irnss',
  'at101': 'at101-4g',
  'ts101-ev': 'ts101-basic-ev',
  'ux101': 'ux101-al-plus-plus',
  'navtrack': 'navtech-fms',
  'lavo': 'navtech-fms',
};

export const getProductBySlug = (slug: string): Product | undefined => {
  const normSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
  const canonicalSlug = SLUG_ALIASES[normSlug] || normSlug;
  return products.find((product) => product.slug.toLowerCase() === canonicalSlug);
};

export const getAllProducts = (): Product[] => {
  return products;
};
