export interface SkillArea {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  details: string[];
  spanClass: string;
  layout: 'stacked' | 'split';
  imageAspectClass: string;
}

export interface CurriculumLesson {
  number: string;
  title: string;
}

export interface CurriculumModule {
  id: string;
  moduleNumber: string;
  title: string;
  focus: string;
  lessons: CurriculumLesson[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Bridal Makeup' | 'Nikkah Looks' | 'Soft Glam' | 'Party Makeup' | 'Natural Makeup' | 'Eye Makeup';
  image: string;
  aspectClass: string;
  caption: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface StudentTestimonial {
  id: string;
  name: string;
  initials: string;
  location: string;
  track: 'Beginners' | 'Homemakers' | 'Bridal & Freelance';
  moduleHighlight: string;
  quote: string;
  outcome: string;
}

export const ASSETS = {
  makeupArtistPng: '/assets/aistudio/Confident_Makeup_Artist_with_Brushes_f69f151d.png',
  luxuryCosmeticsPink: '/assets/aistudio/MP9APdgqgH1rtfYyCl4juY1JFP2htC_wUGNKxA_Ll0xKcDDgDmnarZ8lkhemMz2y9VPCFZZRE2uIds1epDJ-Jaj9gjpFD8yL2ActeQBg0hV4-yuIfYOFITcfQsh20oiKtWCl1zc7TLpKJ10aMH1itW3wg4JbeP92bP72T1ArusyEYh2Fc_glUnNSMmsjATaA_65e50d93.jfif',
  floatingCosmeticsPowder: '/assets/aistudio/8G6SO5nXAFkYoDTprNWk-LdV2nOMmfDHk0nKzgydt99pw0D4TSYH8Yq_J6pfv9JRTqnfLyrsjee-AnBsMm0u3mw8Y88Odl5pkXfiml5TNj1D1V_b9RdSJBdFjGAgPjgChi8PKjVJZpsdAz6iz2YxulERtaRsMDz629G4B4xTCDSO5dDwvwbRE6A24XlVQfw7_34d0876d.jfif',
  overheadPowderBurst: '/assets/aistudio/yR_66ieWAR8EAOgOnKtJHmVIu3d5fB9u3565R7I461vjezfzYo6agtkQ5KcfKat25TiwZLOqFu2atj9pJM0GD5oM9SgM6Sf_FzbuHikgnzxW1TOiqb1LmfybEw2TWKeAZaJ6D932UvU01SuPHuqeudMGRPRpCPKp_cU8vBMS9z68sWw5pZZ8E71xUlRxwkYA_f50f655f.jfif',
  studioVanityBrushes: '/assets/aistudio/images__5__b4eb51b2.jfif',
  moodBoard: '/assets/aistudio/Pakistani_Bridal_Beauty_Mood_Board_54e68e5e.png',
  silverEmeraldGlam: '/assets/aistudio/images__4__db347539.jfif',
  roseBackdropSoftGlam: '/assets/aistudio/images__3__4e9df0bf.jfif',
  nikkahSilverBride: '/assets/aistudio/images__2__ee413875.jfif',
  shimmerEyeBride: '/assets/aistudio/images__1__96009b00.jfif',
  artistApplyingBlush: '/assets/aistudio/images_c1a250dd.jfif',
  redBridalPortrait: '/assets/aistudio/IMG_6997-scaled_99b156b3.jpeg',
};

export const LEARNING_GOALS = [
  'Start a Freelance Makeup Career',
  'Master Personal & Everyday Makeup',
  'Bridal & Party Artistry Specialization',
  'Launch a Home Beauty Studio',
  'Complete Beginner Foundations',
] as const;

export const COUNTRY_CODES = [
  { code: '+92', label: 'PK +92' },
  { code: '+971', label: 'AE +971' },
  { code: '+966', label: 'SA +966' },
  { code: '+44', label: 'UK +44' },
  { code: '+1', label: 'US/CA +1' },
  { code: '+61', label: 'AU +61' },
  { code: '+91', label: 'IN +91' },
] as const;

export const SKILL_AREAS: SkillArea[] = [
  {
    id: 'skincare-prep',
    index: '01',
    title: 'Skincare & Skin Preparation',
    subtitle: 'Canvas Before Color',
    description:
      'Analyze skin types, hydration levels, and texture before a single brush touches the face for smooth, long-wearing makeup.',
    image: ASSETS.studioVanityBrushes,
    imageAlt: 'Makeup artist selecting a brush over organized skincare and foundation vanity',
    details: ['Skin-type diagnostics', 'Barrier hydration', 'Primer pairing'],
    spanClass: 'md:col-span-6',
    layout: 'stacked',
    imageAspectClass: 'aspect-[16/10]',
  },
  {
    id: 'base-color-theory',
    index: '02',
    title: 'Base Application & Color Theory',
    subtitle: 'Seamless Complexion',
    description:
      'Match undertones accurately, neutralize hyperpigmentation with color correction, and build natural skin-like coverage.',
    image: ASSETS.floatingCosmeticsPowder,
    imageAlt: 'Floating luxury foundation bottle, setting powder jars, cream blush, and lip color',
    details: ['Undertone matching', 'Color correction', 'Powder setting'],
    spanClass: 'md:col-span-6',
    layout: 'stacked',
    imageAspectClass: 'aspect-[16/10]',
  },
  {
    id: 'bridal-party-soft-glam',
    index: '03',
    title: 'Bridal, Party & Soft Glam',
    subtitle: 'Signature South Asian Looks',
    description:
      'Master balanced looks from radiant Nikkah softness to classic crimson bridal elegance and evening party glam.',
    image: ASSETS.redBridalPortrait,
    imageAlt: 'Traditional Pakistani bride in crimson and gold jewelry with luminous makeup',
    details: ['Bridal longevity', 'Soft glam balance', 'Lip definition'],
    spanClass: 'md:col-span-6',
    layout: 'split',
    imageAspectClass: 'aspect-[3/4]',
  },
  {
    id: 'eye-makeup-blending',
    index: '04',
    title: 'Eye Makeup & Blending',
    subtitle: 'Precision & Depth',
    description:
      'Work confidently across different eye shapes with seamless gradient blending, crisp liner control, and structured brows.',
    image: ASSETS.shimmerEyeBride,
    imageAlt: 'Close-up of soft shimmer eye makeup blending and lashes',
    details: ['Eye shape mapping', 'Gradient blending', 'Brow framing'],
    spanClass: 'md:col-span-6',
    layout: 'split',
    imageAspectClass: 'aspect-[3/4]',
  },
  {
    id: 'hygiene-consultation',
    index: '05',
    title: 'Hygiene & Client Consultation',
    subtitle: 'Professional Standards',
    description:
      'Build client trust through disciplined brush sanitization, clean kit habits, and thoughtful requirement consultations.',
    image: ASSETS.artistApplyingBlush,
    imageAlt: 'Makeup artist applying blush carefully to bridal client',
    details: ['Tool sanitation', 'Kit hygiene', 'Client intake'],
    spanClass: 'md:col-span-6',
    layout: 'split',
    imageAspectClass: 'aspect-[3/4]',
  },
  {
    id: 'freelancing-home-studio',
    index: '06',
    title: 'Freelancing & Home Studio Basics',
    subtitle: 'Portfolio & Practice',
    description:
      'Photograph finished looks thoughtfully, organize an authentic portfolio, and prepare the essentials for home-studio work.',
    image: ASSETS.silverEmeraldGlam,
    imageAlt: 'Makeup look presentation with lighting and styling',
    details: ['Lighting & framing', 'Portfolio curation', 'Studio setup'],
    spanClass: 'md:col-span-6',
    layout: 'split',
    imageAspectClass: 'aspect-[3/4]',
  },
];

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'module-01',
    moduleNumber: 'Module 01',
    title: 'Beauty Foundations',
    focus: 'Skin literacy, skincare essentials, and pre-makeup preparation.',
    lessons: [
      { number: '01', title: 'Introduction to Beauty & Makeup' },
      { number: '02', title: 'Understanding Skin Types' },
      { number: '03', title: 'Skincare Essentials' },
      { number: '04', title: 'Skin Preparation Before Makeup' },
    ],
  },
  {
    id: 'module-02',
    moduleNumber: 'Module 02',
    title: 'Base & Complexion',
    focus: 'Product knowledge, shade selection, correction, and seamless finishing.',
    lessons: [
      { number: '05', title: 'Understanding Makeup Products' },
      { number: '06', title: 'Foundation Selection' },
      { number: '07', title: 'Foundation Application' },
      { number: '08', title: 'Concealer & Color Correction' },
      { number: '09', title: 'Setting Powder & Base Finishing' },
    ],
  },
  {
    id: 'module-03',
    moduleNumber: 'Module 03',
    title: 'Eyes & Brows',
    focus: 'Eye anatomy, transition blending, liner discipline, and brow structure.',
    lessons: [
      { number: '10', title: 'Understanding Eye Shapes' },
      { number: '11', title: 'Eyeshadow Basics' },
      { number: '12', title: 'Blending Techniques' },
      { number: '13', title: 'Eyeliner & Mascara' },
      { number: '14', title: 'Eyebrow Shaping & Definition' },
    ],
  },
  {
    id: 'module-04',
    moduleNumber: 'Module 04',
    title: 'Makeup Looks',
    focus: 'Complete signature looks from daily wear to bridal artistry.',
    lessons: [
      { number: '15', title: 'Natural Everyday Makeup' },
      { number: '16', title: 'Soft Glam Makeup' },
      { number: '17', title: 'Party Makeup' },
      { number: '18', title: 'Bridal Makeup Fundamentals' },
      { number: '19', title: 'Lip Makeup & Finishing' },
      { number: '20', title: 'Complete Makeup Look Practice' },
    ],
  },
  {
    id: 'module-05',
    moduleNumber: 'Module 05',
    title: 'Professional Practice',
    focus: 'Sanitation protocols, brush maintenance, and client communication.',
    lessons: [
      { number: '21', title: 'Makeup Hygiene & Sanitation' },
      { number: '22', title: 'Makeup Tools & Brush Care' },
      { number: '23', title: 'Client Consultation' },
      { number: '24', title: 'Understanding Client Requirements' },
    ],
  },
  {
    id: 'module-06',
    moduleNumber: 'Module 06',
    title: 'Career & Final Practice',
    focus: 'Portfolio presentation, home studio readiness, and final completion.',
    lessons: [
      { number: '25', title: 'Makeup Photography & Presentation' },
      { number: '26', title: 'Building a Makeup Portfolio' },
      { number: '27', title: 'Freelancing & Home Studio Basics' },
      { number: '28', title: 'Final Practice & Course Completion' },
    ],
  },
];

export const AUDIENCE_SEGMENTS = [
  {
    title: 'Beginners',
    subtitle: 'Starting From Zero',
    description:
      'Step-by-step guidance that explains tools, skin prep, and foundational techniques clearly without assuming prior experience.',
    image: ASSETS.roseBackdropSoftGlam,
  },
  {
    title: 'Homemakers',
    subtitle: 'Learn On Your Schedule',
    description:
      'Flexible online classes you can follow from home, turning personal creativity into a practical, self-paced skill.',
    image: ASSETS.nikkahSilverBride,
  },
  {
    title: 'Aspiring Makeup Artists',
    subtitle: 'Build Real Technique',
    description:
      'Move beyond random tutorials with structured complexion, eye, hygiene, and client consultation workflows.',
    image: ASSETS.artistApplyingBlush,
  },
  {
    title: 'Beauty Enthusiasts',
    subtitle: 'Refine Every Detail',
    description:
      'Master undertone matching, blending transitions, and occasion-ready looks with professional discipline.',
    image: ASSETS.silverEmeraldGlam,
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p-1',
    title: 'Crimson Heritage Bridal',
    category: 'Bridal Makeup',
    image: ASSETS.redBridalPortrait,
    aspectClass: 'aspect-[3/4]',
    caption: 'Warm golden-bronze lid with luminous skin and classic crimson pairing.',
  },
  {
    id: 'p-2',
    title: 'Ivory & Emerald Nikkah',
    category: 'Nikkah Looks',
    image: ASSETS.nikkahSilverBride,
    aspectClass: 'aspect-[4/5]',
    caption: 'Soft rosy cheek flush, sculpted brow, and delicate matte-rose lip.',
  },
  {
    id: 'p-3',
    title: 'Rosewood Soft Glam',
    category: 'Soft Glam',
    image: ASSETS.roseBackdropSoftGlam,
    aspectClass: 'aspect-[3/4]',
    caption: 'Seamless smoked wing, satin complexion, and glossy berry-nude finish.',
  },
  {
    id: 'p-4',
    title: 'Champagne Evening Party',
    category: 'Party Makeup',
    image: ASSETS.silverEmeraldGlam,
    aspectClass: 'aspect-[4/5]',
    caption: 'Radiant dewy highlight balanced with defined lashes and peach-rose tones.',
  },
  {
    id: 'p-5',
    title: 'Petal Shimmer Eye Study',
    category: 'Eye Makeup',
    image: ASSETS.shimmerEyeBride,
    aspectClass: 'aspect-[3/4]',
    caption: 'Diffused rose-quartz shimmer gradient paired with feathered lashes.',
  },
  {
    id: 'p-6',
    title: 'Studio Cheek & Base Blending',
    category: 'Natural Makeup',
    image: ASSETS.artistApplyingBlush,
    aspectClass: 'aspect-[4/5]',
    caption: 'Balanced skin texture and lifted blush placement in studio light.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do I need previous makeup experience?',
    answer:
      'No prior experience is required. Module 01 begins with beauty foundations, skin types, and tool fundamentals before gradually progressing to complexion work, eyes, bridal fundamentals, and professional practice.',
  },
  {
    id: 'faq-2',
    question: 'How are the classes delivered?',
    answer:
      'OUJ delivers 28 structured online lessons designed for practical, step-by-step viewing from home. Once you submit your enrollment inquiry, our team shares the complete class access and schedule details directly with you.',
  },
  {
    id: 'faq-3',
    question: 'Is the course online?',
    answer:
      'Yes. OUJ — Online Beautician Academy is designed for 100% online learning from home, making it accessible for beginners, homemakers, and aspiring artists across Pakistan and abroad.',
  },
  {
    id: 'faq-4',
    question: 'What payment methods are available?',
    answer:
      'Accepted payment channels and installment or transfer instructions are shared directly by the OUJ admissions team after you submit your enrollment inquiry so you receive verified, up-to-date account details.',
  },
  {
    id: 'faq-5',
    question: 'How does certificate eligibility work?',
    answer:
      'Students who enroll and complete the applicable course requirements and practical assignments become eligible for the OUJ completion certificate according to academy completion criteria.',
  },
  {
    id: 'faq-6',
    question: 'What products do I need?',
    answer:
      'You do not need an expensive luxury kit on day one. The course includes a practical brush and product checklist so you can begin with essential, budget-conscious tools and build thoughtfully.',
  },
  {
    id: 'faq-7',
    question: 'How can I contact OUJ?',
    answer:
      'Submit your details in the enrollment form above or reach out via the official OUJ WhatsApp and email details listed in the footer. Our team responds directly to enrollment and syllabus questions.',
  },
];

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    id: 't-1',
    name: 'Ayesha Siddiqui',
    initials: 'AS',
    location: 'Lahore',
    track: 'Beginners',
    moduleHighlight: 'Module 02 · Base & Complexion',
    quote:
      'Before OUJ, every foundation I tried turned grey within an hour. Learning skin prep and color correction in Module 02 completely changed how my base sits.',
    outcome: 'Confidently matches South Asian undertones for family & studio looks',
  },
  {
    id: 't-2',
    name: 'Mahnoor Tariq',
    initials: 'MT',
    location: 'Karachi',
    track: 'Homemakers',
    moduleHighlight: 'Module 04 · Soft Glam & Nikkah',
    quote:
      'I wanted proper salon training without leaving my kids for hours every day. Watching one focused lesson each evening let me practice calmly at home.',
    outcome: 'Built a weekend home-studio routine around family hours',
  },
  {
    id: 't-3',
    name: 'Zoya Rehman',
    initials: 'ZR',
    location: 'Islamabad',
    track: 'Bridal & Freelance',
    moduleHighlight: 'Module 06 · Portfolio & Client Care',
    quote:
      'Random online videos never explained hygiene or bridal longevity. Having all 28 classes in sequence gave me a clear checklist before taking my first paid client.',
    outcome: 'Organized a clean bridal kit & beginner freelance portfolio',
  },
  {
    id: 't-4',
    name: 'Hira Mansoor',
    initials: 'HM',
    location: 'Rawalpindi',
    track: 'Beginners',
    moduleHighlight: 'Module 03 · Eyes & Brows',
    quote:
      'I always struggled with hooded-eye blending and harsh eyeliner edges. The brush-control drills made soft transition shades feel intuitive in two weeks.',
    outcome: 'Masters diffused soft-glam eyes and balanced brow framing',
  },
  {
    id: 't-5',
    name: 'Sana Farooq',
    initials: 'SF',
    location: 'Faisalabad',
    track: 'Homemakers',
    moduleHighlight: 'Module 01 · Beauty Foundations',
    quote:
      'The budget-conscious brush list saved me from buying expensive products I did not need. Everything taught feels realistic, respectful, and easy to follow.',
    outcome: 'Assembled an essential 10-piece kit without overspending',
  },
  {
    id: 't-6',
    name: 'Nida Kamran',
    initials: 'NK',
    location: 'Dubai (Overseas PK)',
    track: 'Bridal & Freelance',
    moduleHighlight: 'Module 04 & 05 · Bridal & Consultation',
    quote:
      'Living abroad made it hard to find authentic Pakistani Nikkah and Baraat aesthetics taught properly. OUJ bridged traditional artistry with modern sanitation standards.',
    outcome: 'Prepared signature Nikkah and festive glam packages from home',
  },
];

