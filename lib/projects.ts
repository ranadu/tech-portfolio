export type Category =
  | "Full-Stack & AI"
  | "Robotics & Vision"
  | "Embedded & Systems"
  | "Aerospace Engineering";

export const CATEGORIES: Category[] = [
  "Full-Stack & AI",
  "Robotics & Vision",
  "Embedded & Systems",
  "Aerospace Engineering",
];

// Short slug per category, used to key the accent color in CSS.
export const CAT_SLUG: Record<Category, string> = {
  "Full-Stack & AI": "fs",
  "Robotics & Vision": "rv",
  "Embedded & Systems": "es",
  "Aerospace Engineering": "ae",
};

export type Project = {
  slug: string;
  title: string;
  category: Category;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
};

const GH = "https://github.com/ranadu";

export const projects: Project[] = [
  {
    slug: "gymplate",
    title: "GymPlate",
    category: "Full-Stack & AI",
    tagline: "AI meal planning app with macro tracking and payments.",
    description:
      "A cross-platform fitness nutrition app that generates personalized meal plans from a user's goals, body stats, cuisine preferences, and gym schedule. Recipes are produced by the Claude API and grounded in calculated macro targets.",
    highlights: [
      "Flutter client shipping to iOS, Android, and web from one codebase",
      "Node/Express API with Supabase Postgres and row-level security",
      "Stripe integration for subscription monetization",
      "Claude API generates authentic, cuisine-aware recipes",
    ],
    stack: ["Flutter", "Node.js", "Express", "Supabase", "Claude API", "Stripe"],
    github: `${GH}/gymplate`,
    featured: true,
  },
  {
    slug: "skypulse-ai",
    title: "SkyPulse AI",
    category: "Full-Stack & AI",
    tagline: "Aircraft predictive maintenance dashboard.",
    description:
      "A full-stack proof-of-concept for fleet predictive maintenance. It scores subsystem health from simulated telemetry, raises severity-classified alerts, and ranks maintenance actions with FMEA-style Risk Priority Numbers. Every formula is documented and unit-tested live in the browser.",
    highlights: [
      "Fleet dashboard tracking 8 aircraft across 6 subsystems",
      "Reliability scoring plus FMEA risk-priority ranking",
      "24-hour telemetry charts with Recharts",
      "In-browser calculation validation suite",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Recharts"],
    github: `${GH}/SkyPulseAI`,
    featured: true,
  },
  {
    slug: "ai-chatbot",
    title: "AI Chatbot",
    category: "Full-Stack & AI",
    tagline: "Full-stack conversational assistant with persistent memory.",
    description:
      "A full-stack chatbot with a React front end and a FastAPI back end. Conversations persist across sessions, so the assistant retains context and history rather than starting fresh each time.",
    highlights: [
      "React front end talking to a typed FastAPI service",
      "Persistent conversation memory across sessions",
      "Clean client/server separation over a REST API",
    ],
    stack: ["React", "TypeScript", "FastAPI", "Python"],
    github: `${GH}/AI-chatbot`,
  },
  {
    slug: "signaldesk",
    title: "SignalDesk",
    category: "Full-Stack & AI",
    tagline: "Incident tracking and triage dashboard.",
    description:
      "An incident management dashboard for logging, filtering, and triaging operational events by status and severity. Server components query Postgres through Prisma, with search and filters resolved server-side.",
    highlights: [
      "Next.js App Router with server components and server actions",
      "Prisma ORM over a relational schema",
      "Server-side search, status, and severity filtering",
      "Severity and status analytics rendered with Recharts",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "Recharts"],
    github: `${GH}/signaldesk`,
  },
  {
    slug: "ai-movie-studio",
    title: "Neon Noir Studio",
    category: "Full-Stack & AI",
    tagline: "AI film pre-production pipeline.",
    description:
      "An AI production studio that takes a single idea through director, screenwriter, and character-design stages. It generates loglines, three-act structure, scene breakdowns, and a consistent cast, with user-supplied API keys stored encrypted.",
    highlights: [
      "Next.js 15 App Router with React Server Components",
      "Supabase Postgres, Auth, and Storage with RLS",
      "Claude primary with an OpenAI fallback path",
      "Encrypted per-user API key management",
    ],
    stack: ["Next.js 15", "TypeScript", "Supabase", "Claude API", "Tailwind CSS"],
    github: `${GH}/ai-movie-studio`,
  },
  {
    slug: "aeropath",
    title: "AeroPath",
    category: "Full-Stack & AI",
    tagline: "Interactive aerospace curriculum roadmap.",
    description:
      "A content-rich roadmap that maps an entire aerospace engineering program, 27 courses across six semesters, with prerequisite chains, plain-English course breakdowns, and a careers view linking skills back to coursework.",
    highlights: [
      "27 courses color-coded by discipline with prerequisite graph",
      "Toggle between General Aerospace and Avionics streams",
      "Careers page mapping skill clusters to courses",
      "Static, data-driven content in plain JS modules",
    ],
    stack: ["React", "Vite", "Tailwind CSS v4", "React Router"],
    github: `${GH}/AeroPath`,
  },
  {
    slug: "project-aura",
    title: "Project AURA",
    category: "Robotics & Vision",
    tagline: "Expressive desktop companion robot.",
    description:
      "A modular companion-robot platform built in stages. The current build renders an animated, emotive face, detects and localizes people with the webcam, and recognizes enrolled individuals by name. Enrollment stores only local face embeddings, never photos.",
    highlights: [
      "Animated face engine with 7 switchable emotion states",
      "Real-time webcam face detection and localization",
      "Face recognition using locally stored embeddings",
      "Privacy-first design with a documented staged roadmap",
    ],
    stack: ["Python", "OpenCV", "pygame", "Computer Vision"],
    github: `${GH}/project-AURA`,
    featured: true,
  },
  {
    slug: "autonomous-robotic-systems",
    title: "Autonomous Robotic Systems",
    category: "Robotics & Vision",
    tagline: "Manipulation, perception, and navigation in simulation.",
    description:
      "A reproducible simulation rebuild of four space-robotics projects: actuator calibration, AprilTag pose estimation, autonomous sorting, a planar drawing manipulator, and vision-guided rover navigation. Presented honestly as a reconstruction of the original hardware course.",
    highlights: [
      "Two-link inverse kinematics with Cartesian interpolation",
      "Occupancy grid with A* and potential-field path comparison",
      "AprilTag pose-estimation error modeling",
      "Closed-loop differential-drive waypoint tracking",
    ],
    stack: ["Python", "NumPy", "Robotics", "Path Planning"],
    github: `${GH}/autonomous-robotic-systems`,
  },
  {
    slug: "imu-attitude-estimator",
    title: "IMU Attitude Estimator",
    category: "Embedded & Systems",
    tagline: "Kalman filter attitude estimation on embedded hardware.",
    description:
      "Real-time roll and pitch estimation on an MPU-6050, fusing accelerometer and gyroscope data with a 2-state Kalman filter that also estimates gyro bias. Written in embedded C with a register-level I2C driver and validated against a Python simulation.",
    highlights: [
      "0.30 degree RMS error, beating the complementary filter",
      "Estimates gyro bias online, no factory calibration needed",
      "Register-level MPU-6050 driver, no external libraries",
      "Runs on Arduino and STM32, validated in simulation",
    ],
    stack: ["Embedded C", "Kalman Filter", "Arduino", "STM32", "Python"],
    github: `${GH}/imu-attitude-estimator`,
    featured: true,
  },
  {
    slug: "can-avionics-bus",
    title: "CAN Avionics Bus",
    category: "Embedded & Systems",
    tagline: "Distributed avionics network over simulated CAN.",
    description:
      "A software-simulated avionics network where five concurrent nodes exchange sensor data over a virtual 1 Mbit/s CAN bus. It models priority arbitration by message ID, a formal DBC message database, and heartbeat-based fault monitoring.",
    highlights: [
      "Five concurrent producer/consumer/supervisor nodes",
      "ID-based priority arbitration for safety messages",
      "Formal DBC message database",
      "Heartbeat fault detection with prioritized alerts",
    ],
    stack: ["Python", "CAN Bus", "Concurrency", "DBC"],
    github: `${GH}/can-avionics-bus`,
  },
  {
    slug: "plc-conveyor-control",
    title: "PLC Conveyor Control",
    category: "Embedded & Systems",
    tagline: "Industrial conveyor control with safety interlocks.",
    description:
      "A conveyor control program written to industrial PLC conventions, with a documented I/O map, start/stop/reset logic, and a Category 0 emergency stop. Includes a Python simulation and generated timing diagrams for verification.",
    highlights: [
      "Full I/O map with tagged addresses and signal types",
      "Category 0 hardwired emergency-stop handling",
      "Fault latching with indicator lamps and reset logic",
      "Python simulation with timing-diagram output",
    ],
    stack: ["PLC", "Ladder Logic", "Python", "Industrial Control"],
    github: `${GH}/plc-conveyor-control`,
  },
  {
    slug: "aerospace-portfolio",
    title: "Aerospace Portfolio Site",
    category: "Aerospace Engineering",
    tagline: "Deployed aerospace engineering portfolio.",
    description:
      "A live, deployed portfolio presenting aerospace engineering work, built with TypeScript and shipped to Vercel.",
    highlights: [
      "Live production deployment on Vercel",
      "TypeScript component architecture",
      "Responsive, content-driven layout",
    ],
    stack: ["TypeScript", "React", "Vercel"],
    github: `${GH}/aerospace-portfolio`,
    demo: "https://aerospace-portfolio-iota.vercel.app/",
  },
  {
    slug: "wing-box-structural-design",
    title: "Wing Box Structural Design",
    category: "Aerospace Engineering",
    tagline: "Conceptual wing structure sizing and load-path analysis.",
    description:
      "A conceptual structural design of an aircraft wing box and landing gear, focused on load-path reasoning and cross-section sizing at the pre-FEA stage. Includes a full LaTeX report, CAD/STEP exports, and worked hand calculations.",
    highlights: [
      "Root bending moment and bending-stress hand calculations",
      "Skin sizing to an 11% margin against Al 2024-T3 yield",
      "Two-spar closed-section design with documented trade-offs",
      "CAD and STEP exports with a parametric STL generator",
    ],
    stack: ["Structural Analysis", "CAD", "Python", "LaTeX"],
    github: `${GH}/wing-box-structural-design`,
  },
  {
    slug: "supersonic-propulsion-design",
    title: "Supersonic Propulsion Design",
    category: "Aerospace Engineering",
    tagline: "Mach 3.2 turbojet cycle and inlet trade study.",
    description:
      "A supersonic inlet design and turbojet cycle trade study for Mach 3.2 flight, implemented in MATLAB. Covers inlet geometry, thermodynamic cycle analysis, and performance trades across the operating envelope.",
    highlights: [
      "Supersonic inlet design and shock analysis",
      "Turbojet thermodynamic cycle modeling",
      "Performance trade study across the flight envelope",
      "Documented results with diagrams and reports",
    ],
    stack: ["MATLAB", "Propulsion", "Thermodynamics"],
    github: `${GH}/SupersonicPropulsionDesign`,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const uniqueStack = [...new Set(projects.flatMap((p) => p.stack))];

export function projectsByCategory(category: Category): Project[] {
  return projects.filter((p) => p.category === category);
}
