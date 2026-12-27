export const profile = {
  name: "ABHIJITH G MOGAVEER",
  role: "Signal Integrity & Power Integrity Engineer",
  specialty: "High-Speed PCB & SERDES Analysis",
  location: "Bengaluru, India",
  email: "abhijith6360@gmail.com",
  linkedin: "https://www.linkedin.com/in/abhijith-g-mogaveer-158738227",
  github: "https://github.com/Abhi6360",
  resumeUrl: "/Abhijith-G-Mogaveer-Resume.pdf",
  experienceLabel: "~3 YEARS",
  availability: "Open to engineering conversations",
};

export const toolGroups = [
  {
    category: "Software & Platforms",
    items: [
      { name: "Siemens HyperLynx SI", kind: "EDA analysis", detail: "High-speed channel and signal-integrity analysis workflows." },
      { name: "Siemens HyperLynx PI", kind: "EDA analysis", detail: "Power-delivery network and DC distribution analysis workflows." },
      { name: "Siemens HyperLynx Thermal", kind: "EDA analysis", detail: "PCB and component temperature-distribution analysis workflows." },
      { name: "Ansys Electronics Desktop", kind: "Engineering platform", detail: "Electromagnetic modeling and analysis environment." },
      { name: "Ansys HFSS", kind: "EM analysis", detail: "3D electromagnetic field analysis for high-frequency structures." },
      { name: "Ansys SIwave", kind: "PCB / package analysis", detail: "Signal- and power-integrity analysis for electronic interconnects." },
      { name: "OrCAD Capture", kind: "Schematic capture", detail: "Schematic review and design-intent reference for analysis workflows." },
      { name: "Cadence Allegro", kind: "PCB design environment", detail: "Board-database and interconnect-structure review workflows." },
    ],
  },
  {
    category: "Models & Data",
    items: [
      { name: "IBIS", kind: "I/O buffer model", detail: "Behavioral I/O buffer model data for interface-level analysis." },
      { name: "IBIS-AMI", kind: "Algorithmic interface", detail: "Algorithmic modeling interface used in high-speed serial-link analysis." },
      { name: "S-parameters", kind: "Frequency-domain data", detail: "Network data used to inspect channel and interconnect frequency response." },
    ],
  },
  {
    category: "Analysis Methods",
    items: [
      { name: "Channel and eye analysis", kind: "Signal integrity", detail: "Review of channel behaviour, eye opening and timing-related effects." },
      { name: "Jitter and equalization review", kind: "Signal integrity", detail: "Inspection of jitter behaviour and transmitter / receiver equalization settings." },
      { name: "Impedance and reflection review", kind: "Signal integrity", detail: "Assessment of impedance continuity, discontinuities and reflected behaviour." },
      { name: "Target impedance", kind: "Power integrity", detail: "Rail-specific impedance target calculation from tolerance and load requirements." },
      { name: "Decoupling review", kind: "Power integrity", detail: "Review of capacitor selection, derating and mounting-path assumptions." },
      { name: "DC drop and current density", kind: "Power integrity", detail: "Assessment of DC distribution using rail, load and board-geometry inputs." },
      { name: "Thermal model review", kind: "Thermal analysis", detail: "Review of component thermal data, power dissipation and boundary conditions." },
      { name: "Thermal vias and copper spreading", kind: "Thermal analysis", detail: "Evaluation of practical heat-spreading and board-level thermal paths." },
      { name: "Stack-up and return-path review", kind: "PCB analysis", detail: "Review of dielectric structure, reference planes and return-path continuity." },
      { name: "Differential-pair assessment", kind: "PCB analysis", detail: "Review of pair geometry, impedance relationship and timing balance." },
    ],
  },
  {
    category: "Interfaces & Protocols",
    items: [
      { name: "PCI Express Gen3 / Gen4", kind: "High-speed serial", detail: "PCIe link and channel analysis context." },
      { name: "DDR4 / LPDDR", kind: "Memory interface", detail: "Memory-interface analysis context and model review." },
      { name: "USB 3.x", kind: "High-speed serial", detail: "USB 3.x channel and signal-quality analysis context." },
      { name: "Ethernet", kind: "Wired networking", detail: "Ethernet physical-layer analysis context." },
      { name: "QSGMII", kind: "Serial interface", detail: "Quad Serial Gigabit Media Independent Interface context." },
      { name: "JESD204C", kind: "Converter interface", detail: "High-speed serial data-converter interface context." },
      { name: "FPGA SERDES", kind: "Programmable logic", detail: "High-speed transceiver and serial-channel analysis context." },
    ],
  },
  {
    category: "Standards & Specifications",
    items: [
      { name: "IEEE 802.3 Ethernet", kind: "IEEE specification", detail: "Ethernet physical-layer requirements and interface criteria." },
      { name: "10GBASE-KR", kind: "Ethernet PHY", detail: "Backplane Ethernet link requirements and channel context." },
      { name: "PCI-SIG PCI Express", kind: "Industry specification", detail: "PCI Express interface and electrical requirements." },
      { name: "USB-IF USB 3.x", kind: "Industry specification", detail: "USB 3.x interface and electrical requirements." },
      { name: "JEDEC DDR4 / LPDDR", kind: "Industry specification", detail: "Memory-interface electrical and timing requirements." },
      { name: "JEDEC JESD204C", kind: "JEDEC standard", detail: "Serial interface standard for data converters." },
    ],
  },
];

export const expertise = [
  {
    code: "01 / SI",
    title: "Signal Integrity",
    description: "Understand the channel, preserve signal quality and evaluate electrical margins across high-speed interfaces.",
    points: ["IBIS / IBIS-AMI model review", "S-parameter interpretation", "Eye, jitter & equalization", "Impedance, reflections & crosstalk"],
    tools: ["HyperLynx SI", "Ansys HFSS", "Ansys SIwave", "IBIS-AMI"],
    color: "cyan",
    workflow: {
      inputs: ["Interface and receiver requirements", "IBIS / IBIS-AMI models and model corners", "Channel S-parameters, stack-up and interconnect data"],
      analysis: ["Model structure and parameter review", "Frequency- and time-domain channel assessment", "Eye, jitter, reflection and coupling review"],
      evaluation: ["Receiver- and protocol-specific limits", "Insertion-loss, return-loss and impedance criteria", "Eye opening, timing and noise margins"],
      outputs: ["Model-review observations", "Channel and waveform assessment", "Risk items and model / interconnect recommendations"],
    },
  },
  {
    code: "02 / PI",
    title: "Power Integrity",
    description: "Assess power-delivery behaviour across frequency and load conditions, from PDN impedance to DC distribution.",
    points: ["Target impedance", "Decoupling strategy", "Transient droop assessment", "DC drop & current density"],
    tools: ["HyperLynx PI", "PDN analysis", "DC path review", "Decoupling models"],
    color: "teal",
    workflow: {
      inputs: ["Rail voltage and tolerance", "Load-current and transient profile", "PCB copper geometry and capacitor data"],
      analysis: ["Rail-specific target-impedance calculation", "Decoupling and PDN review", "DC voltage-drop and current-density assessment"],
      evaluation: ["Impedance target over the relevant frequency range", "Allocated DC voltage-drop budget", "Component, copper and via constraints"],
      outputs: ["Target-impedance calculation notes", "Voltage-drop and current-density observations", "Decoupling and power-distribution recommendations"],
    },
  },
  {
    code: "03 / TA",
    title: "Thermal Analysis",
    description: "Connect power dissipation, material properties and boundary conditions to board-level thermal behaviour.",
    points: ["Steady-state assessment", "Component thermal models", "Hot-spot identification", "Thermal-path recommendations"],
    tools: ["HyperLynx Thermal", "Thermal models", "Via arrays", "Copper spreading"],
    color: "amber",
    workflow: {
      inputs: ["Ambient temperature and component dissipation", "Board stack-up and material properties", "Component thermal models and boundary conditions"],
      analysis: ["Board-level temperature distribution", "Component and local hot-spot review", "Thermal-path and heat-spreading assessment"],
      evaluation: ["Component operating-temperature limits", "Temperature rise and available margin", "Sensitivity to boundary-condition assumptions"],
      outputs: ["Temperature-distribution observations", "Thermal-risk summary and assumptions", "Cooling, copper and via recommendations"],
    },
  },
  {
    code: "04 / PCB",
    title: "High-Speed PCB Analysis",
    description: "Review interconnect geometry and stack-up decisions that influence high-speed signal and power performance.",
    points: ["Stack-up & impedance review", "Differential-pair assessment", "Via / reference-plane review", "Return-path continuity"],
    tools: ["OrCAD Capture", "Allegro review", "Stack-up analysis", "Constraint review"],
    color: "blue",
    workflow: {
      inputs: ["PCB stack-up and dielectric properties", "Trace / pair geometry and via details", "Reference planes and interface constraints"],
      analysis: ["Single-ended and differential-impedance review", "Propagation-delay and skew assessment", "Discontinuity and return-path screening"],
      evaluation: ["Impedance tolerance for the selected interface", "Timing, skew and electrical-length constraints", "Protocol- and stack-up-specific criteria"],
      outputs: ["Stack-up and geometry review notes", "Interconnect risk observations", "Routing and reference-path recommendations"],
    },
  },
];

export const experience = [
  {
    period: "DEC 2023 — PRESENT",
    role: "Signal Integrity & Power Integrity Engineer",
    organization: "SEPIC Technologies Pvt Ltd",
    location: "Bengaluru, India",
    type: "Professional experience",
    details: [
      "Perform SI / PI analysis of high-speed PCB designs using Siemens HyperLynx and Ansys Electronics Desktop.",
      "Review IBIS / IBIS-AMI models and S-parameters, evaluating channel and receiver-end signal behaviour.",
      "Assess propagation delay, reflections, ringing, overshoot / undershoot, crosstalk, eye diagrams and jitter-related behaviour.",
      "Perform PDN studies covering target impedance, DC voltage drop, current density and power-plane performance.",
      "Review thermal models and temperature distributions; prepare technical reports with methodology, observations and recommendations.",
      "Interpret schematics and use OrCAD Capture to support SI / PI analysis workflows.",
    ],
  },
  {
    period: "AUG 2022 — SEP 2022",
    role: "Production Intern",
    organization: "ITI Limited",
    location: "Bengaluru, India",
    type: "Internship",
    details: ["Gained exposure to R&D, PCB manufacturing, production, quality assurance, 3D printing, SMT and PCB assembly workflows."],
  },
  {
    period: "SEP 2021 — OCT 2021",
    role: "Machine Learning Engineer Intern",
    organization: "Knowledge Solution India",
    location: "Remote",
    type: "Internship",
    details: ["Contributed to a medical-insurance forecasting project using Linear Regression with Python."],
  },
];

export const education = {
  qualification: "Bachelor of Engineering",
  discipline: "Electrical and Electronics Engineering",
  institution: "Yenepoya Institute of Technology",
  period: "JUL 2019 — JUN 2023",
};

export const certifications = [
  "Google UX Design Specialization · 2023",
  "Google Data Analytics · 2023",
  "IBM Enterprise Design Thinking Practitioner · 2023",
  "User Experience Design Essentials — Adobe XD UI/UX Design · 2023",
  "Google Crash Course on Python · 2022",
  "Machine Learning with AI Using Python · 2021",
];

export const achievements = [
  { type: "TECHNICAL PUBLICATION", title: "Arduino Based Agriculture Robot Using Wi-Fi Module", detail: "IJARASEM · March 2023" },
  { type: "PROJECT EXHIBITION", title: "First Place — YENMANTHAN Project Exhibition", detail: "2023" },
];


/**
 * Organization names are disclosed as contextual references only. The portfolio
 * deliberately does not assign individual project, customer, supplier or
 * contractual relationships to these names.
 */
export const organizationReferences = [
  { name: "Bharat Electronics Limited (BEL)", context: "Context only" },
  { name: "Hindustan Aeronautics Limited (HAL)", context: "Context only" },
  { name: "Defence Research and Development Organisation (DRDO)", context: "Context only" },
  { name: "Indian Space Research Organisation (ISRO)", context: "Context only" },
  { name: "AEROWAVE", context: "Context only" },
  { name: "Vista Consoles", context: "Context only" },
  { name: "MKU", context: "Context only" },
];
