import { Industry } from '../types/industry';

// ============================================================================
// NavTech Solutions — Industry Dynamic Data Source
// Houses full specifications for the 15 industries.
// Centralizing imports here enables easy replacement of assets.
// ============================================================================

export const industries: Industry[] = [
  {
    id: 'logistics',
    slug: 'logistics',
    title: 'Logistics',
    subtitle: 'Supply Chain & Freight Telematics',
    // ===== HERO IMAGE =====
    // Replace the main graphic/illustration path here:
    heroImage: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png',
    heroPoints: [
      {
        id: 1,
        title: "Real-Time GPS",
        x: "4%",
        y: "16%",
        icon: "Compass"
      },
      {
        id: 2,
        title: "Fuel Monitoring",
        x: "96%",
        y: "22%",
        icon: "Droplet"
      },
      {
        id: 3,
        title: "Driver Behaviour",
        x: "2%",
        y: "74%",
        icon: "Activity"
      },
      {
        id: 4,
        title: "Temp Diagnostics",
        x: "96%",
        y: "68%",
        icon: "Thermometer"
      }
    ],
    overview: {
      text: 'Streamline your fleet telemetry, routing, and supply chain logistics in real-time. NavTech Solutions provides high-fidelity tracking hardware and intelligence layers that optimize fuel efficiency and ensure cargo integrity.',
      stats: [
        { value: '25%', label: 'Fuel Savings' },
        { value: '99.9%', label: 'SLA Adherence' },
        { value: '30%', label: 'Idle Time Drop' }
      ],
      bulletPoints: [
        'Sub-meter accurate real-time GPS tracking',
        'Capacitive fuel rod sensors with 99% accuracy log checks',
        'Active temperature & humidity cargo log diagnostic tracking',
        'Automated geofence scheduling and instant alerts'
      ]
    },
    features: [
      { title: 'Route Optimization', description: 'Dispatch algorithms that suggest optimal paths, reducing mileage and emissions.' },
      { title: 'Predictive Diagnostics', description: 'Read OBD-II & CAN-bus protocols to predict engine failures before they happen.' },
      { title: 'Asset Security', description: 'Tamper alarms, remote engine immobilizer, and instant anti-theft notifications.' }
    ],
    dashboard: {
      title: 'Logistics Command Dashboard',
      subtitle: 'Real-time logistics analytics at your command.',
      description: 'The NavTech Solutions command center platform integrates tracking, alerts, and fuel monitoring into one beautiful interface.',
      // ===== DASHBOARD IMAGE =====
      // Replace dashboard mockup path here:
      image: '/images/dashboard-showcase.png',
      features: [
        'Live tracking map with cluster view',
        'Detailed fuel level graphic charts',
        'Custom alerts log (speeding, panic)',
        'Excel & PDF compliance report downloads'
      ]
    },
    mobileApp: {
      title: 'Mobile Telemetry Hub',
      subtitle: 'Fleet Operations on the Move.',
      description: 'Fully responsive mobile application matching Android & iOS design standards with active MQTT streaming.',
      features: [
        { title: 'Ultra-Fast Sync', description: 'MQTT protocol streams sub-second positioning updates even on weak networks.', iconName: 'Zap' },
        { title: 'Offline Storage', description: 'Saves coordinate history during network dropouts and syncs upon reconnection.', iconName: 'Database' },
        { title: 'Driver Scoring', description: 'Monitors harsh braking, acceleration, and idling to grade driver behavior.', iconName: 'Award' }
      ]
    },
    addons: [
      { title: 'Fuel Monitoring System', description: 'Stop fuel theft. Continuous fuel level logs with immediate siphoning warnings.', iconName: 'Fuel', image: '/images/industries/tanker.png' },
      { title: 'Temperature Probes', description: 'Accurate refrigeration monitoring for food and cold-chain compliance.', iconName: 'Thermometer', image: '/images/industries/tanker.png' },
      { title: 'Driver Cameras & ADAS', description: 'AI driver safety cameras with fatigue alerts and continuous recording.', iconName: 'Video', image: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png' }
    ],
    faq: [
      { question: 'How is the fuel level monitored in logistics trucks?', answer: 'We mount high-precision capacitive fuel sensors in the vehicle tank. The sensor reports precise volume changes directly to our IoT device, allowing NavTech Solution’s server to immediately detect and flag siphoning events or refueling anomalies.' },
      { question: 'Can the systems integrate with third-party ERPs?', answer: 'Yes, NavTech Solutions offers a developer-friendly REST API and Webhook suite. You can forward tracking positions, trip records, and sensor values to SAP, Oracle, or custom logistics software.' }
    ],
    seo: {
      title: 'Smart Logistics & Fleet Telematics Solutions | NavTech Solutions',
      description: 'Enhance supply chain efficiency with NavTech Solutions logistics tracking. Get sub-meter GPS, predictive fuel telemetry, and cold-chain monitoring.',
      keywords: ['logistics tracking', 'fleet telematics', 'fuel monitoring', 'GPS route optimization', 'NavTech Solutions']
    },
    cta: {
      title: 'Ready to Transform Your Logistics Fleet?',
      subtitle: 'Reach out to our system architects today for a personalized demonstration.'
    }
  },
  {
    id: 'public-transport',
    slug: 'public-transport',
    title: 'Public Transport',
    subtitle: 'Transit Safety & Schedule Compliance',
    heroImage: '/images/industries/msrtc.png',
    heroPoints: [
      {
        id: 1,
        title: "Real-Time ETA",
        x: "4%",
        y: "16%",
        icon: "Cpu"
      },
      {
        id: 2,
        title: "Passenger Counting",
        x: "96%",
        y: "22%",
        icon: "Cpu"
      },
      {
        id: 3,
        title: "Route Compliance",
        x: "2%",
        y: "74%",
        icon: "Navigation"
      },
      {
        id: 4,
        title: "Driver Scoring",
        x: "96%",
        y: "68%",
        icon: "Activity"
      },
      {
        id: 5,
        title: "Schedule Guard",
        x: "-12%",
        y: "45%",
        icon: "Navigation"
      },
      {
        id: 6,
        title: "Panic Buttons",
        x: "92%",
        y: "52%",
        icon: "ShieldAlert"
      }
    ],
    overview: {
      text: 'Improve passenger confidence and transit reliability. Our public transport solutions offer route compliance checks, schedule adherence charts, and active passenger safety modules.',
      stats: [
        { value: '18%', label: 'ETA Accuracy Increase' },
        { value: '15%', label: 'Fuel Cost Drop' },
        { value: '98%', label: 'Schedule Adherence' }
      ],
      bulletPoints: [
        'Live ETA calculation streamed to passenger apps',
        'Automatic route deviance alarms and geofences',
        'Passenger counting systems to log occupancy',
        'Panic button integration and direct control room link'
      ]
    },
    features: [
      { title: 'Automated Scheduling', description: 'Generate trip timetables dynamically and compare real-world ETAs with targets.' },
      { title: 'Occupancy Tracking', description: 'Utilize overhead sensors to check occupancy and optimize route dispatching.' },
      { title: 'Emergency Dispatch', description: 'One-click panic button alerting dispatchers with video feed links.' }
    ],
    dashboard: {
      title: 'Transit Control Room Center',
      subtitle: 'Monitor lines, buses, and schedule logs in real-time.',
      description: 'A customized grid displaying active routes, schedule deviations, occupancy alerts, and driver log status for municipal dispatchers.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Line-by-line schedule compliance charts',
        'Live route progress bar displays',
        'Occupancy heatmap filters',
        'Two-way voice communication logs'
      ]
    },
    mobileApp: {
      title: 'Transit Passenger & Crew Apps',
      subtitle: 'Connected Commutes.',
      description: 'Provide commuters with real-time arrivals and drivers with detailed route instructions.',
      features: [
        { title: 'Live ETA Boards', description: 'Displays seconds-level arrival forecasts for nearest bus terminals.', iconName: 'Clock' },
        { title: 'Driver Route Assistance', description: 'Provides visual cues for next stops and delays on the driver dashboard.', iconName: 'Compass' },
        { title: 'Digital Ticketing', description: 'Integrates cashless ticket scans via RFID or mobile QR codes.', iconName: 'QrCode' }
      ]
    },
    addons: [
      { title: 'Passenger Counter (APC)', description: 'Laser-based passenger entry/exit logging for fare reconciliation.', iconName: 'Users', image: '/images/industries/msrtc.png' },
      { title: 'MDVR Surveillance', description: 'Multi-channel interior and exterior video cameras with remote playbacks.', iconName: 'Video', image: '/images/industries/msrtc.png' },
      { title: 'Route Display Signage', description: 'LED route display sync that updates destination signs automatically.', iconName: 'Tv', image: '/images/industries/msrtc.png' }
    ],
    faq: [
      { question: 'Does the system support passenger info display integrations?', answer: 'Yes, our transit telemetry units can output route details and ETAs to standard LED/LCD display boards inside the vehicle and at bus terminals.' },
      { question: 'How is driver behavior monitored on public transport routes?', answer: 'We track harsh deceleration, acceleration, sharp turning, and speeding. Fleet managers receive automatic scorecards graded against passenger comfort standards.' }
    ],
    seo: {
      title: 'Public Transit Telematics & Fleet Scheduling | NavTech Solutions',
      description: 'Streamline public transport logistics. Track passenger capacity, optimize routes, calculate accurate ETAs, and ensure schedule adherence with NavTech Solutions.',
      keywords: ['public transit tracking', 'passenger safety system', 'ETA calculations', 'bus route compliance']
    },
    cta: {
      title: 'Upgrade Your Municipal Transit Intelligence',
      subtitle: 'Schedule a call with our public infrastructure consulting team.'
    }
  },
  {
    id: 'school-bus',
    slug: 'school-bus',
    title: 'School Bus',
    subtitle: 'Safe Student Transit & RFID Logistics',
    heroImage: '/images/industries/school_bus.png',
    heroPoints: [
      {
        id: 1,
        title: "RFID Card Scans",
        x: "4%",
        y: "16%",
        icon: "CreditCard"
      },
      {
        id: 2,
        title: "Safe Speed Guard",
        x: "96%",
        y: "22%",
        icon: "Gauge"
      },
      {
        id: 3,
        title: "Parent App Link",
        x: "2%",
        y: "74%",
        icon: "Cpu"
      },
      {
        id: 4,
        title: "Panic Alarms",
        x: "96%",
        y: "68%",
        icon: "ShieldAlert"
      },
      {
        id: 5,
        title: "Bus Attendance",
        x: "-12%",
        y: "45%",
        icon: "Activity"
      },
      {
        id: 6,
        title: "Geofence Alerts",
        x: "92%",
        y: "52%",
        icon: "Map"
      }
    ],
    overview: {
      text: 'Provide parents and school authorities with peace of mind. Our school bus telematics tracks students entering and leaving the bus, safety violations, and real-time transit status.',
      stats: [
        { value: '100%', label: 'Student Visibility' },
        { value: '95%', label: 'Parent Satisfaction' },
        { value: '0', label: 'Speed Violations' }
      ],
      bulletPoints: [
        'RFID boarding scans to record student log entries',
        'Automatic notification to parents when bus is 1km away',
        'Strict speed limit alerts and driver safety reporting',
        'Camera monitoring with live-stream access'
      ]
    },
    features: [
      { title: 'Parent Portal Link', description: 'Allows parents to check their child’s boarding logs and track the bus location.' },
      { title: 'Speed Governance', description: 'Monitors and reports speeding incidents inside strict school zones.' },
      { title: 'Automated Attendance', description: 'Logs student attendance on check-in and forwards records to school databases.' }
    ],
    dashboard: {
      title: 'School Transport Command Panel',
      subtitle: 'Safe transit monitoring for school administrators.',
      description: 'A specialized dashboard to monitor all school routes, check vehicle health, manage emergency alerts, and view student lists.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Active routes and arrival forecasts',
        'Student check-in/out registers',
        'Speed violation alarm logs',
        'Two-way communication log systems'
      ]
    },
    mobileApp: {
      title: 'Parent & Driver App Link',
      subtitle: 'Safety at Your Fingertips.',
      description: 'A simplified parent app with arrival notifications and an assistant app for checking student logs.',
      features: [
        { title: 'Parent Notifications', description: 'Sends push notification when the bus is near the pickup point or has reached school.', iconName: 'Bell' },
        { title: 'Boarding Checklist', description: 'Lists all children assigned to the route for the driver assistant to verify.', iconName: 'CheckSquare' },
        { title: 'Emergency SOS', description: 'Enables driver to flag emergency dispatchers with a single tap.', iconName: 'AlertTriangle' }
      ]
    },
    addons: [
      { title: 'RFID Student Cards', description: 'Rugged student ID cards logged by the entry reader automatically.', iconName: 'CreditCard', image: '/images/industries/school_bus.png' },
      { title: 'Live Cabin Camera', description: 'Continuous video of the bus interior to verify student safety and behavior.', iconName: 'Video', image: '/images/industries/school_bus.png' },
      { title: 'Breathalyzer Locks', description: 'Requires driver sobriety check before the engine ignition can engage.', iconName: 'ShieldAlert', image: '/images/industries/school_bus.png' }
    ],
    faq: [
      { question: 'Can parents see the live location of the bus?', answer: 'Yes, parents can track the live position of their child’s bus using the secure NavTech Solutions Parent App. However, they can only view the bus location when the route is active.' },
      { question: 'What happens in case of a route delay?', answer: 'The system automatically recalculates ETAs. If the delay exceeds a threshold, an automated notification is sent to parents and school coordinators.' }
    ],
    seo: {
      title: 'School Bus GPS Tracking & RFID Safety Systems | NavTech Solutions',
      description: 'Protect students with NavTech Solutions school bus tracking. Real-time GPS coordinates, parent arrival alerts, RFID boarding registries, and speed controls.',
      keywords: ['school bus tracking', 'RFID student tracking', 'parent notification app', 'bus speed tracker']
    },
    cta: {
      title: 'Deploy Uncompromised Safety on Your Campus Routes',
      subtitle: 'Request a transport safety audit and system demo.'
    }
  },
  {
    id: 'mining',
    slug: 'mining',
    title: 'Mining',
    subtitle: 'Heavy Machinery & Off-Road Telematics',
    heroImage: '/images/industries/dumper.png',
    heroPoints: [
      {
        id: 1,
        title: "Tilt Analytics",
        x: "4%",
        y: "16%",
        icon: "AlertTriangle"
      },
      {
        id: 2,
        title: "Axle Payload",
        x: "96%",
        y: "22%",
        icon: "Scale"
      },
      {
        id: 3,
        title: "Fuel Guard",
        x: "2%",
        y: "74%",
        icon: "Droplet"
      },
      {
        id: 4,
        title: "Engine Load Log",
        x: "96%",
        y: "68%",
        icon: "Cpu"
      },
      {
        id: 5,
        title: "Geofencing",
        x: "-12%",
        y: "45%",
        icon: "Cpu"
      },
      {
        id: 6,
        title: "Collision Alert",
        x: "92%",
        y: "52%",
        icon: "AlertTriangle"
      }
    ],
    overview: {
      text: 'Boost operational safety and efficiency in open-pit or underground mines. Track payload limits, prevent excavator roll-overs, and protect fuel assets from theft.',
      stats: [
        { value: '30%', label: 'Idle Fuel Reduc.' },
        { value: '100%', label: 'Load Limit Audit' },
        { value: '0', label: 'Chassis Rollovers' }
      ],
      bulletPoints: [
        'Real-time chassis tilt pitch & roll analytics',
        'Axle load sensors to prevent vehicle overloading',
        'Continuous fuel level tracking in remote off-grid locations',
        'Offline caching of telemetry coordinates'
      ]
    },
    features: [
      { title: 'Rollover Prevention', description: 'Monitors angular velocity and inclination, triggering cabin alerts before limits are breached.' },
      { title: 'Axle Load Weighting', description: 'Calculates structural load weight in real-time, preventing mechanical damage.' },
      { title: 'Engine Diagnostic Logs', description: 'Monitors coolant temperature, engine oil pressure, and hydraulic telemetry.' }
    ],
    dashboard: {
      title: 'Mining Telemetry Terminal',
      subtitle: 'High-fidelity telemetry under demanding conditions.',
      description: 'NavTech Solutions’ mining console provides operations engineers with active payloads, load lists, and machine efficiency details.',
      image: '/images/dashboard-showcase.png',
      features: [
        '3D terrain map overlay with active vehicles',
        'Real-time load weight graphs per truck',
        'Detailed engine diagnostic panels',
        'Emergency rollover warning indicators'
      ]
    },
    mobileApp: {
      title: 'Operator Telemetry Console',
      subtitle: 'Rugged Machine Alerts.',
      description: 'App interface optimized for rugged in-cab Android screens to supply operators with warnings and route guides.',
      features: [
        { title: 'Chassis Tilt Gauge', description: 'Visual tilt circles displaying current pitch/roll values against safety boundaries.', iconName: 'Compass' },
        { title: 'Payload Indicator', description: 'Gives the excavator operator active load weight details for the truck bed.', iconName: 'Weight' },
        { title: 'Radar Collision Warning', description: 'Sounds alert when support vehicles enter the machine’s blind spot zones.', iconName: 'Radio' }
      ]
    },
    addons: [
      { title: 'Chassis Tilt Sensor', description: 'High-precision dual-axis inclinometers to monitor loader and dump bed tilt.', iconName: 'Sliders', image: '/images/industries/dumper.png' },
      { title: 'Radar Blind-Spot Detection', description: 'Proximity sensors that alert driver of workers or utility vehicles.', iconName: 'Activity', image: '/images/industries/dumper.png' },
      { title: 'Hydraulic Sensor Probe', description: 'Tracks hydraulic lines to flag pressure loss or pump anomalies.', iconName: 'Cpu', image: '/images/industries/dumper.png' }
    ],
    faq: [
      { question: 'Does the telemetry work in remote mines without cellular networks?', answer: 'Yes. Our mining-grade hardware caches data locally. When vehicles enter areas with local Wi-Fi or satellite gateway coverage, the cached logs sync automatically.' },
      { question: 'How does the payload sensor function?', answer: 'It connects to hydraulic pressure sensors or leaf-spring strain gauges on the chassis to calculate load weight.' }
    ],
    seo: {
      title: 'Mining Heavy Equipment Telematics & Safety Systems | NavTech Solutions',
      description: 'Optimize mine operations with NavTech Solutions. Monitor axle payloads, prevent machine rollovers, track engine loads, and secure remote fuel storage.',
      keywords: ['mining telemetry', 'chassis tilt sensor', 'heavy equipment tracking', 'dumper payload sensor']
    },
    cta: {
      title: 'Maximize Mining Yield & Operator Safety',
      subtitle: 'Consult with our heavy industrial telematics architects.'
    }
  },
  {
    id: 'construction',
    slug: 'construction',
    title: 'Construction',
    subtitle: 'Asset Protection & Engine Hour Metrics',
    heroImage: '/images/industries/Excavator-Transparent-Images.png',
    heroPoints: [
      {
        id: 1,
        title: "Engine Load",
        x: "4%",
        y: "16%",
        icon: "Cpu"
      },
      {
        id: 2,
        title: "Asset Tracking",
        x: "96%",
        y: "22%",
        icon: "Compass"
      },
      {
        id: 3,
        title: "Geofence Alert",
        x: "2%",
        y: "74%",
        icon: "Map"
      },
      {
        id: 4,
        title: "Hydraulic Logs",
        x: "96%",
        y: "68%",
        icon: "Settings"
      },
      {
        id: 5,
        title: "Driver Identity",
        x: "-12%",
        y: "45%",
        icon: "Activity"
      },
      {
        id: 6,
        title: "Idle Analysis",
        x: "92%",
        y: "52%",
        icon: "Cpu"
      }
    ],
    overview: {
      text: 'Protect expensive loaders, excavators, and generators. Track engine run hours, optimize fuel utilization, and receive geofence breach notifications if machinery leaves the site.',
      stats: [
        { value: '35%', label: 'Idle Run Reduction' },
        { value: '98%', label: 'Theft Recovery Rate' },
        { value: '15%', label: 'Asset Lifecycle Increase' }
      ],
      bulletPoints: [
        'Log precise engine run hours for leasing reconciliation',
        'Geofence alerts to prevent unauthorized machinery movement',
        'Telemetry check for hydraulic and fuel pressures',
        'RFID driver authorization keys to prevent unauthorized start'
      ]
    },
    features: [
      { title: 'Engine Hour Log', description: 'Accurately logs working hours, making machine rental bills and maintenance scheduling simple.' },
      { title: 'Theft Detection', description: 'Internal battery-powered GPS keeps tracking active even if the main vehicle battery is disconnected.' },
      { title: 'Maintenance Scheduling', description: 'Triggers alerts for filters, oil changes, and mechanical checks based on runtime logs.' }
    ],
    dashboard: {
      title: 'Construction Equipment Command',
      subtitle: 'Complete visibility across all job sites.',
      description: 'Map all active construction sites, check machinery operation statuses, review fuel logs, and confirm tool storage inventories.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Geofence boundary maps for active zones',
        'Engine hour billing tables',
        'Fuel level charts and siphoning logs',
        'Telemetry dashboard for diagnostic codes'
      ]
    },
    mobileApp: {
      title: 'Site Supervisor Tool',
      subtitle: 'Equipment Logs on Site.',
      description: 'Allows site foremen to check diagnostic codes, view driver logs, and locate assets.',
      features: [
        { title: 'Diagnostics Scanner', description: 'Displays warning codes directly on phone with explanation details.', iconName: 'Wrench' },
        { title: 'Keyless Start Auth', description: 'Enables supervisors to unlock ignition access via a secure Bluetooth app token.', iconName: 'Key' },
        { title: 'Equipment Search', description: 'Map directions to find small generators or attachments on large sites.', iconName: 'MapPin' }
      ]
    },
    addons: [
      { title: 'RFID Operator Key', description: 'Restricts machinery startup until a valid operator badge is scanned.', iconName: 'CreditCard', image: '/images/industries/Excavator-Transparent-Images.png' },
      { title: 'Battery Guard Link', description: 'Alerts dispatcher if the primary battery line is cut or displays low voltage.', iconName: 'Zap', image: '/images/industries/Excavator-Transparent-Images.png' },
      { title: 'Asset Tag Beacon', description: 'Bluetooth tags to track smaller equipment like compressors and concrete mixers.', iconName: 'Radio', image: '/images/industries/Excavator-Transparent-Images.png' }
    ],
    faq: [
      { question: 'Can I track auxiliary attachments like buckets or hammers?', answer: 'Yes, our Bluetooth Asset Tags are weather-sealed and can be mounted on attachments, logging their proximity to the main excavator.' },
      { question: 'What happens if a bulldozer leaves the job site?', answer: 'The system triggers a geofence breach alarm instantly, sending SMS and app alerts, and can automatically trigger remote ignition disable.' }
    ],
    seo: {
      title: 'Construction Asset Telematics & Engine Hour Trackers | NavTech Solutions',
      description: 'Track construction machinery with NavTech Solutions. Engine hour logs, geofencing, fuel theft prevention, and keyless ignition start locks.',
      keywords: ['construction vehicle tracker', 'engine hour log', 'equipment GPS tracking', 'machinery geofencing']
    },
    cta: {
      title: 'Secure and Optimize Your Construction Assets',
      subtitle: 'Talk to our project management integration experts.'
    }
  },
  {
    id: 'emergency-vehicles',
    slug: 'emergency-vehicles',
    title: 'Emergency Vehicles',
    subtitle: 'Priority Routing & Siren Telemetry',
    heroImage: '/images/industries/ambulance.png',
    heroPoints: [
      {
        id: 1,
        title: "Traffic Priority",
        x: "4%",
        y: "16%",
        icon: "Cpu"
      },
      {
        id: 2,
        title: "Siren Telemetry",
        x: "96%",
        y: "22%",
        icon: "ShieldAlert"
      },
      {
        id: 3,
        title: "Live Video Feed",
        x: "2%",
        y: "74%",
        icon: "Video"
      },
      {
        id: 4,
        title: "Route Dispatch",
        x: "96%",
        y: "68%",
        icon: "Navigation"
      },
      {
        id: 5,
        title: "Oxygen Sensor",
        x: "-12%",
        y: "45%",
        icon: "Sliders"
      },
      {
        id: 6,
        title: "Speed Governance",
        x: "92%",
        y: "52%",
        icon: "Gauge"
      }
    ],
    overview: {
      text: 'Every second counts. NavTech Solutions provides emergency fleets with smart route planning, siren activation logging, and telemetry connections for medical cargo or tools.',
      stats: [
        { value: '22%', label: 'Response Time Cut' },
        { value: '100%', label: 'Route Compliance' },
        { value: '99.9%', label: 'Connection Uptime' }
      ],
      bulletPoints: [
        'Live emergency routing bypassing active traffic congestions',
        'Siren and emergency light activation logging',
        'Secure dashboard connections for ambulance equipment (oxygen, temp)',
        'Automatic collision alerts and incident blackbox recording'
      ]
    },
    features: [
      { title: 'Priority Dispatching', description: 'Suggests routes based on live traffic, construction, and lane blockages.' },
      { title: 'Siren Event Logs', description: 'Log when and where siren systems are active for audit and traffic privilege logs.' },
      { title: 'Incident Blackbox', description: 'Stores high-resolution telemetry log of acceleration and braking in case of collisions.' }
    ],
    dashboard: {
      title: 'Emergency Dispatch Panel',
      subtitle: 'Critical telemetry updates, updated live.',
      description: 'Enables dispatch coordinators to direct ambulances, check fuel tanks, and view route paths with zero lag.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Live emergency route map overlay',
        'Siren state indicators',
        'Ambulance equipment health metrics',
        'Estimated arrival timeline clocks'
      ]
    },
    mobileApp: {
      title: 'Responder In-Cabin App',
      subtitle: 'Navigate with Priority.',
      description: 'Enables responders to view dispatch details and report patient status changes.',
      features: [
        { title: 'Traffic Map Routing', description: 'Highlights corridors dynamically optimized for emergency vehicles.', iconName: 'Navigation' },
        { title: 'Hospital Status Updates', description: 'Checks emergency bay availability at destination hospitals.', iconName: 'Home' },
        { title: 'SOS Incident Log', description: 'Alerts other crews and nearby backup in case of accidents.', iconName: 'ShieldAlert' }
      ]
    },
    addons: [
      { title: 'MDVR Live Streaming', description: 'Allows hospital staff to view ambulance interior cameras in real-time.', iconName: 'Video', image: '/images/industries/ambulance.png' },
      { title: 'Oxygen Level Link', description: 'Sensor integration to check onboard oxygen supply levels.', iconName: 'Cpu', image: '/images/industries/ambulance.png' },
      { title: 'Crash Sensor', description: 'Sensing array that registers G-force spikes and reports incident locations.', iconName: 'Activity', image: '/images/industries/ambulance.png' }
    ],
    faq: [
      { question: 'Why log siren activations?', answer: 'Municipalities use siren telemetry logs to verify emergency claims and audit vehicle privileges during traffic speed limit exemptions.' },
      { question: 'How secure is the live video transmission?', answer: 'We encrypt all camera feeds end-to-end using AES-256 standards, ensuring patient privacy compliance.' }
    ],
    seo: {
      title: 'Emergency Vehicle Telematics & GPS Dispatch | NavTech Solutions',
      description: 'Reduce response times with NavTech Solutions emergency vehicle systems. Siren sensors, priority route navigation, and incident logs.',
      keywords: ['ambulance tracking', 'emergency dispatch GPS', 'siren telemetry', 'incident blackbox recorder']
    },
    cta: {
      title: 'Optimize Response Times and Save Lives',
      subtitle: 'Talk with our safety and transit architecture engineers.'
    }
  },
  {
    id: 'oil-gas',
    slug: 'oil-gas',
    title: 'Oil & Gas',
    subtitle: 'Tanker Security & Valve Closed Logs',
    heroImage: '/images/industries/tanker.png',
    heroPoints: [
      {
        id: 1,
        title: "Valve Safety",
        x: "4%",
        y: "16%",
        icon: "Settings"
      },
      {
        id: 2,
        title: "Hazmat Routing",
        x: "96%",
        y: "22%",
        icon: "Cpu"
      },
      {
        id: 3,
        title: "Fuel Theft Alert",
        x: "2%",
        y: "74%",
        icon: "Droplet"
      },
      {
        id: 4,
        title: "Static Ground Log",
        x: "96%",
        y: "68%",
        icon: "Cpu"
      },
      {
        id: 5,
        title: "Explosion Proof",
        x: "-12%",
        y: "45%",
        icon: "Cpu"
      },
      {
        id: 6,
        title: "Temp Monitors",
        x: "92%",
        y: "52%",
        icon: "Thermometer"
      }
    ],
    overview: {
      text: 'Ensure maximum security and safety when transporting hazardous materials. Monitor tanker dome lids, log valve openings, and track cargo temperature during transit.',
      stats: [
        { value: '100%', label: 'Hazmat Audit Log' },
        { value: '99.9%', label: 'Siphoning Detection' },
        { value: '0', label: 'Valve Safety Breaches' }
      ],
      bulletPoints: [
        'Dome cover and discharge valve open/close telemetry',
        'Intrinsically safe, explosion-proof tracking hardware',
        'Hazmat route restriction maps and geofences',
        'Accurate liquid temperature and pressure sensors'
      ]
    },
    features: [
      { title: 'Dome Lid Monitoring', description: 'Detects unauthorized dome openings instantly to prevent liquid contamination or theft.' },
      { title: 'Explosion-Proof Hardware', description: 'ATEX Zone 1/0 certified hardware built specifically for hazardous fuel environments.' },
      { title: 'Hazmat Route Fencing', description: 'Configurable routing profiles that keep tankers away from residential or water-supply zones.' }
    ],
    dashboard: {
      title: 'Petrochemical Terminal Control',
      subtitle: 'Ensure cargo integrity across states.',
      description: 'Monitor fleet-wide valve status logs, check hazmat geofence violations, and track fuel delivery logs.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Valve open/close alert log list',
        'Live temperature charts for tanker bays',
        'Hazmat route restriction checker',
        'Bill of Lading reconciliation boards'
      ]
    },
    mobileApp: {
      title: 'Tanker Operator Console',
      subtitle: 'Intrinsically Safe Alerts.',
      description: 'A mobile suite designed to provide safe instructions and log loading logs.',
      features: [
        { title: 'Valve Open Warning', description: 'Sounds voice alerts if the cargo discharge valve is opened outside terminal zones.', iconName: 'Volume2' },
        { title: 'Static Ground Check', description: 'Confirms proper vehicle grounding before loading gates can clear.', iconName: 'Shield' },
        { title: 'Terminal Gate Keys', description: 'Integrates secure NFC clearance tokens for loading bay entry.', iconName: 'Key' }
      ]
    },
    addons: [
      { title: 'Valve Position Sensor', description: 'Magnetic switch sensors that log exact timestamps of valve changes.', iconName: 'ToggleRight', image: '/images/industries/tanker.png' },
      { title: 'Dome Lid Sensor', description: 'Pneumatic sensors checking dome lock integrity in real-time.', iconName: 'Lock', image: '/images/industries/tanker.png' },
      { title: 'Ex-Proof GPS Hardware', description: 'ATEX certified telemetry hardware built for combustible environments.', iconName: 'Cpu', image: '/images/industries/tanker.png' }
    ],
    faq: [
      { question: 'What certifications do your tanker devices hold?', answer: 'Our oil and gas telematics hardware is ATEX Zone 1 certified, satisfying strict regulatory standards for fuel environments.' },
      { question: 'Can the system detect fuel dilution?', answer: 'By integrating fuel density sensors with our GPS module, we can detect cargo quality changes during transportation.' }
    ],
    seo: {
      title: 'Oil & Gas Tanker Telematics & Hazmat Safety | NavTech Solutions',
      description: 'Secure fuel cargo with NavTech Solutions. Track tanker dome lid locks, log valve openings, use ATEX hardware, and enforce hazmat routing.',
      keywords: ['oil gas tanker tracking', 'valve sensor log', 'ATEX GPS tracker', 'hazmat route geofence']
    },
    cta: {
      title: 'Protect Your Fuel Cargo and Fleet Operations',
      subtitle: 'Schedule a session with our petrochemical engineering team.'
    }
  },
  {
    id: 'cold-chain',
    slug: 'cold-chain',
    title: 'Cold Chain',
    subtitle: 'Refrigerated Cargo & Temp Diagnostics',
    heroImage: '/images/industries/tanker.png', // Using tanker as a placeholder or standard truck
    heroPoints: [
      {
        id: 1,
        title: "Temp Log Sync",
        x: "4%",
        y: "16%",
        icon: "Thermometer"
      },
      {
        id: 2,
        title: "Humidity Guard",
        x: "96%",
        y: "22%",
        icon: "Thermometer"
      },
      {
        id: 3,
        title: "Power Line Alert",
        x: "2%",
        y: "74%",
        icon: "Battery"
      },
      {
        id: 4,
        title: "Door Open Log",
        x: "96%",
        y: "68%",
        icon: "Cpu"
      },
      {
        id: 5,
        title: "Compliance Charts",
        x: "-12%",
        y: "45%",
        icon: "Navigation"
      },
      {
        id: 6,
        title: "Defrost Tracker",
        x: "92%",
        y: "52%",
        icon: "Thermometer"
      }
    ],
    overview: {
      text: 'Maintain strict cargo temperatures for pharmaceuticals, dairy, and frozen foods. Receive immediate notifications if temperatures stray from target ranges.',
      stats: [
        { value: '0%', label: 'Cargo Spoilage Rate' },
        { value: '100%', label: 'FDA Audit compliance' },
        { value: '4.2s', label: 'Alert Response Time' }
      ],
      bulletPoints: [
        'Multi-zone temperature and humidity telemetry logs',
        'Door contact sensors to log warm air intrusion',
        'Reefer cooling unit power line logs',
        'FDA-compliant digital temperature charts'
      ]
    },
    features: [
      { title: 'Multi-Zone Sensors', description: 'Track up to four separate chambers in a single refrigerated trailer.' },
      { title: 'Door Intrusion Log', description: 'Records exact duration of cargo door openings to trace temperature spikes.' },
      { title: 'Independent Battery Backup', description: 'Ensures temperature sensors remain active even if the trailer is unhooked.' }
    ],
    dashboard: {
      title: 'Cold Chain Monitor Control',
      subtitle: 'Verify temperature compliance in real-time.',
      description: 'Visualize live temperature graphs, track door open durations, and print validation documents.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Color-coded temperature heatmaps',
        'Chamber-by-chamber sensor charts',
        'Door open alarm logs',
        'Automated regulatory report PDF tool'
      ]
    },
    mobileApp: {
      title: 'Reefer Driver Safety Tool',
      subtitle: 'Chamber Alarm System.',
      description: 'Sends drivers acoustic alerts if chambers warm up or fuel reserves run low.',
      features: [
        { title: 'Temperature Dial Gauge', description: 'Displays live chamber temperatures with warning colors.', iconName: 'Thermometer' },
        { title: 'Reefer Status Diagnostics', description: 'Monitors fuel levels and battery charge of the cooling unit engine.', iconName: 'Sliders' },
        { title: 'Delivery Sign-off', description: 'Stores temperature logs inside digital delivery receipts.', iconName: 'FileText' }
      ]
    },
    addons: [
      { title: 'Ble Sensor Probes', description: 'Wireless Bluetooth probes that simplify sensor mounting inside cooling bays.', iconName: 'Radio', image: '/images/industries/tanker.png' },
      { title: 'Door Switch Sensor', description: 'Sealed door contacts logging opening and closing actions.', iconName: 'Lock', image: '/images/industries/tanker.png' },
      { title: 'Reefer Controller Interface', description: 'Plugs directly into Thermo King or Carrier units to read diagnostic data.', iconName: 'Cpu', image: '/images/industries/tanker.png' }
    ],
    faq: [
      { question: 'Do you offer wireless temperature probes?', answer: 'Yes, our Bluetooth LE temperature sensors are IP69K waterproof and can operate inside freezers for up to 3 years without battery swaps.' },
      { question: 'Are the reports acceptable for health audits?', answer: 'Absolutely. Our reports log continuous readings and satisfy FDA Title 21 CFR Part 11 requirements.' }
    ],
    seo: {
      title: 'Cold Chain Temperature Tracking & Telematics | NavTech Solutions',
      description: 'Preserve temperature-sensitive cargo. NavTech Solutions offers wireless temperature logs, door sensor tracking, and compliance reporting.',
      keywords: ['cold chain tracking', 'refrigerated truck GPS', 'temperature logger', 'FDA compliance telemetry']
    },
    cta: {
      title: 'Secure Your Cold Chain Logistics Integrity',
      subtitle: 'Get in touch for a custom refrigeration telemetry layout.'
    }
  },
  {
    id: 'healthcare',
    slug: 'healthcare',
    title: 'Healthcare',
    subtitle: 'Ambulance Routing & Asset Logistics',
    heroImage: '/images/industries/ambulance.png',
    heroPoints: [
      {
        id: 1,
        title: "Priority Dispatch",
        x: "4%",
        y: "16%",
        icon: "Navigation"
      },
      {
        id: 2,
        title: "Asset Tracking",
        x: "96%",
        y: "22%",
        icon: "Compass"
      },
      {
        id: 3,
        title: "Oxygen Monitors",
        x: "2%",
        y: "74%",
        icon: "Sliders"
      },
      {
        id: 4,
        title: "Heart Rate Links",
        x: "96%",
        y: "68%",
        icon: "Cpu"
      },
      {
        id: 5,
        title: "Route Compliance",
        x: "-12%",
        y: "45%",
        icon: "Navigation"
      },
      {
        id: 6,
        title: "Cold Med Logs",
        x: "92%",
        y: "52%",
        icon: "Cpu"
      }
    ],
    overview: {
      text: 'Accelerate patient transport times and manage medical equipment. Track defib systems and medical devices while optimizing emergency vehicle routing.',
      stats: [
        { value: '25%', label: 'Response Speedup' },
        { value: '100%', label: 'Asset Visibility' },
        { value: '12s', label: 'Dispatch Latency' }
      ],
      bulletPoints: [
        'Priority routing matching emergency dispatch guidelines',
        'Telemetry integration for mobile ventilators and oxygen tanks',
        'Bluetooth tags for tracking expensive medicine cases',
        'Safe driving logs for stable patient transportation'
      ]
    },
    features: [
      { title: 'Medical Asset Tracking', description: 'Monitor oxygen tanks, ventilators, and defibrillators to ensure they are inside the vehicle.' },
      { title: 'Patient Transit Quality', description: 'Checks deceleration patterns to prevent rough rides that could affect medical procedures.' },
      { title: 'Telemetry Data Sharing', description: 'Streams vital ambulance data to hospital emergency rooms in advance.' }
    ],
    dashboard: {
      title: 'Hospital Command Desk',
      subtitle: 'Monitor incoming patients and ambulance states.',
      description: 'A dashboard displaying ambulance locations, ETA tickers, and equipment inventory checks.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Live hospital arrival ETA charts',
        'Onboard inventory checklist',
        'Driver safety score list',
        'Patient vital data telemetry panels'
      ]
    },
    mobileApp: {
      title: 'Medical Crew Interface',
      subtitle: 'Connected Care App.',
      description: 'App for ambulance crews to review dispatch notes and check equipment checklists.',
      features: [
        { title: 'Dispatch Briefing', description: 'Displays patient info, address, and dispatch severity codes.', iconName: 'Clipboard' },
        { title: 'Equipment Checker', description: 'Scans Bluetooth tags to warn if essential gear is missing.', iconName: 'CheckCircle' },
        { title: 'Route Guidance', description: 'Displays real-time navigation directions with lane guidance.', iconName: 'Map' }
      ]
    },
    addons: [
      { title: 'Asset Tracking Beacons', description: 'Tracks medicine bags and portable monitors within a 30m radius.', iconName: 'Radio', image: '/images/industries/ambulance.png' },
      { title: 'Oxygen Level Transmitters', description: 'Monitors remaining oxygen pressure in ambulance supply cylinders.', iconName: 'Activity', image: '/images/industries/ambulance.png' },
      { title: 'Safe Transit Monitor', description: 'Advanced accelerometer to track cornering and cabin stability.', iconName: 'Sliders', image: '/images/industries/ambulance.png' }
    ],
    faq: [
      { question: 'Can the system track individual medical bags?', answer: 'Yes, by placing our miniature Bluetooth tags on equipment cases, the in-vehicle gateway registers if bags are left behind at an emergency scene.' },
      { question: 'Is the data encrypted?', answer: 'Yes, all patient transit data and equipment locations are encrypted to satisfy strict healthcare security guidelines.' }
    ],
    seo: {
      title: 'Healthcare Fleet Telematics & Ambulance Tracking | NavTech Solutions',
      description: 'Optimize ambulance transit and medical asset tracking. Real-time emergency GPS routing, device checks, and secure patient data logs.',
      keywords: ['ambulance tracking', 'medical asset GPS', 'emergency healthcare logistics', 'oxygen level telemetry']
    },
    cta: {
      title: 'Optimize Hospital Fleet Operations',
      subtitle: 'Consult with our healthcare telematics integration engineers.'
    }
  },
  {
    id: 'agriculture',
    slug: 'agriculture',
    title: 'Agriculture',
    subtitle: 'Precision Farming & Tractor Telematics',
    heroImage: '/images/industries/harvestor.png',
    heroPoints: [
      {
        id: 1,
        title: "GNSS Autopilot",
        x: "4%",
        y: "16%",
        icon: "Compass"
      },
      {
        id: 2,
        title: "Yield Mapping",
        x: "96%",
        y: "22%",
        icon: "Cpu"
      },
      {
        id: 3,
        title: "Fuel Consumption",
        x: "2%",
        y: "74%",
        icon: "Droplet"
      },
      {
        id: 4,
        title: "Engine Load Log",
        x: "96%",
        y: "68%",
        icon: "Cpu"
      },
      {
        id: 5,
        title: "Work Area Logs",
        x: "-12%",
        y: "45%",
        icon: "Cpu"
      },
      {
        id: 6,
        title: "Moisture Sensors",
        x: "92%",
        y: "52%",
        icon: "Sliders"
      }
    ],
    overview: {
      text: 'Maximize harvesting efficiency and reduce fertilizer overlaps. Our agriculture solutions connect tractors, combine harvesters, and fuel depots.',
      stats: [
        { value: '12%', label: 'Fuel Usage Cut' },
        { value: '15%', label: 'Harvesting Increase' },
        { value: '95%', label: 'Tractor Utilization' }
      ],
      bulletPoints: [
        'GNSS autosteer compatibility with centimeter accuracy',
        'Engine load tracking to optimize gear selection',
        'Field work area mapping and overlap logging',
        'Tractor fuel consumption and tank fill logs'
      ]
    },
    features: [
      { title: 'Work Area Mapping', description: 'Logs where tractors have cultivated, highlighting gaps and preventing seed overlap.' },
      { title: 'Centimeter GNSS', description: 'Integrates RTK corrections to guide autosteer units within 2cm tolerances.' },
      { title: 'Implements Registry', description: 'Identifies attached tools (seeder, plow) automatically using Bluetooth RFID tags.' }
    ],
    dashboard: {
      title: 'Farm Management Board',
      subtitle: 'Monitor machinery, fields, and fuel storage.',
      description: 'Allows farm managers to review acreage completion, trace vehicle fuel usage, and track mechanical codes.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Acreage completion map overlays',
        'Tractor utilization diagnostic charts',
        'Fuel level trends per machine',
        'Engine diagnostic code alerts'
      ]
    },
    mobileApp: {
      title: 'Tractor Cab Assistant',
      subtitle: 'In-Cab Guide.',
      description: 'Simplifies guidance instructions and logs field operations on operator tablets.',
      features: [
        { title: 'Field Guide Lines', description: 'Displays guidelines to minimize spraying and cultivation overlaps.', iconName: 'Navigation' },
        { title: 'Fuel Fill Logs', description: 'Allows operators to record refueling amounts and compare them with telemetry logs.', iconName: 'Edit3' },
        { title: 'Service Notifications', description: 'Triggers alerts for hydraulic oil changes and air filter inspections.', iconName: 'AlertTriangle' }
      ]
    },
    addons: [
      { title: 'Centimeter RTK GNSS', description: 'Precision antenna additions to enable centimeter-level guidance.', iconName: 'Globe', image: '/images/industries/harvestor.png' },
      { title: 'Implement Beacon tags', description: 'Identifies which implement is hooked to the tractor’s three-point hitch.', iconName: 'Radio', image: '/images/industries/harvestor.png' },
      { title: 'Fuel Storage Telemetry', description: 'Monitors fuel tanks in yards to prevent theft and track refills.', iconName: 'Fuel', image: '/images/industries/harvestor.png' }
    ],
    faq: [
      { question: 'What is RTK GPS precision?', answer: 'RTK (Real-Time Kinematic) corrects standard GPS signals using static base stations, reducing location margins of error down to 2 centimeters for seeding.' },
      { question: 'Can it track fuel usage per acre?', answer: 'Yes. By overlaying fuel consumption telemetry onto active field geofences, managers can identify which tractors are operating efficiently.' }
    ],
    seo: {
      title: 'Precision Agriculture Telematics & Tractor GPS | NavTech Solutions',
      description: 'Optimize farm machinery with NavTech Solutions precision agriculture tracking. Get centimeter RTK GPS, fuel diagnostics, and field work logs.',
      keywords: ['precision agriculture tracking', 'tractor GPS autosteer', 'farm fuel management', 'harvesting telematics']
    },
    cta: {
      title: 'Deploy Precision Telematics to Your Fields',
      subtitle: 'Request a customized quote for agricultural fleet tracking.'
    }
  },
  {
    id: 'waste-management',
    slug: 'waste-management',
    title: 'Waste Management',
    subtitle: 'Municipal Collection Routing',
    heroImage: '/images/industries/garbage.png',
    heroPoints: [
      {
        id: 1,
        title: "Route Compliance",
        x: "4%",
        y: "16%",
        icon: "Navigation"
      },
      {
        id: 2,
        title: "Bin Lift Scans",
        x: "96%",
        y: "22%",
        icon: "CreditCard"
      },
      {
        id: 3,
        title: "Payload Scales",
        x: "2%",
        y: "74%",
        icon: "Scale"
      },
      {
        id: 4,
        title: "Hydraulic Logs",
        x: "96%",
        y: "68%",
        icon: "Settings"
      },
      {
        id: 5,
        title: "Idling Analysis",
        x: "-12%",
        y: "45%",
        icon: "Cpu"
      },
      {
        id: 6,
        title: "Stop Validation",
        x: "92%",
        y: "52%",
        icon: "Navigation"
      }
    ],
    overview: {
      text: 'Optimize residential collection routes, monitor hydraulic lifts, and audit bin-empty compliance. Lower operating costs and reduce citizen complaints.',
      stats: [
        { value: '22%', label: 'Route Efficiency Gain' },
        { value: '100%', label: 'Bin Collection Logs' },
        { value: '28%', label: 'Idle Fuel Reduc.' }
      ],
      bulletPoints: [
        'Detailed route completion tracking against target zones',
        'Bin RFID tag scans that log exact pick-up times',
        'Hydraulic pressure sensors to log compactor activations',
        'Axle load sensors to prevent dump weight limit breaches'
      ]
    },
    features: [
      { title: 'Bin Collection Logs', description: 'Reads RFID tags on trash bins, logging pick-up times for municipal records.' },
      { title: 'Hydraulic Compaction Logs', description: 'Monitors vehicle hydraulic systems to track load compaction cycles.' },
      { title: 'Missed Stop Alerting', description: 'Notifies drivers in real-time if a street or property check-in was bypassed.' }
    ],
    dashboard: {
      title: 'Sanitation Dispatch Center',
      subtitle: 'Track bin collections and sanitation routes.',
      description: 'A municipal dashboard displaying completed collection lists, missed stops, route maps, and vehicle weight metrics.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Neighborhood route completion percentages',
        'Pulsing missed-stop warning icons',
        'Total weight collected charts',
        'Compaction and engine hour metrics'
      ]
    },
    mobileApp: {
      title: 'Sanitation Driver Assistant',
      subtitle: 'Route Compliance App.',
      description: 'Shows drivers scheduled stops and lets them log obstacles (blocked bins, cars in way) with photos.',
      features: [
        { title: 'Stop List Navigation', description: 'Lists bins on route, ticking them off as RFID scans register boarding.', iconName: 'List' },
        { title: 'Obstacle Camera Link', description: 'Snaps photo records of blocked bins to verify missed pick-ups to citizens.', iconName: 'Camera' },
        { title: 'Base Communication', description: 'Two-way voice communications to request route adjustments or reports.', iconName: 'MessageSquare' }
      ]
    },
    addons: [
      { title: 'Bin RFID Scanner', description: 'Reads bin-mounted RFID tags during hydraulic lift operations.', iconName: 'CreditCard', image: '/images/industries/garbage.png' },
      { title: 'Chassis Axle Scales', description: 'Onboard weighing to track dump payload limits.', iconName: 'Weight', image: '/images/industries/garbage.png' },
      { title: 'Compactor sensor Switch', description: 'Monitors compactor arm movement to verify collection activity.', iconName: 'Cpu', image: '/images/industries/garbage.png' }
    ],
    faq: [
      { question: 'How are missed bin collections avoided?', answer: 'The dashboard compares the planned route with RFID scans. If a street is completed but a customer’s bin RFID was not logged, the system warns the driver assistant.' },
      { question: 'Are the sensors rugged enough for garbage trucks?', answer: 'Our sensors are IP69K sealed, vibration-tested, and built to survive moisture, high pressure washes, and heavy grease.' }
    ],
    seo: {
      title: 'Waste Management Fleet Telematics & Route Logs | NavTech Solutions',
      description: 'Improve sanitation route compliance. Get waste fleet GPS tracking, bin RFID logging, compactor checks, and payload weighing systems.',
      keywords: ['waste management GPS tracking', 'garbage truck route compliance', 'bin RFID scans', 'compactor sensor']
    },
    cta: {
      title: 'Optimize Sanitation Routes & Service Quality',
      subtitle: 'Schedule a demonstration with our municipal transit engineers.'
    }
  },
  {
    id: 'taxi-fleet',
    slug: 'taxi-fleet',
    title: 'Taxi Fleet',
    subtitle: 'Ride-Hailing & Asset Utilization',
    heroImage: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png',
    heroPoints: [
      {
        id: 1,
        title: "Idle Telemetry",
        x: "4%",
        y: "16%",
        icon: "Cpu"
      },
      {
        id: 2,
        title: "Fare Audits",
        x: "96%",
        y: "22%",
        icon: "Cpu"
      },
      {
        id: 3,
        title: "Driver Safety",
        x: "2%",
        y: "74%",
        icon: "Shield"
      },
      {
        id: 4,
        title: "Route Analytics",
        x: "96%",
        y: "68%",
        icon: "Navigation"
      },
      {
        id: 5,
        title: "Speed governance",
        x: "-12%",
        y: "45%",
        icon: "Gauge"
      },
      {
        id: 6,
        title: "Crash Alert",
        x: "92%",
        y: "52%",
        icon: "AlertTriangle"
      }
    ],
    overview: {
      text: 'Lower vehicle idle times, audit driver hours, and trace fare logs. Protect taxi vehicle life-cycles and improve passenger safety with active monitoring.',
      stats: [
        { value: '18%', label: 'Active Fare Rise' },
        { value: '98%', label: 'Ride safety scores' },
        { value: '14%', label: 'Fuel Expense Cut' }
      ],
      bulletPoints: [
        'Precision trip coordinates and route replay logs',
        'Idling warnings to prevent unnecessary fuel waste',
        'Harsh driving metrics (braking, swerving) to grade drivers',
        'Automatic collision alerts with instant route logs'
      ]
    },
    features: [
      { title: 'Fare Compliance Logs', description: 'Compares fare meter logs with actual coordinates to prevent off-meter rides.' },
      { title: 'Driver Behavior logs', description: 'Tracks driver acceleration and braking patterns to ensure passenger comfort.' },
      { title: 'Keyless Dispatch keys', description: 'Immobilizes cars when driver shifts are finished or credentials expire.' }
    ],
    dashboard: {
      title: 'Taxi Dispatch Control',
      subtitle: 'Manage taxi utilization and safety ratings.',
      description: 'Allows taxi business managers to view active rides, check driver safety scores, and review trip reports.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Active vs. idle vehicle counts',
        'Fare meter revenue summaries',
        'Driver safety leaderboard tables',
        'Geofence boundary alerts'
      ]
    },
    mobileApp: {
      title: 'Taxi Operator Interface',
      subtitle: 'Driver Shift Helper.',
      description: 'Provides taxi drivers with shift summaries, safety scores, and navigation guides.',
      features: [
        { title: 'Shift Summary Card', description: 'Logs total work hours, speed logs, and mileage reports.', iconName: 'FileText' },
        { title: 'Safety Score Gauge', description: 'Gives drivers immediate feedback on harsh acceleration or braking.', iconName: 'Activity' },
        { title: 'Panic Alert Button', description: 'Direct emergency link to dispatchers in case of passengers disputes.', iconName: 'ShieldAlert' }
      ]
    },
    addons: [
      { title: 'Ignition Interlocks', description: 'Ensures only registered shift drivers can start the vehicle engine.', iconName: 'Key', image: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png' },
      { title: 'In-Cab Panic Buttons', description: 'Discreet panic buttons under the steering wheel for driver safety.', iconName: 'AlertTriangle', image: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png' },
      { title: 'Fare Meter Link', description: 'Plugs into digital taximeters to verify trip revenue matches GPS mileage.', iconName: 'Database', image: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png' }
    ],
    faq: [
      { question: 'How does taximeter telemetry integration benefit owners?', answer: 'It ensures all passenger trips are recorded, logging odometer measurements against meter states to eliminate unrecorded fare leakage.' },
      { question: 'Can the system locate cars if batteries are disconnected?', answer: 'Yes, our hardware includes backup batteries that continue broadcasting coordinates for up to 48 hours.' }
    ],
    seo: {
      title: 'Taxi Fleet GPS Tracking & Driver Scorecards | NavTech Solutions',
      description: 'Audit taxi fleet operations. NavTech Solutions offers fare meter integrations, driver safety tracking, idle analysis, and collision alerts.',
      keywords: ['taxi fleet tracking', 'taximeter GPS link', 'driver safety score', 'taxi collision alert']
    },
    cta: {
      title: 'Drive Passenger Safety & Fare Revenue Up',
      subtitle: 'Consult with our transport operations engineers today.'
    }
  },
  {
    id: 'corporate-fleet',
    slug: 'corporate-fleet',
    title: 'Corporate Fleet',
    subtitle: 'Employee Commutes & Fuel Audit',
    heroImage: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png',
    heroPoints: [
      {
        id: 1,
        title: "Employee RFID",
        x: "4%",
        y: "16%",
        icon: "CreditCard"
      },
      {
        id: 2,
        title: "Route Compliance",
        x: "96%",
        y: "22%",
        icon: "Navigation"
      },
      {
        id: 3,
        title: "Fuel Logs",
        x: "2%",
        y: "74%",
        icon: "Droplet"
      },
      {
        id: 4,
        title: "Usage Records",
        x: "96%",
        y: "68%",
        icon: "Cpu"
      },
      {
        id: 5,
        title: "Idle Control",
        x: "-12%",
        y: "45%",
        icon: "Settings"
      },
      {
        id: 6,
        title: "Driver Logs",
        x: "92%",
        y: "52%",
        icon: "Cpu"
      }
    ],
    overview: {
      text: 'Audit company car usage and secure employee transit routes. Improve vehicle fuel efficiencies, schedule maintenance, and enforce personal-use restrictions.',
      stats: [
        { value: '28%', label: 'Personal Use Drop' },
        { value: '98%', label: 'Commute ETA accuracy' },
        { value: '20%', label: 'Vehicle Lifetime Gain' }
      ],
      bulletPoints: [
        'Detailed mileage logs showing business vs. personal trips',
        'Employee RFID scans to track commute passenger lists',
        'Alerts for weekend or after-hours vehicle usage',
        'Automatic vehicle service notifications based on odometer logs'
      ]
    },
    features: [
      { title: 'Usage Compliance Checks', description: 'Flags corporate vehicles if they operate outside business hours or travel to unauthorized locations.' },
      { title: 'Employee RFID Boarding', description: 'Identifies employee passengers in shuttle buses to optimize scheduling.' },
      { title: 'Odometer Logs', description: 'Provides digital vehicle logs for corporate tax records.' }
    ],
    dashboard: {
      title: 'Corporate Fleet Dashboard',
      subtitle: 'Manage administrative vehicle allocations.',
      description: 'A platform to track administrative cars, trace mileage records, review maintenance needs, and manage shuttle routes.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Vehicle booking schedules',
        'Business mileage tax reports',
        'Active shuttle route updates',
        'Scheduled service check lists'
      ]
    },
    mobileApp: {
      title: 'Corporate Commuter App',
      subtitle: 'Track Your Ride.',
      description: 'Allows employees to locate corporate shuttles and track arrival times.',
      features: [
        { title: 'Live Shuttle ETA', description: 'Displays shuttle location and arrival times at the employee’s nearest pick-up point.', iconName: 'Clock' },
        { title: 'Digital Commuter Pass', description: 'Stores corporate RFID codes inside mobile screens for seeder scans.', iconName: 'User' },
        { title: 'Booking Panel', description: 'Enables employees to request taxi seats or pool vehicle bookings.', iconName: 'Calendar' }
      ]
    },
    addons: [
      { title: 'Passenger RFID Scanner', description: 'Logs corporate commuter shuttle card scans.', iconName: 'CreditCard', image: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png' },
      { title: 'OBD-II Smart Link', description: 'Compact plug-and-play tracking device reading corporate vehicle diagnostic codes.', iconName: 'Cpu', image: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png' },
      { title: 'Privacy Mode Button', description: 'Allows drivers to turn off location telemetry logs during personal hours.', iconName: 'EyeOff', image: '/images/industries/TRANSPARENT_LOGISTICS_TRUCK.png' }
    ],
    faq: [
      { question: 'How is driver privacy protected during personal usage?', answer: 'We offer an optional in-vehicle privacy mode switch. When engaged, location logs are paused, while aggregate mileage continues to log for maintenance.' },
      { question: 'Does the system integrate with corporate booking software?', answer: 'Yes, we provide REST APIs to synchronize reservation databases with active vehicle ignitions.' }
    ],
    seo: {
      title: 'Corporate Fleet Tracking & Employee Commute GPS | NavTech Solutions',
      description: 'Track corporate vehicles and commuter shuttles. Get business mileage reports, employee check-in logs, and maintenance logs.',
      keywords: ['corporate fleet tracking', 'employee shuttle GPS', 'business mileage log', 'carpool tracking']
    },
    cta: {
      title: 'Lower Administrative Fleet Operating Costs',
      subtitle: 'Talk with our enterprise integration team today.'
    }
  },
  {
    id: 'government',
    slug: 'government',
    title: 'Government',
    subtitle: 'AIS 140 Certified Fleet Intelligence',
    heroImage: '/images/industries/msrtc.png',
    heroPoints: [
      {
        id: 1,
        title: "AIS 140 Cert.",
        x: "4%",
        y: "16%",
        icon: "Shield"
      },
      {
        id: 2,
        title: "Emergency SOS",
        x: "96%",
        y: "22%",
        icon: "ShieldAlert"
      },
      {
        id: 3,
        title: "Dual-IP Cast",
        x: "2%",
        y: "74%",
        icon: "Cpu"
      },
      {
        id: 4,
        title: "Tamper Security",
        x: "96%",
        y: "68%",
        icon: "Cpu"
      },
      {
        id: 5,
        title: "Route Logs",
        x: "-12%",
        y: "45%",
        icon: "Navigation"
      },
      {
        id: 6,
        title: "Fuel Control",
        x: "92%",
        y: "52%",
        icon: "Droplet"
      }
    ],
    overview: {
      text: 'Satisfy national transit regulations. Our AIS 140 certified telematics systems provide government transport agencies with panic alarms, secure data streaming, and hardware logs.',
      stats: [
        { value: '100%', label: 'AIS 140 Compliant' },
        { value: '99.99%', label: 'Server Up-Time' },
        { value: '0', label: 'Compliance Penalties' }
      ],
      bulletPoints: [
        'Gov-approved AIS 140 telemetry hardware',
        'Dedicated panic buttons with direct emergency routing feeds',
        'Dual-IP tracking to cast data to local government hubs',
        'Encrypted database structures to protect citizen transit details'
      ]
    },
    features: [
      { title: 'AIS 140 Certified', description: 'Fully satisfies official regulatory compliance guidelines, including CDAC support.' },
      { title: 'Dual-IP Streaming', description: 'Sends telemetry to private enterprise servers and national command hubs simultaneously.' },
      { title: 'Anti-Tamper Warnings', description: 'Instantly alerts control centers if the GPS antenna is blocked or power lines are cut.' }
    ],
    dashboard: {
      title: 'National Control Dashboard',
      subtitle: 'Secure municipal transit telemetry control.',
      description: 'Allows transit regulators to verify safety compliance, trace emergency button status, and audit bus routes.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Safety compliance registers',
        'Active panic trigger list alerts',
        'Tamper warnings log panels',
        'Raw NMEA coordinates inspectors'
      ]
    },
    mobileApp: {
      title: 'Regulatory Officer Console',
      subtitle: 'Compliance Tracker.',
      description: 'A mobile suite for safety inspectors to verify vehicle status and check licenses.',
      features: [
        { title: 'Device Inspector Check', description: 'Allows field officers to query device health via Bluetooth checks.', iconName: 'CheckCircle' },
        { title: 'Panic Alert Warning', description: 'Alerts nearby traffic officers if emergency buttons are triggered on local routes.', iconName: 'AlertTriangle' },
        { title: 'Odometer Auditor', description: 'Reads tamper-proof device mileage records to verify taxi registers.', iconName: 'Compass' }
      ]
    },
    addons: [
      { title: 'AIS 140 Panic Button', description: 'Certified panic buttons for mounting at regular bus passenger seats.', iconName: 'AlertOctagon', image: '/images/industries/msrtc.png' },
      { title: 'Emergency Speak-Back', description: 'Two-way voice communication hardware enabling control rooms to talk to vehicle cabins.', iconName: 'Mic', image: '/images/industries/msrtc.png' },
      { title: 'Device Battery Backup', description: 'Extended battery systems ensuring coordinate streaming for up to 72 hours.', iconName: 'Zap', image: '/images/industries/msrtc.png' }
    ],
    faq: [
      { question: 'What is AIS 140 certification?', answer: 'AIS 140 is a government safety standard requiring real-time GPS tracking, active panic buttons, and dual-IP data streaming to emergency systems.' },
      { question: 'Can the server support thousands of concurrent connections?', answer: 'Yes, our platform uses scalable MQTT brokers, handling over 100,000 active telemetry streams simultaneously.' }
    ],
    seo: {
      title: 'AIS 140 Government Fleet Telematics | NavTech Solutions',
      description: 'Satisfy safety regulations with NavTech Solutions certified AIS 140 GPS trackers. Get emergency buttons, dual-IP streaming, and tamper-proof telemetry.',
      keywords: ['AIS 140 GPS tracking', 'government fleet telemetry', 'panic button system', 'dual-IP GPS casting']
    },
    cta: {
      title: 'Establish 100% Transit Compliance Today',
      subtitle: 'Reach out to our regulatory solutions engineering team.'
    }
  },
  {
    id: 'manufacturing',
    slug: 'manufacturing',
    title: 'Manufacturing',
    subtitle: 'Intralogistics & Forklift Utilisation',
    heroImage: '/images/industries/Excavator-Transparent-Images.png', // reusing excavator as placeholder
    heroPoints: [
      {
        id: 1,
        title: "Impact Sensors",
        x: "4%",
        y: "16%",
        icon: "AlertTriangle"
      },
      {
        id: 2,
        title: "Keyless Ignition",
        x: "96%",
        y: "22%",
        icon: "Settings"
      },
      {
        id: 3,
        title: "Forklift Util.",
        x: "2%",
        y: "74%",
        icon: "Cpu"
      },
      {
        id: 4,
        title: "Battery Logs",
        x: "96%",
        y: "68%",
        icon: "Battery"
      },
      {
        id: 5,
        title: "Indoor Tracking",
        x: "-12%",
        y: "45%",
        icon: "Compass"
      },
      {
        id: 6,
        title: "Safety Guard",
        x: "92%",
        y: "52%",
        icon: "Shield"
      }
    ],
    overview: {
      text: 'Lower factory material handling expenses. Track forklift usage, monitor equipment crashes, and restrict loader access to certified warehouse operators.',
      stats: [
        { value: '30%', label: 'Equipment Lifetime Gain' },
        { value: '40%', label: 'Warehouse Crash Drop' },
        { value: '92%', label: 'Forklift Utilisation' }
      ],
      bulletPoints: [
        'Shock sensors logging exact forklift impact spikes',
        'RFID operator locks to enforce safety certifications',
        'Idle vs. active machine run hours logs',
        'Factory indoor tracking integrations'
      ]
    },
    features: [
      { title: 'Crash Sensors', description: 'Accelerometers log chassis impacts, alerting safety managers of pallet rack or machinery collisions.' },
      { title: 'Operator RFID Locks', description: 'Restricts forklift usage to workers holding valid safety qualifications.' },
      { title: 'Battery State Logs', description: 'Monitors industrial battery drain cycles, preventing battery replacement costs.' }
    ],
    dashboard: {
      title: 'Intralogistics Control Desk',
      subtitle: 'Monitor factory floor machinery and safety logs.',
      description: 'A platform to track indoor forklift routes, review impact alerts, and check battery diagnostics.',
      image: '/images/dashboard-showcase.png',
      features: [
        'Live factory layout map overlays',
        'Impact force sensor indicators',
        'Operator qualification checklists',
        'Battery charge cycle logs'
      ]
    },
    mobileApp: {
      title: 'Factory Safety Panel',
      subtitle: 'Floor Machine Warnings.',
      description: 'Sends safety foremen machinery crash warnings and operators pre-shift safety checklists.',
      features: [
        { title: 'Impact Warning Alert', description: 'Notifies supervisors if machines experience structural forces exceeding safety thresholds.', iconName: 'Activity' },
        { title: 'Pre-Shift Safety Check', description: 'Requires operators to confirm brakes and steering states before starting.', iconName: 'CheckSquare' },
        { title: 'Battery Level Warnings', description: 'Alerts drivers when forklift batteries require charging.', iconName: 'BatteryCharging' }
      ]
    },
    addons: [
      { title: 'High-G Impact sensor', description: 'Accurate 3-axis shock sensor registering warehouse machinery crashes.', iconName: 'ShieldAlert', image: '/images/industries/Excavator-Transparent-Images.png' },
      { title: 'Operator RFID Reader', description: 'Keyless start panel restricting ignition to qualified operators.', iconName: 'CreditCard', image: '/images/industries/Excavator-Transparent-Images.png' },
      { title: 'Indoor RF Locators', description: 'Specialized beacons allowing location tracking inside steel warehouse frames.', iconName: 'Radio', image: '/images/industries/Excavator-Transparent-Images.png' }
    ],
    faq: [
      { question: 'How do impact sensors improve warehouse safety?', answer: 'Forklift crashes are logged with timestamps and driver names. This accountability encourages careful operation and reduces warehouse damage.' },
      { question: 'Does GPS work indoors?', answer: 'We supplement GPS with Bluetooth and RF beacons, enabling precise forklift tracking inside warehouse structures.' }
    ],
    seo: {
      title: 'Warehouse Forklift Telematics & Factory Safety | NavTech Solutions',
      description: 'Monitor factory logistics with NavTech Solutions. Track forklift impacts, verify operator RFID keys, and trace machinery runtimes.',
      keywords: ['forklift tracking system', 'warehouse crash sensor', 'intralogistics telematics', 'factory machinery GPS']
    },
    cta: {
      title: 'Enhance Warehouse Safety & Efficiency',
      subtitle: 'Talk with our industrial automation engineers.'
    }
  }
];

export const getIndustryBySlug = (slug: string): Industry | undefined => industries.find((ind) => ind.slug === slug);
export default industries;
