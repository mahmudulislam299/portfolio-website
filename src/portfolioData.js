// Edit this file to update the portfolio's content.
// Keep images and downloadable files in /public, then reference them with paths
// such as "/photo.jpg" or "/Mahmudul_Islam_CV.pdf".
//
// Icon fields take a name from the icon map in src/components/icons.jsx
// (e.g. "firmware", "linux", "camera", "trophy").
//
// Content source: LinkedIn profile export (December 2026).

export const portfolio = {
  person: {
    firstName: "Mahmudul",
    fullName: "Mahmudul Islam",
    location: "Dhaka, Bangladesh",
    headline: "Embedded Linux & Firmware Engineer",
    specialties: ["SoC Bring-up", "U-Boot", "Kernel", "Drivers", "Camera Systems", "H.265 Streaming", "Edge AI"],
    education: "BSc EEE, BUET",
    photo: "/images/mahmudul-islam.webp",
    // The CV in /public. The "Download CV" buttons (hero and contact) stay
    // hidden until this file exists; the build checks for it (vite.config.js).
    cv: "/Mahmudul_Islam_CV.pdf",
    availability: "Open to connect",
    introduction:
      "I build embedded systems from the silicon up — bootloader, kernel, drivers, firmware and the application that ships to customers. For nearly 6 years I've taken products from schematic to production for companies in Bangladesh, the US, Finland and Hong Kong.",
  },

  // Search-engine data. vite.config.js turns this, person, the current job,
  // socialLinks and researchProfiles into the JSON-LD in index.html, so each
  // link (LinkedIn included) is written only once, in this file.
  seo: {
    siteUrl: "https://mahmudulislam299.vercel.app/",
    university: "Bangladesh University of Engineering and Technology",
    countryCode: "BD",
    knowsAbout: ["Embedded Linux", "Firmware", "FreeRTOS", "IoT", "Device Drivers", "U-Boot", "BLE", "Edge AI", "PCB Design"],
  },

  navigation: ["About", "Skills", "Projects", "Experience", "Achievements", "Gallery", "Publications", "Contact"],

  socialLinks: [
    { label: "LinkedIn", value: "/in/mahmudulislam299", href: "https://www.linkedin.com/in/mahmudulislam299/" },
    { label: "GitHub", value: "/mahmudulislam299", href: "https://github.com/mahmudulislam299" },
    { label: "YouTube", value: "@mahmudulislam299", href: "https://www.youtube.com/@mahmudulislam299" },
    { label: "Email", value: "mahmudulislam299@gmail.com", href: "mailto:mahmudulislam299@gmail.com" },
  ],

  hero: {
    typingStrings: [
      "Embedded Linux Engineer",
      "Firmware Engineer",
      "IoT Product Builder",
      "RTOS Developer",
      "Hardware Designer",
      "Edge AI Engineer",
    ],
    // Played line by line in the hero terminal, as a boot log of the stack I
    // work on, bottom to top. Each "[  OK  ]" line is "stage  detail"; the
    // stage name is highlighted. Keep every detail backed by the profile.
    bootLines: [
      "Booting the stack, silicon → cloud ...",
      "[  OK  ] hardware   KiCad schematics & PCBs, bench bring-up",
      "[  OK  ] boot       U-Boot → Linux kernel → Buildroot rootfs",
      "[  OK  ] drivers    camera sensors, Ethernet switch, GPIO",
      "[  OK  ] firmware   FreeRTOS on ESP32-S3 · STM32 · nRF52",
      "[  OK  ] radio      Wi-Fi · BLE · LoRa · Sub-GHz · 4G LTE",
      "[  OK  ] edge-ai    NanoDet-Plus on NCNN, on-device",
      "[  OK  ] ship       OTA updates, 40+ units to production",
    ],
    bootCommand: "whoami",
    stats: [
      { value: "~6", label: "years_in_embedded" },
      { value: "10+", label: "products_built" },
      { value: "5+", label: "chip_platforms" },
      { value: "4", label: "countries_served" },
    ],
    // Encoded as UART frames on the hero oscilloscope.
    scopeText: "MAHMUDUL",
  },

  // Shown as the `lsmod` module list in About.
  techStack: [
    "C", "C++", "FreeRTOS", "Embedded Linux", "U-Boot", "Buildroot", "Device Drivers", "Ingenic T23/T31",
    "ESP32-S3", "STM32", "nRF52840", "MIPI CSI-2", "H.265", "OpenWRT", "NCNN", "BLE",
    "LoRa", "Sub-GHz RF", "GSM / 4G", "MQTT", "KiCad", "Raspberry Pi",
  ],

  about: {
    label: "About",
    title: "Firmware, Linux",
    highlightedTitle: "and the hardware under them.",
    paragraphs: [
      "My work spans firmware and RTOS, embedded Linux, wireless connectivity, hardware design and on-device AI, across IoT sensors, gateways, wearables, motor controllers and cameras.",
      "At Teton Electronics I work across Embedded Linux platforms (U-Boot, kernel, Buildroot and drivers on Ingenic SoCs), ESP32-S3 firmware for Keocam — a Best of MWC 2025 winner — sub-GHz RF on STM32 and mmWave radar sensing.",
      "Before that I built low-power RTOS sensors and OTA for a US client, a 4G OpenWRT gateway for a Finnish company, TRIAC motor control and an Ethernet switch driver, and led an IoT team whose livestock-monitoring network won the BASIS National ICT Award.",
    ],
    facts: [
      // `detail` adds a second line; `regions` turns the card into a country list;
      // `logo` replaces the icon with an image; `side: "right"` puts the card in
      // the right column under the lsmod terminal.
      { icon: "education", logo: "/buet-logo.png", title: "B.Sc. in Electrical & Electronic Engineering", subtitle: "BUET · 2016 – 2021", detail: "Bangladesh University of Engineering and Technology" },
      { icon: "clients", title: "Clients & teams", subtitle: "4 countries", side: "right", regions: [
        { code: "BD", name: "Bangladesh", clients: "Teton · Binate · praniSheba" },
        { code: "US", name: "United States", clients: "Avuity · AClusterLLC" },
        { code: "FI", name: "Finland", clients: "Tespack" },
        { code: "HK", name: "Hong Kong", clients: "Keotech (Keocam)" },
      ] },
    ],
  },

  skillsSection: {
    label: "Toolbox",
    title: "Full-stack",
    highlightedTitle: "embedded engineering.",
    description: "Bootloader to cloud: the tools and platforms I ship with.",
  },

  // Shown as a system stack, top (application) to bottom (silicon), so keep
  // this order. `layer` is the short tag on each row. Items containing " · "
  // are split into separate chips.
  skills: [
    { category: "Edge AI & Sensing", layer: "application", icon: "ai", items: ["NCNN", "NanoDet-Plus", "MIPS32r2 Cross-compile", "mmWave Radar", "Person Detection", "Biosensors"] },
    { category: "Camera & Video", layer: "media", icon: "camera", items: ["Sensor Bring-up", "ISP Tuning", "MIPI CSI-2", "HEVC / H.265", "SRT · RTSP · RTMP · WebRTC", "MediaMTX"] },
    { category: "Connectivity & Security", layer: "network", icon: "network", items: ["Wi-Fi AP/STA", "BLE", "LoRa", "Sub-GHz RF", "GSM / 4G", "MQTT", "BLE Security Audits"] },
    { category: "Embedded Linux", layer: "os", icon: "linux", items: ["U-Boot", "Linux Kernel", "Buildroot / BusyBox", "OpenWRT", "Cross-compilation", "SoC Bring-up"] },
    { category: "Firmware & RTOS", layer: "firmware", icon: "firmware", items: ["C / C++", "FreeRTOS", "Device Drivers", "Power Optimisation", "OTA Updates", "Bash Automation"] },
    { category: "Hardware & Platforms", layer: "silicon", icon: "hardware", items: ["Ingenic T23/T31 · ESP32-S3", "STM32 · nRF52840", "UART · SPI · I2C · SDIO · USB", "KiCad / Eagle PCB", "Oscilloscope · Logic Analyser", "Power Profiling"] },
  ],

  projectsSection: {
    label: "Selected work",
    title: "Products I've",
    highlightedTitle: "helped ship.",
    description: "End-to-end embedded products — hardware, firmware, video, AI and cloud.",
  },

  // Projects without an `image` get a generated schematic-style banner.
  // `imageAlt` describes what the main image shows (used as its alt text).
  // `illustration: true` marks a main image that is not a real photo (a render or
  // generated artwork): it is labelled "Illustration" on the card, in the
  // lightbox and in the gallery. Replace it with a real photo when one exists.
  // `imageCaption` overrides the lightbox caption for the main image (default: the title).
  // `imageAspect` replaces the card's image aspect classes (default aspect-[16/10], plus lg:aspect-[16/7] on wide cards) for photos that would crop badly.
  // `video` ({ href, label }) adds a "watch" badge under the award, e.g. press coverage with a timestamp.
  // `gallery` adds more photos ({ src, caption, alt?, illustration? }): shown as thumbnails and in the lightbox.
  // `pipeline` (no image) draws a block diagram instead: `stages` are [name, detail]
  // boxes left to right, and `branch` hangs a side box off stage `from`.
  // `imageFit: "contain"` shows the whole main image on white (for product renders) instead of cropping it.
  projects: [
    { title: "Keocam — Wearable Dashcam", subtitle: "Keotech, Hong Kong · ESP32-S3", icon: "camera", award: "Best of MWC 2025", awardUrl: "https://www.gadgetyawards.com/best-of-mwc-2025/", video: { href: "https://www.youtube.com/watch?v=OFqDnWFVg7A&t=530s", label: "Keotech CEO Brian Pemberton on the team · theCUBE, MWC 2025 (8:50)" }, description: "ESP32-S3 firmware for a wearable personal dashcam with loop recording, smartphone sync and emergency cloud upload. Keocam won a Best of MWC 2025 award (Gadgety Awards).", tags: ["ESP32-S3", "Loop Recording", "Smartphone Sync", "Cloud Upload"], image: "/images/keocam-mwc-2025.webp", imageAspect: "aspect-[11/5]", imageAlt: "Three Keocam wearable cameras, two white and one black, on a table at MWC 2025 in Barcelona", imageCaption: "Keocam at MWC 2025, Barcelona (frame from theCUBE's live coverage)", gallery: [{ src: "/images/keocam-render.webp", caption: "Keocam product render", alt: "Keocam wearable camera clipped to a backpack chest strap, next to the Keocam logo", illustration: true }], featured: true },
    { title: "Embedded Linux IP Camera", subtitle: "Teton · Ingenic T23/T31 (MIPS)", icon: "vision", description: "Full stack from U-Boot, kernel and Buildroot rootfs to drivers. Brought up 5 sensors with ISP tuning, built H.265 streaming over SRT/RTSP/RTMP/WebRTC, and ran NanoDet-Plus person detection on-device.", tags: ["U-Boot", "Buildroot", "IMX335", "H.265", "NCNN"],
      image: "/images/teton-camera-pipeline.webp", illustration: true, imageFit: "contain", imageAspect: "aspect-[16/9]", imageCaption: "Embedded Linux IP Camera: video and person-detection pipeline", imageAlt: "Block diagram of the Teton camera on Ingenic T23/T31 (MIPS): the IMX335 sensor feeds ISP tuning, then the H.265 encoder, then SRT, RTSP and WebRTC streaming; a branch from the ISP runs NanoDet-Plus person detection on NCNN" },
    { title: "VuAI Occupancy Sensor", subtitle: "Avuity, US · RTOS · OTA", icon: "sensor", description: "Battery-powered AI workplace sensor: optimised RTOS firmware for power and memory, fixed camera-capture and crash bugs for a stable release, and built OTA with a server on the Linux gateway.", tags: ["FreeRTOS", "Power Profiling", "OTA", "Linux Gateway"], image: "/images/vuai-sensor-board.webp", imageAlt: "VuAI sensor circuit board with its PIR lens, camera module and FCC/IC certification label",
      gallery: [{ src: "/images/vuai-render.webp", caption: "VuAI occupancy sensor with its smartphone app and retail box", alt: "VuAI occupancy sensor, a smartphone showing its app, and the retail box", illustration: true }] },
    { title: "Telecom Battery Monitoring", subtitle: "IoT · 48V Li-ion · BMS", icon: "battery", description: "Remote monitoring for 48V (50–200Ah) lithium-ion telecom tower batteries: reads voltage, current, state of charge and temperature from the BMS and sends push alerts.", tags: ["BMS", "GSM/4G", "C Firmware", "Alerts"], image: "/images/telecom-battery-render.webp", illustration: true, imageAlt: "Open outdoor telecom cabinet at a tower site, holding a lithium-ion battery bank and a monitoring display" },
    { title: "praniSheba Prohori V2/V3", subtitle: "Cowshed monitoring · TDM sensor network", icon: "network", award: "BASIS National ICT Award 2022", description: "Real-time ammonia, methane, temperature and humidity monitoring over Wi-Fi and cellular. Designed a base station that collects data from up to 100 nRF sensor nodes using time-division multiplexing, and took the product to production.", tags: ["nRF TDM", "Wi-Fi", "GSM", "KiCad PCB", "40+ units"], image: "/images/pranisheba-prohori.webp", imageFit: "contain", illustration: true, imageAlt: "3D render of the praniSheba Prohori monitor: a white enclosure with a row of status LEDs and a QR code",
      gallery: [
        { src: "/images/pranisheba-prohori-production.webp", caption: "Production batch of Prohori units, with the 3D printer used for enclosures" },
        { src: "/images/basis-award-2022.webp", caption: "BASIS National ICT Award 2022: Winner, Industrial (HC-I) Agriculture", alt: "BASIS National ICT Awards 2022 winner trophy and certificate for praniSheba Prohori" },
      ] },
    { title: "PraniSheba Base Station", subtitle: "adorsho praniSheba · Cattle-shed IoT gateway", icon: "router", description: "IoT gateway that collects data from every wireless sensor in a cattle shed, using point-to-point and point-to-multipoint links to reach sensors in multiple locations. Sensors join automatically once the server verifies them, and it buffers up to 3 days of data from 100 sensor nodes so nothing is lost. Device logs, configuration updates and custom threshold alerts are managed from the server.", tags: ["P2P / P2M", "100 sensor nodes", "3-day buffer", "Server-verified pairing", "Remote config", "Threshold alerts"], image: "/images/pranisheba-basestation.webp", imageFit: "contain", illustration: true, imageAlt: "3D render of the adorsho praniSheba base station: a white enclosure with status LEDs" },
    { title: "PraniSheba Bolus", subtitle: "adorsho praniSheba · In-cattle biosensor", icon: "sensor", description: "Firmware for PraniSheba Bolus, a biosensor that sits inside the cattle. Its sensor data feeds an ML model that predicts heat cycles and detects disease.", tags: ["Biosensor", "Firmware", "Livestock health", "ML data"], image: "/images/pranisheba-bolus.webp", imageAspect: "aspect-[17/10]", imageAlt: "PraniSheba Bolus casing next to a Bangladeshi five-taka coin for scale" },
    { title: "4G Router + Sensor Gateway", subtitle: "Tespack, Finland · OpenWRT", icon: "router", description: "Dual-purpose OpenWRT device: a 4G LTE router that shares its connection while also acting as a sensor gateway — UART ingestion, eMMC buffering so no data is lost offline, and cloud upload over the same link.", tags: ["OpenWRT", "4G LTE", "UART", "eMMC"], image: "/images/openwrt-gateway-diagram.webp", illustration: true, imageFit: "contain", imageAspect: "aspect-[3/2]", imageAlt: "Data-flow diagram of the OpenWRT gateway: sensors send data over UART to the UART ingest, which feeds the 4G LTE modem for cloud upload; an eMMC buffer stores data while offline and retries; the modem also shares its 4G connection with clients" },
  ],

  // Smaller builds shown as compact cards under the main projects.
  otherProjects: [
    { title: "Sub-GHz RF Remote Lock", icon: "lock", description: "STM32F103 firmware with the CMT2300A sub-GHz transceiver.", tags: ["STM32", "CMT2300A"] },
    { title: "mmWave Presence Sensing", icon: "radar", description: "LD2410D, RD-03D and C4001 radar integration for presence and intrusion sensing.", tags: ["mmWave", "Radar"] },
    { title: "BLE Security Audits", icon: "security", description: "Firmware auditing and protocol analysis of BLE devices (ST17H66), finding weaknesses in pairing and command handling.", tags: ["BLE", "Security"] },
    { title: "TRIAC Motor Control + KSZ8863", icon: "firmware", description: "Zero-cross detection and phase-angle firing for AC motors, plus a driver for a 3-port managed Ethernet switch.", tags: ["TRIAC", "Ethernet driver"] },
  ],

  // Roles at the same company are grouped under one entry. A role can use
  // `points` for a flat list, or `groups` for labelled sub-lists.
  experience: [
    {
      company: "Teton Electronics", logo: "/TE.jpeg", location: "Dhaka, Bangladesh",
      roles: [
        {
          title: "Embedded System Engineer", period: "Jul 2024 – Present", current: true,
          summary: "Firmware and embedded Linux engineer for Teton's camera, IoT and client hardware products.",
          groups: [
            { label: "Embedded Linux camera platform (Ingenic T23/T31, MIPS)", points: [
              "Build and maintain the full software stack: U-Boot, Linux kernel, Buildroot/BusyBox rootfs and device drivers",
              "Bring up camera sensors (IMX327, IMX335, GC4653, GC2053, SC2336) and tune the ISP, including day/night switching and fixing white-balance flicker",
              "Built live HEVC/H.265 streaming over SRT, RTSP, RTMP and WebRTC using MediaMTX",
              "Deployed on-device person detection: cross-compiled NCNN for MIPS32r2 and ran NanoDet-Plus in a parallel thread on the video pipeline, driving a GPIO relay alarm",
              "Built Wi-Fi AP/STA onboarding with a connection watchdog and automatic fallback to AP mode",
            ] },
            { label: "Client products", points: [
              "Keocam (Keotech, Hong Kong): ESP32-S3 firmware for a wearable dashcam — Best of MWC 2025 (Gadgety Awards)",
              "RF remote lock: firmware on STM32F103 with the CMT2300A sub-GHz transceiver",
              "mmWave radar integration (LD2410D, RD-03D, C4001) for presence and intrusion sensing",
            ] },
          ],
        },
      ],
    },
    {
      company: "AClusterLLC", logo: "/AC.png", location: "Maryland, United States",
      roles: [
        { title: "Embedded Software Engineer", period: "Apr 2024 – Jul 2024", points: [
          "Firmware for TRIAC-based AC motor controllers with zero-cross detection and phase-angle firing for smooth variable-speed operation",
          "Device driver for the KSZ8863 3-port managed Ethernet switch: initialisation, register configuration and per-port management",
          "C prototype of an Amazon-style automated product sorting system with simulated sensor inputs",
        ] },
      ],
    },
    {
      company: "Tespack Ltd", logo: "/TP.jpeg", location: "Helsinki, Finland",
      roles: [
        { title: "Embedded Project Consultant", period: "Oct 2023 – Jan 2024", points: [
          "Led development of a dual-purpose OpenWRT device: a 4G LTE router that also works as a sensor gateway",
          "Built the sensor data path: UART ingestion, eMMC buffering so nothing is lost when the network drops, and cloud upload over the same 4G link",
          "Configured the cellular modem, routing and networking so data upload and router traffic run side by side",
          "Wrote build and setup documentation so Tespack's in-house team could reproduce and maintain the device",
        ] },
      ],
    },
    {
      company: "Binate Solutions Ltd.", logo: "/BS.jpeg", location: "Dhaka, Bangladesh",
      roles: [
        {
          title: "Embedded Software Engineer", period: "Jul 2023 – Mar 2024",
          summary: "On Avuity LLC's (US) IoT and AI team, reporting to their Director of IoT and AI, working on VuAI — a battery-powered, AI-based workplace occupancy sensor.",
          points: [
            "Optimised RTOS firmware for performance, memory and power on a battery-powered camera sensor",
            "Fixed critical field bugs, including camera capture failures and random crashes, and delivered a stable production release",
            "Measured and reduced power across deep-sleep and light-sleep modes with a power profiler kit, and added accurate uptime tracking",
            "Built over-the-air firmware updates, including the OTA server on the Linux-based IoT gateway",
            "Ran unit, integration and system testing, and documented the hardware block diagram",
          ],
        },
      ],
    },
    {
      company: "adorsho praniSheba Ltd", logo: "/AP.png", location: "Dhaka, Bangladesh",
      roles: [
        {
          title: "Senior IoT Engineer", period: "Oct 2022 – Jun 2023",
          summary: "Led the IoT team, reporting to the CTO. Owned PRDs, development roadmaps and client communication.",
          points: [
            "Led development of praniSheba Prohori V2/V3, real-time cowshed monitoring that won the BASIS National ICT Award 2022",
            "Designed a base station collecting data from up to 100 nRF sensor nodes using time-division multiplexing",
            "Built firmware for PraniSheba Bolus, an in-cattle biosensor feeding an ML model for heat-cycle prediction and disease detection",
            "Built remote monitoring for 48V (50–200Ah) Li-ion telecom tower batteries with push alerts",
            "Designed schematics and PCBs, and demonstrated products to government bodies including Bangladesh Fire Service & Civil Defence",
          ],
        },
        { title: "IoT Engineer", period: "Jul 2021 – Oct 2022", points: [
          "Designed schematics, PCBs and custom footprints in KiCad and Eagle",
          "Wrote reusable firmware libraries: asynchronous GSM driver, TDM sensor network and flash-memory data logger",
          "Took Prohori from prototype to production: assembled and quality-tested 40+ devices",
          "Automated firmware flashing and production testing with Bash scripts",
        ] },
        { title: "IoT Intern", period: "Mar 2021 – Jun 2021", points: [
          "Diagnosed faults in the battery-capacity measurement system and designed an improved version",
          "Deployed and field-tested devices at the company's R&D farm",
        ] },
      ],
    },
  ],

  // Optional per award: image (+ imageAlt, illustration as for projects) + gallery
  // (photos), link: { href, label, video } (source or video).
  achievements: [
    { icon: "trophy", title: "BASIS National ICT Award 2022", subtitle: "Winner — Industrial-Agriculture (praniSheba Prohori)", image: "/images/basis-award-2022.webp", imageAlt: "BASIS National ICT Awards 2022 winner trophy and certificate for praniSheba Prohori" },
    { icon: "award", title: "Best of MWC 2025 — Gadgety Awards", subtitle: "Keocam, for which I wrote the ESP32-S3 firmware", link: { href: "https://www.gadgetyawards.com/best-of-mwc-2025/", label: "gadgetyawards.com" } },
    { icon: "medal", title: "Inter-University Project Competition 2018", subtitle: "Champion", image: "/images/award-2018-project-competition.webp", imageAlt: "Team on stage receiving a certificate at the EEE Day Inter-University Project Presentation 2018",
      gallery: [{ src: "/images/award-2018-project-competition-certificate.webp", caption: "Certificate: Team Artifex (BUET), \"Anti Abduction Device\", EEE Day Inter-University Project Presentation 2018" }] },
    { icon: "publication", title: "IEEE Publication", subtitle: "ICECE 2020 — GMSK vs Chirp-BOK modulation" },
    { icon: "medal", title: "Fury Race — Mechanical Festival 2016", subtitle: "Second Runners-up" },
    { icon: "medal", title: "Model Ship & Propulsion Competition", subtitle: "Second Runners-up", image: "/images/award-model-ship.webp", illustration: true, imageAlt: "Video thumbnail: a model boat racing through gates in a swimming pool, captioned 2nd runner up", link: { href: "https://www.youtube.com/watch?v=lywCML9V1zc", label: "watch video", video: true } },
  ],

  publicationsSection: {
    label: "Research",
    title: "Published",
    highlightedTitle: "research.",
    description: "cat ~/research/papers.bib",
  },

  // Peer-reviewed papers. `keyFinding` is a one-line takeaway drawn from the abstract.
  publications: [
    {
      title: "Performance Analysis of GMSK and Chirp-Binary Orthogonal Keying in AWGN and Multipath Fading Channels",
      type: "Conference paper",
      publisher: "IEEE",
      venue: "ICECE 2020",
      date: "Apr 5, 2021",
      url: "https://ieeexplore.ieee.org/document/9393133",
      keyFinding: "C-BOK outperforms GMSK in both AWGN and multipath fading channels, which makes it a good candidate for wireless links in multipath environments.",
      abstract: "Gaussian Minimum Shift Keying (GMSK) is a special form of minimum shift keying, which is one of the most prominent modulation techniques, and has long been used in all the standards of Global System for Mobile Communication (GSM) in the world, since its inception. Later, it has been identified that Chirp signals offer inherent protection against fading in multipath channels. In this work, an investigation has been carried out into the performance of Chirp-Binary Orthogonal Keying (C-BOK) scheme in AWGN and multipath fading channels. Its performance has also been compared with the GMSK scheme under the same channel conditions. It has been found that C-BOK scheme offers better performance in both the AWGN and Multipath fading channels compared to the GMSK scheme. Therefore C-BOK may be a good candidate to be used as a modulation technique for wireless and other communication systems with multipath channel environment.",
      keywords: ["GMSK", "Chirp-BOK", "AWGN", "Multipath fading", "Digital modulation", "Wireless communication"],
    },
  ],

  // Researcher identity profiles, shown under the publications.
  researchProfiles: [
    { name: "ORCID", id: "0009-0003-6088-5509", href: "https://orcid.org/0009-0003-6088-5509" },
    { name: "Google Scholar", id: "lp1eZkgAAAAJ", href: "https://scholar.google.com/citations?user=lp1eZkgAAAAJ" },
    { name: "Web of Science", id: "RWE-7784-2026", href: "https://www.webofscience.com/wos/author/record/RWE-7784-2026" },
  ],

  // Shown in this order (current credentials first). Optional: issued/expired ("Mon YYYY"), credentialId,
  // url (verification link) and image (certificate scan, opens in the lightbox).
  certifications: [
    { name: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft", issued: "Oct 2020", credentialId: "990420079", url: "https://www.credly.com/badges/959e86d2-acba-4bfa-b494-a93b3c42339a", image: "/images/cert-azure-fundamentals.webp" },
    { name: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco", issued: "Jan 2021", expired: "Jan 2024", credentialId: "00GEQJSFPPEE1B3S", url: "https://www.credly.com/badges/f1ad9142-c5a8-41dc-ba3e-9bf0b026b68a", image: "/images/cert-ccna.webp" },
  ],

  contact: {
    description: "Open to connecting with embedded engineers, IoT architects, hardware founders and technology leaders building the next generation of intelligent devices.",
    // Shown as an interrupt vector table: what people can reach out about.
    topics: [
      { title: "Embedded Linux bring-up", detail: "U-Boot, kernel, drivers, Buildroot / OpenWRT" },
      { title: "Firmware & RTOS", detail: "FreeRTOS, low-power, OTA updates" },
      { title: "IoT product development", detail: "Sensor networks, gateways, cloud link" },
      { title: "Camera & video systems", detail: "Sensor bring-up, ISP, H.265 streaming" },
      { title: "Edge AI on MCUs / SoCs", detail: "On-device detection, model porting" },
      { title: "Roles & collaborations", detail: "Full-time, contract, research" },
    ],
  },
};
