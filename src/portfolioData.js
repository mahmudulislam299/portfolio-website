// Edit this file to update the portfolio's content.
// Keep images and downloadable files in /public, then reference them with paths
// such as "/photo.jpg" or "/Mahmudul-Islam-CV.pdf".
//
// Icon fields take a name from the icon map in src/components/icons.jsx
// (e.g. "firmware", "linux", "camera", "trophy").

export const portfolio = {
  person: {
    firstName: "Mahmudul",
    fullName: "Mahmudul Islam",
    nickname: "Robince",
    location: "Dhaka, Bangladesh",
    headline: "Firmware & Embedded System Engineer",
    education: "BSc EEE, BUET",
    photo: "/myphoto.png",
    cv: "/Mahmudul-Islam-CV.pdf",
    availability: "Open to opportunities",
    introduction:
      "I build intelligent connected devices — AI-powered cameras, IoT products and embedded Linux systems — from hardware interfaces all the way to the cloud. 5+ years shipping production firmware across IoT, Embedded Linux and Edge AI.",
  },

  navigation: ["About", "Skills", "Projects", "Experience", "Achievements", "Contact"],

  socialLinks: [
    { label: "LinkedIn", value: "/in/mahmudulislam299", href: "https://www.linkedin.com/in/mahmudulislam299/" },
    { label: "GitHub", value: "/mahmudulislam299", href: "https://github.com/mahmudulislam299" },
    { label: "Email", value: "mahmudulislam299@gmail.com", href: "mailto:mahmudulislam299@gmail.com" },
  ],

  hero: {
    typingStrings: [
      "Firmware Engineer",
      "Embedded Linux Developer",
      "IoT Product Builder",
      "Edge AI Engineer",
      "Hardware Designer",
    ],
    // Played line by line in the hero terminal; the last line is typed out.
    bootLines: [
      "[    0.000] booting mahmudul.fw v5.0 ...",
      "[  OK  ] Mounted /dev/embedded_linux",
      "[  OK  ] Loaded firmware: C/C++ · FreeRTOS",
      "[  OK  ] Started edge-ai.service",
      "[  OK  ] Linked: MQTT · BLE · LTE · RTSP",
    ],
    bootCommand: "whoami",
    stats: [
      { value: "5+", label: "years_shipping" },
      { value: "6", label: "products_live" },
      { value: "40+", label: "devices_flashed" },
      { value: "3", label: "countries_served" },
    ],
    // Encoded as UART frames on the hero oscilloscope.
    scopeText: "ROBINCE",
  },

  // Shown in the scrolling tech marquee under the hero.
  techStack: [
    "C / C++", "Embedded Linux", "FreeRTOS", "Ingenic T31", "OpenWRT", "Yocto", "MQTT", "BLE",
    "LTE / GSM", "RTSP / SRT", "H.265", "NCNN", "KiCad", "Altium", "Azure IoT", "Docker",
  ],

  about: {
    label: "About",
    title: "Turning silicon into",
    highlightedTitle: "smart products.",
    paragraphs: [
      "I'm a Firmware & Embedded System Engineer with 5+ years of experience developing firmware, IoT devices, Embedded Linux solutions, AI-enabled camera systems and cloud-connected edge devices.",
      "From bare-metal C on microcontrollers to Linux BSPs and Edge AI pipelines, I work across the full embedded stack. Currently at Teton Electronics, building next-generation smart camera platforms on Ingenic SoCs.",
    ],
    facts: [
      { icon: "education", title: "BSc in EEE", subtitle: "BUET · 2016–2021" },
      { icon: "location", title: "Based in", subtitle: "Dhaka, Bangladesh" },
      { icon: "publication", title: "IEEE Published", subtitle: "ICECE 2020" },
      { icon: "clients", title: "Clients", subtitle: "USA · Finland · Remote" },
    ],
  },

  skillsSection: {
    label: "Expertise",
    title: "Full-stack",
    highlightedTitle: "embedded engineering.",
    description: "From bare-metal firmware to cloud-connected AI systems.",
  },

  skills: [
    { category: "Firmware Development", icon: "firmware", items: ["C / C++", "FreeRTOS", "Device Drivers", "Embedded Architecture", "Real-time Control", "Bare-metal"] },
    { category: "Embedded Linux", icon: "linux", items: ["Linux Kernel / BSP", "OpenWRT", "BusyBox", "Cross-compilation", "Shell Scripting", "Yocto / OE"] },
    { category: "Networking & Comms", icon: "network", items: ["TCP/IP", "MQTT / HTTP", "BLE / Wi-Fi", "GSM / LTE", "SRT / RTSP", "MIPI CSI-2"] },
    { category: "Hardware & Interfaces", icon: "hardware", items: ["I2C / SPI / UART", "KiCad", "Altium Designer", "Schematic Capture", "Li-ion BMS", "Power Electronics"] },
    { category: "AI & Computer Vision", icon: "ai", items: ["Edge AI", "NCNN", "Human Detection", "MobileNet", "Camera Pipeline", "Video Analytics"] },
    { category: "Cloud & IoT", icon: "cloud", items: ["Azure IoT Hub", "MQTT Broker", "OTA Updates", "MongoDB", "Docker", "IoT Gateway"] },
  ],

  projectsSection: {
    label: "Selected work",
    title: "Products I've",
    highlightedTitle: "helped ship.",
    description: "End-to-end embedded products — hardware, firmware, networking, AI and cloud.",
  },

  projects: [
    { title: "Keo Cam — AI Body Camera", subtitle: "Embedded Linux · Edge AI · Cloud", icon: "camera", description: "Full-stack AI-enabled body camera on the Ingenic T31 SoC. HEVC/H.265 encoding, RTSP/SRT live streaming, BLE provisioning, remote monitoring and cloud connectivity.", tags: ["Ingenic T31", "HEVC/H.265", "RTSP/SRT", "BLE", "Edge AI"], image: "/keocam.png", featured: true },
    { title: "AI Human Detection Camera", subtitle: "Computer Vision · NCNN · Edge", icon: "vision", description: "Real-time human detection on embedded hardware using the NCNN inference engine and MobileNet, optimized for low-power edge deployment.", tags: ["NCNN", "MobileNet", "Computer Vision", "Embedded Linux"], image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&q=80" },
    { title: "Remote Battery Monitoring", subtitle: "IoT · Telecom · GSM/4G", icon: "battery", description: "Monitors 48V Li-ion backup batteries at telecom towers — voltage, current, SOC and temperature — with GSM/4G telemetry and real-time alerting.", tags: ["GSM/4G", "Li-ion BMS", "C Firmware", "Cloud"], image: "/bms.png" },
    { title: "4G OpenWRT Cellular Router", subtitle: "OpenWRT · Networking", icon: "router", description: "OpenWRT-based cellular router with UART data ingestion, eMMC local storage and 4G/LTE uplink, delivered with full technical documentation.", tags: ["OpenWRT", "4G/LTE", "UART", "eMMC"], image: "/tespack_project.png" },
    { title: "VuAI Workplace AI Sensor", subtitle: "RTOS · OTA · Power", icon: "sensor", description: "RTOS firmware optimization, power profiling and OTA updates via a Linux-based IoT gateway for a production workplace AI sensing device.", tags: ["FreeRTOS", "Power Optimization", "OTA", "Linux Gateway"], image: "/vuai.png" },
    { title: "praniSheba IoT Base Station", subtitle: "TDM Sensor Network · KiCad", icon: "network", description: "Remote cowshed environment monitoring (NH3, CH4, temperature, humidity) over a custom TDM-based nRF sensor network with Wi-Fi and GSM uplink.", tags: ["nRF TDM", "Wi-Fi", "GSM", "KiCad PCB"], image: "/prianisheba_basestation.png" },
  ],

  // Roles at the same company are grouped under one entry.
  experience: [
    {
      company: "Teton Electronics Ltd", logo: "/TE.jpeg", location: "Dhaka, Bangladesh",
      roles: [
        { title: "Embedded System Engineer", period: "Jul 2024 – Present", current: true, points: [
          "Firmware for smart camera & IoT products on Ingenic T31/T23 SoCs running Embedded Linux",
          "IMX327 / GC4653 sensor integration, MIPI CSI-2 and an HEVC/H.265 RTSP/SRT streaming pipeline",
          "OTA firmware architecture and cross-team integration with hardware & software partners",
        ] },
      ],
    },
    {
      company: "ACluster LLC", logo: "/AC.png", location: "USA · Remote",
      roles: [
        { title: "Embedded Software Engineer", period: "Apr 2024 – Jul 2024", points: [
          "TRIAC-based AC motor controller firmware with phase-angle speed control",
          "Driver-level support for managed Ethernet switch embedded systems",
        ] },
      ],
    },
    {
      company: "Tespack Ltd", logo: "/TP.jpeg", location: "Helsinki, Finland · Remote",
      roles: [
        { title: "Embedded Project Consultant", period: "Oct 2023 – Jan 2024", points: [
          "Led 4G cellular router development on OpenWRT",
          "UART pipeline, eMMC storage and cellular data transmission",
        ] },
      ],
    },
    {
      company: "Binate Solutions (for Avuity LLC)", logo: "/BS.jpeg", location: "Dhaka, Bangladesh",
      roles: [
        { title: "Embedded Software Engineer", period: "Jul 2023 – Mar 2024", points: [
          "Optimized the VuAI workplace AI sensor for performance, memory and power on RTOS",
          "Resolved camera capture failures and production instability",
          "OTA firmware updates via a Linux-based IoT gateway",
        ] },
      ],
    },
    {
      company: "adorsho praniSheba Ltd", logo: "/AP.png", location: "Dhaka, Bangladesh",
      roles: [
        { title: "Senior IoT Engineer", period: "Oct 2022 – Jun 2023", points: [
          "Led the IoT team; authored PRDs and product roadmaps",
          "Hardware research, PCB layout (KiCad), firmware and end-to-end delivery",
        ] },
        { title: "IoT Engineer", period: "Mar 2021 – Oct 2022", points: [
          "Multi-product IoT development: hardware design, firmware and PCB",
          "Custom firmware libraries: async GSM, TDM sensor network, flash handler",
          "Assembled and tested 40+ IoT devices; automated flashing with Bash",
        ] },
      ],
    },
  ],

  achievements: [
    { icon: "trophy", title: "BASIS National ICT Award 2022", subtitle: "Winner — Industrial-Agriculture category" },
    { icon: "medal", title: "Inter-University Project Competition", subtitle: "Champion — 2018" },
    { icon: "publication", title: "IEEE Publication", subtitle: "ICECE 2020 — Signal Processing" },
    { icon: "globe", title: "International Client Projects", subtitle: "USA · Finland · Remote engineering" },
  ],

  certifications: [
    { name: "Microsoft Azure Fundamentals", issuer: "Microsoft", icon: "cloud" },
    { name: "Cisco Certified Network Associate", issuer: "Cisco (CCNA)", icon: "network" },
  ],

  contact: {
    description: "Open to embedded systems roles, IoT consulting, PCB design, firmware projects and Edge AI. Available for remote and international work.",
    phone: { label: "Phone", value: "+880 1811 177722", href: "tel:+8801811177722" },
  },
};
