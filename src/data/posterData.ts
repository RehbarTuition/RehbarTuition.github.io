export interface SubjectItem {
  id: string;
  number: string;
  name: string;
  classes: string;
  summary: string;
  focusAreas: string[];
}

export interface FeeTier {
  id: string;
  label: string;
  monthlyFee: number;
  gradeSpan: string;
  focusNote: string;
}

export interface TeacherProfile {
  id: string;
  initials: string;
  name: string;
  qualification: string;
  discipline: string;
  description: string;
}

export interface EthosPrinciple {
  number: string;
  headline: string;
  subline: string;
}

export const CENTRE_INFO = {
  name: 'Rehbar Tuition Centre',
  tagline: 'Learn · Practice · Excel',
  heroMotto: 'Better Students Build a Brighter Future',
  closingMotto: 'Your Future is in Your Hands',
  startDate: '15th December',
  admissionStatus: 'Admission Open',
  venue: 'Near Musharaf Majeed Batt Shop',
  phones: ['8082000882', '8803141622'] as const,
  posterImagePath: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-06_at_9.22.23_PM_18e01888.jpeg`,
} as const;

export const SUBJECTS: SubjectItem[] = [
  {
    id: 'maths',
    number: '01',
    name: 'Maths',
    classes: 'Classes 1st – 9th',
    summary:
      'Structured problem-solving that turns core arithmetic, geometry, and algebra into reliable everyday habits.',
    focusAreas: ['Foundational arithmetic & mental calculation', 'Step-by-step algebra & geometry proofs', 'Weekly written practice drills'],
  },
  {
    id: 'english',
    number: '02',
    name: 'English',
    classes: 'Classes 1st – 9th',
    summary:
      'Clear grammar instruction, close reading, and disciplined writing practice tailored to school board expectations.',
    focusAreas: ['Grammar rules & sentence construction', 'Reading comprehension & vocabulary', 'Essay, letter, and exam answer writing'],
  },
  {
    id: 'urdu',
    number: '03',
    name: 'Urdu',
    classes: 'Classes 1st – 9th',
    summary:
      'Dedicated language and literature coaching guided by postgraduate Urdu faculty, strengthening both script and expression.',
    focusAreas: ['Nastaliq reading & handwriting fluency', 'Qawaid (grammar) & prose comprehension', 'Poetry analysis & structured composition'],
  },
  {
    id: 'science',
    number: '04',
    name: 'Science',
    classes: 'Classes 1st – 9th',
    summary:
      'Concept-first teaching across physics, chemistry, and biology with clear diagrams, definitions, and numericals.',
    focusAreas: ['Concept clarity over rote memorization', 'Labeled diagrams & scientific terminology', 'Chapter-wise test preparation'],
  },
  {
    id: 'geography',
    number: '05',
    name: 'Geography',
    classes: 'Classes 1st – 9th',
    summary:
      'Spatial understanding of landscapes, climate systems, and regional maps built for confident classroom performance.',
    focusAreas: ['Map reading & geographical coordinates', 'Physical features, rivers, and climate', 'Concise long-answer structuring'],
  },
];

export const FEE_TIERS: FeeTier[] = [
  {
    id: 'class-1-2',
    label: '1 & 2 Class',
    monthlyFee: 600,
    gradeSpan: 'Primary Foundation',
    focusNote: 'Reading, writing, and core number sense',
  },
  {
    id: 'class-3-4',
    label: '3 & 4 Class',
    monthlyFee: 800,
    gradeSpan: 'Upper Primary',
    focusNote: 'Daily homework discipline & fundamentals',
  },
  {
    id: 'class-5',
    label: '5th Class',
    monthlyFee: 1000,
    gradeSpan: 'Primary Transition',
    focusNote: 'Concept strengthening across all 5 subjects',
  },
  {
    id: 'class-6-7',
    label: '6th & 7th Class',
    monthlyFee: 1200,
    gradeSpan: 'Middle School',
    focusNote: 'Analytical science, maths & writing fluency',
  },
  {
    id: 'class-8',
    label: '8th Class',
    monthlyFee: 1400,
    gradeSpan: 'Pre-Secondary',
    focusNote: 'Board-aligned chapter tests & revision',
  },
  {
    id: 'class-9',
    label: '9th Class',
    monthlyFee: 1500,
    gradeSpan: 'Secondary',
    focusNote: 'Intensive exam readiness & full syllabus mastery',
  },
];

export const TEACHERS: TeacherProfile[] = [
  {
    id: 'aqib',
    initials: 'AR',
    name: 'Mohd Aqib Rather',
    qualification: 'B.Tech',
    discipline: 'Mathematics & Science',
    description:
      'Brings engineering rigor and patient, step-by-step explanations so students understand the logic behind every formula and experiment.',
  },
  {
    id: 'musharaf',
    initials: 'MM',
    name: 'Musharaf Majeed',
    qualification: 'M.A Urdu',
    discipline: 'Urdu, English & Geography',
    description:
      'Postgraduate educator focused on language precision, articulate answer writing, and steady daily study habits for every learner.',
  },
];

export const ETHOS_PRINCIPLES: EthosPrinciple[] = [
  {
    number: '01',
    headline: 'Set Your Goals',
    subline: 'Big or Small',
  },
  {
    number: '02',
    headline: 'Be Consistent',
    subline: 'Every Day',
  },
  {
    number: '03',
    headline: 'Believe in Yourself',
    subline: 'You Can Do It',
  },
  {
    number: '04',
    headline: 'Hard Work',
    subline: 'Always Pays Off',
  },
  {
    number: '05',
    headline: 'Keep Going',
    subline: "You're Closer Than You Think",
  },
  {
    number: '06',
    headline: 'Success is a Journey',
    subline: 'Not a Destination',
  },
];
