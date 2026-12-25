export const STUDY_MISSION_URL = 'https://mission-quiz.vercel.app/';

export const PROJECT_ASSETS = {
  logo: '/src/assets/images/faes_project_logo_1798212946475.jpg',
  heroBanner: '/src/assets/images/hero_science_showcase_1798215198549.jpg',
  exhibitionHall: '/src/assets/images/exhibition_hero_lab_1798212949827.jpg',
  studentActivities: '/src/assets/images/student_learning_activities_1798215198797.jpg',
  solarModel: '/src/assets/images/exhibition_solar_model_1798212947145.jpg',
  plantMicroscopy: '/src/assets/images/exhibition_plant_microscopy_1798212950164.jpg',
  roboticsCircuit: '/src/assets/images/exhibition_robotics_circuit_1798212949008.jpg',
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Study Mission', href: '#study-mission' },
  { label: 'About Us', href: '#about' },
  { label: 'Project Features', href: '#features' },
  { label: 'Science Exhibition', href: '#exhibition' },
  { label: 'Contact Us', href: '#contact' },
];

export type FeatureIconName = 'laptop' | 'quiz' | 'flask' | 'book' | 'lightbulb';

export interface ProjectFeature {
  id: string;
  number: string;
  icon: FeatureIconName;
  title: string;
  subtitle: string;
  description: string;
  highlight?: boolean;
}

export const PROJECT_FEATURES: ProjectFeature[] = [
  {
    id: 'digital-learning',
    number: '01',
    icon: 'laptop',
    title: 'Digital Learning',
    subtitle: 'Online Study Companion',
    description:
      'Accessible web-based lessons and organized study pathways that help students review core science concepts from school or home on any device.',
    highlight: true,
  },
  {
    id: 'interactive-quizzes',
    number: '02',
    icon: 'quiz',
    title: 'Interactive Quizzes',
    subtitle: 'Powered by Study Mission',
    description:
      'Self-paced practice quizzes with clear questions and immediate feedback designed to strengthen recall and exam readiness without signups.',
    highlight: true,
  },
  {
    id: 'science-projects',
    number: '03',
    icon: 'flask',
    title: 'Science Projects',
    subtitle: 'Working Models & Displays',
    description:
      'Practical demonstrations covering renewable solar energy, microscopy, and electrical circuits that bring textbook theory into view.',
  },
  {
    id: 'educational-activities',
    number: '04',
    icon: 'book',
    title: 'Educational Activities',
    subtitle: 'Guided Classroom Inquiry',
    description:
      'Structured observation sheets, collaborative lab workshops, and step-by-step exercises that make scientific exploration approachable.',
  },
  {
    id: 'student-innovation',
    number: '05',
    icon: 'lightbulb',
    title: 'Student Innovation',
    subtitle: 'Creative Problem Solving',
    description:
      'Encouraging young learners to question everyday challenges, build prototypes, document findings, and present ideas with confidence.',
  },
];

export type ExhibitCategory = 'All' | 'Energy & Physics' | 'Life Science' | 'Workshops';

export interface ExhibitionItem {
  id: string;
  title: string;
  category: Exclude<ExhibitCategory, 'All'>;
  gradeLevel: string;
  image: string;
  summary: string;
  objective: string;
  materials: string[];
  observation: string;
}

export const EXHIBITION_ITEMS: ExhibitionItem[] = [
  {
    id: 'solar-water-purifier',
    title: 'Solar-Powered Water Filtration Unit',
    category: 'Energy & Physics',
    gradeLevel: 'Grades 8–10',
    image: PROJECT_ASSETS.solarModel,
    summary:
      'A miniature solar array powering a low-voltage pump that circulates water through gravel, sand, and activated charcoal layers.',
    objective:
      'Demonstrate how renewable solar energy can run multi-stage physical filtration without relying on external electricity.',
    materials: [
      '4 miniature 6V solar panels wired on a tilted stand',
      'Submersible DC micro-pump with clear silicone tubing',
      'Dual transparent tanks for unfiltered and filtered water',
      'Layered gravel, fine sand, and activated charcoal media',
    ],
    observation:
      'Under steady daylight, cloudiness in the water drops noticeably after cycling through the charcoal layer while flow remains continuous.',
  },
  {
    id: 'botanical-microscopy',
    title: 'Leaf Structure & Stomata Microscopy',
    category: 'Life Science',
    gradeLevel: 'Grades 7–9',
    image: PROJECT_ASSETS.plantMicroscopy,
    summary:
      'Wet-mount slide studies comparing leaf venation, cell walls, and stomata density across sunlight and shade plants.',
    objective:
      'Examine how different plants adapt microscopic leaf anatomy to balance photosynthesis and water conservation.',
    materials: [
      'Compound optical microscope (40x to 400x)',
      'Fresh indoor and outdoor botanical leaf samples',
      'Glass slides, cover slips, forceps, and droppers',
      'Observation notebook for sketches and notes',
    ],
    observation:
      'Sunlight-exposed leaves show smaller, more densely spaced stomata compared with leaves gathered from shaded environments.',
  },
  {
    id: 'electromagnetic-coil-lab',
    title: 'Microcontroller & Induction Coil Bench',
    category: 'Energy & Physics',
    gradeLevel: 'Grades 9–12',
    image: PROJECT_ASSETS.roboticsCircuit,
    summary:
      'A solderless breadboard pairing a compact microcontroller with a copper coil to explore pulsed electromagnetic induction.',
    objective:
      'Demonstrate electromagnetic induction and safe low-current circuit switching using standard classroom electronics.',
    materials: [
      'USB microcontroller mounted on a full-size breadboard',
      'Hand-wound enameled copper inductor coil',
      'Resistors, capacitor, and indicator LED',
      'Color-coded jumper wires and multimeter probes',
    ],
    observation:
      'Changing the signal interval alters the measured voltage pulse across the coil terminals and shifts the LED response visibly.',
  },
  {
    id: 'collaborative-lab-activities',
    title: 'Collaborative Student Lab Workshop',
    category: 'Workshops',
    gradeLevel: 'All Grades',
    image: PROJECT_ASSETS.studentActivities,
    summary:
      'Small-group sessions where students rotate between microscopy, basic circuit assembly, and structured lab journal documentation.',
    objective:
      'Build teamwork, careful measurement habits, and clear verbal explanation skills ahead of the school science exhibition.',
    materials: [
      'Shared classroom microscopes and prepared slide trays',
      'Introductory breadboard and battery learning kits',
      'Printed observation notebooks and metric rulers',
    ],
    observation:
      'Students working in small rotating groups complete experimental logs more accurately and share observations with greater confidence.',
  },
];

export interface LearningActivity {
  number: string;
  title: string;
  description: string;
}

export const LEARNING_ACTIVITIES: LearningActivity[] = [
  {
    number: '01',
    title: 'Live Model Demonstrations',
    description:
      'Students walk visitors through how each apparatus works, explaining the scientific principle, setup steps, and observed outcome.',
  },
  {
    number: '02',
    title: 'Observation & Sketch Journals',
    description:
      'Hands-on stations pair physical specimens with guided recording sheets so learners practice systematic note taking.',
  },
  {
    number: '03',
    title: 'Digital Quiz Follow-Up',
    description:
      'After exploring exhibition booths, students can open Study Mission to test key concepts through interactive topic quizzes.',
  },
];

export interface ContactDetails {
  schoolName: string;
  coordinatorName: string;
  email: string;
  phone: string;
  address: string;
  officeHours: string;
  note: string;
}

// Intentionally empty by default — no invented phone numbers or email addresses.
export const EMPTY_CONTACT_DETAILS: ContactDetails = {
  schoolName: '',
  coordinatorName: '',
  email: '',
  phone: '',
  address: '',
  officeHours: '',
  note: '',
};
