export interface TimelineMilestone {
  id: string;
  month: string;
  shortMonth: string;
  quote: string;
  reality: string;
  progressPercent: number;
}

export const YEAR_TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'jan',
    month: 'January',
    shortMonth: 'JAN',
    quote: '“This year, I am taking my goals seriously.”',
    reality:
      'You start with fresh energy. You write down career milestones, financial targets, personal habits, and big intentions for the months ahead.',
    progressPercent: 8,
  },
  {
    id: 'mar',
    month: 'March',
    shortMonth: 'MAR',
    quote: '“Let me get a few things in order first.”',
    reality:
      'Work picks up. Family obligations, unexpected bills, and daily errands demand immediate attention. Your big goals wait quietly on the side.',
    progressPercent: 25,
  },
  {
    id: 'jun',
    month: 'June',
    shortMonth: 'JUN',
    quote: '“How did the year get this busy?”',
    reality:
      'Half the year has gone by in a blur of busy weeks. You know you have been working hard, yet it is hard to point to steady, measurable progress.',
    progressPercent: 50,
  },
  {
    id: 'sep',
    month: 'September',
    shortMonth: 'SEP',
    quote: '“I really need to revisit those plans.”',
    reality:
      'You catch yourself wondering where the original plan went. Some goals moved forward, some changed, and some slipped out of sight.',
    progressPercent: 75,
  },
  {
    id: 'dec',
    month: 'December',
    shortMonth: 'DEC',
    quote: '“Wait... what did I actually accomplish?”',
    reality:
      'When the year closes, the little wins and hard-earned lessons fade together—simply because there was no dedicated place to record them as they happened.',
    progressPercent: 100,
  },
];

export interface JourneyStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  explanation: string;
  logbookAction: string;
}

export const PLANNING_JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'annual-vision',
    step: '01',
    title: 'ANNUAL VISION',
    shortTitle: 'Annual Vision',
    explanation:
      'Step back before rushing forward. Clarify the direction of your year, the person you are becoming, and the core priorities that truly deserve your energy.',
    logbookAction: 'Set in: My Year at a Glance',
  },
  {
    id: 'monthly-goals',
    step: '02',
    title: 'MONTHLY GOALS',
    shortTitle: 'Monthly Goals',
    explanation:
      'Translate broad yearly ambitions into focused, realistic 30-day targets with clear deadlines and intentional checkpoints so nothing feels overwhelming.',
    logbookAction: 'Set in: My Monthly Game Plan',
  },
  {
    id: 'weekly-plans',
    step: '03',
    title: 'WEEKLY PLANS',
    shortTitle: 'Weekly Plans',
    explanation:
      'Anchor every week around your top priorities across Monday through Sunday. Know what actually moves the needle before the week gets noisy.',
    logbookAction: 'Set in: My Weekly Execution Log',
  },
  {
    id: 'daily-priorities',
    step: '04',
    title: 'DAILY PRIORITIES',
    shortTitle: 'Daily Priorities',
    explanation:
      'Create calm focus each day. Capture your essential tasks, moments of gratitude, daily lessons, and honest progress without cluttered complexity.',
    logbookAction: 'Set in: My Daily Intentional Living Log',
  },
  {
    id: 'progress-reviews',
    step: '05',
    title: 'PROGRESS REVIEWS',
    shortTitle: 'Progress Reviews',
    explanation:
      'Celebrate small victories along the way and pause every quarter to see what worked, what shifted, and where you want to adjust course.',
    logbookAction: 'Set in: My Little Wins & Quarterly Checkpoint',
  },
  {
    id: 'year-end-reflection',
    step: '06',
    title: 'YEAR-END REFLECTION',
    shortTitle: 'Year-End Reflection',
    explanation:
      'Close the year with clarity instead of guesswork. Read back through your own documented growth, honour your lessons, and step into the next season prepared.',
    logbookAction: 'Set in: My Year-End Reflection',
  },
];

export interface InteriorPagePreview {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  practicalBenefit: string;
  layoutHint: 'vision' | 'monthly' | 'weekly' | 'daily' | 'wins' | 'quarterly' | 'yearend';
  promptLines: string[];
  columns?: string[];
}

export const INTERIOR_PAGE_PREVIEWS: InteriorPagePreview[] = [
  {
    id: 'year-at-a-glance',
    number: '01',
    title: 'MY YEAR AT A GLANCE',
    tagline: 'Direction before speed.',
    description:
      'A dedicated opening spread to define your central theme for the year, anchor your top priorities, and articulate the habits and character you want to cultivate.',
    practicalBenefit:
      'Practical Benefit: Keeps your core direction visible all year so daily busyness never replaces what matters most.',
    layoutHint: 'vision',
    promptLines: [
      'My Word / Theme for This Year',
      'Core Goals & Action Steps',
      'My Why — What Matters Most',
    ],
    columns: ['Goal', 'Action Steps', 'Target Date', 'Status'],
  },
  {
    id: 'monthly-game-plan',
    number: '02',
    title: 'MY MONTHLY GAME PLAN',
    tagline: 'Big goals made manageable.',
    description:
      'Break your annual vision down into clear monthly priorities, key actions, realistic deadlines, and honest end-of-month reflection prompts.',
    practicalBenefit:
      'Practical Benefit: Turns vague resolutions into concrete 30-day commitments you can actually finish.',
    layoutHint: 'monthly',
    promptLines: [
      'Monthly Priorities & Deadlines',
      'What Went Well This Month?',
      'What Can Be Better Next Month?',
    ],
    columns: ['Priority', 'Key Actions', 'Deadline', 'Remarks'],
  },
  {
    id: 'weekly-execution-log',
    number: '03',
    title: 'MY WEEKLY EXECUTION LOG',
    tagline: 'Focus. Prioritise. Get it done.',
    description:
      'A clean Monday-to-Sunday layout built around your Top 3 Priorities each day plus space for quick execution notes.',
    practicalBenefit:
      'Practical Benefit: Eliminates Monday morning overwhelm and keeps your week anchored to what truly moves forward.',
    layoutHint: 'weekly',
    promptLines: [
      'Monday – Sunday Top 3 Priorities',
      'Focused Daily Execution Notes',
      'Weekly Momentum Check',
    ],
    columns: ['Day', 'Top 3 Priorities', 'Notes'],
  },
  {
    id: 'daily-intentional-living-log',
    number: '04',
    title: 'MY DAILY INTENTIONAL LIVING LOG',
    tagline: 'Live each day on purpose.',
    description:
      'A calm daily page combining your top priorities, key activities, daily achievements, gratitude list, and lessons learned.',
    practicalBenefit:
      'Practical Benefit: Helps you end every day grounded—noticing both what you accomplished and what life taught you.',
    layoutHint: 'daily',
    promptLines: [
      'Today’s Priorities & Key Actions',
      'Things I Am Grateful For (1, 2, 3)',
      'Lessons Learned & Personal Reflections',
    ],
  },
  {
    id: 'my-little-wins',
    number: '05',
    title: 'MY LITTLE WINS',
    tagline: 'Celebrate your progress.',
    description:
      'An encouraging space dedicated exclusively to recording small breakthroughs, quiet discipline, answered prayers, and personal milestones.',
    practicalBenefit:
      'Practical Benefit: Builds genuine confidence by proving to yourself how consistently you show up.',
    layoutHint: 'wins',
    promptLines: [
      'Small Steps That Took Courage',
      'Moments Worth Celebrating',
      'Proof That I Am Making Progress',
    ],
  },
  {
    id: 'quarterly-checkpoint',
    number: '06',
    title: 'MY QUARTERLY CHECKPOINT',
    tagline: 'Pause, review, and realign.',
    description:
      'A structured 90-day pause to look honestly at what changed, celebrate what held steady, and recalibrate your priorities for the next quarter.',
    practicalBenefit:
      'Practical Benefit: Prevents an off-track month from turning into an off-track year.',
    layoutHint: 'quarterly',
    promptLines: [
      '90-Day Highlights & Shifts',
      'Lessons from the Quarter',
      'Adjustments for the Next 3 Months',
    ],
  },
  {
    id: 'year-end-reflection',
    number: '07',
    title: 'MY YEAR-END REFLECTION',
    tagline: 'Remember how far you’ve come.',
    description:
      'A deeply rewarding closing section to look back across all twelve months, document your growth, honour your lessons, and step forward with wisdom.',
    practicalBenefit:
      'Practical Benefit: Gives you a written personal archive of your year so nothing meaningful is forgotten.',
    layoutHint: 'yearend',
    promptLines: [
      'How I Grew This Year',
      'My Defining Wins & Lessons',
      'What I Am Carrying Forward',
    ],
  },
];

export interface SevenExperience {
  number: string;
  title: string;
  description: string;
}

export const SEVEN_EXPERIENCES: SevenExperience[] = [
  {
    number: '01',
    title: 'MY YEAR AT A GLANCE',
    description:
      'Set your yearly direction, identify your priorities and think about the person you want to become.',
  },
  {
    number: '02',
    title: 'MY MONTHLY GAME PLAN',
    description:
      'Break your bigger intentions into manageable monthly goals and track your progress.',
  },
  {
    number: '03',
    title: 'MY WEEKLY EXECUTION LOG',
    description:
      'Turn monthly goals into weekly priorities and practical action plans.',
  },
  {
    number: '04',
    title: 'MY DAILY INTENTIONAL LIVING LOG',
    description:
      'Keep track of your daily priorities, activities, achievements, gratitude and lessons.',
  },
  {
    number: '05',
    title: 'MY LITTLE WINS',
    description:
      'Recognise the small things you do that deserve to be celebrated.',
  },
  {
    number: '06',
    title: 'MY QUARTERLY CHECKPOINT',
    description:
      'Pause every three months to review your progress, recognise changes and make adjustments.',
  },
  {
    number: '07',
    title: 'MY YEAR-END REFLECTION',
    description:
      'Look back at the year, recognise your growth, document your lessons and prepare for what comes next.',
  },
];

export interface GoalAreaOption {
  id: string;
  label: string;
  headline: string;
  howItHelps: string;
  logbookSections: string[];
}

export const GOAL_AREA_OPTIONS: GoalAreaOption[] = [
  {
    id: 'personal-growth',
    label: 'My personal growth.',
    headline: 'Notice the quiet shifts in who you are becoming.',
    howItHelps:
      'Use My Year at a Glance to define the habits and mindset you want to build, then revisit your Daily Intentional Living Log and Little Wins to capture mindset breakthroughs, books read, and moments of discipline.',
    logbookSections: ['My Year at a Glance', 'Daily Intentional Living Log', 'Year-End Reflection'],
  },
  {
    id: 'finances',
    label: 'My finances.',
    headline: 'Keep your financial intentions visible every month.',
    howItHelps:
      'Break savings targets, debt-paydown milestones, or income goals into concrete 30-day steps in My Monthly Game Plan, then review what worked during your Quarterly Checkpoint so financial progress never drifts.',
    logbookSections: ['My Monthly Game Plan', 'Weekly Execution Log', 'Quarterly Checkpoint'],
  },
  {
    id: 'career',
    label: 'My career.',
    headline: 'Document achievements you will want to remember later.',
    howItHelps:
      'Plan weekly priorities around high-impact work, log skills gained and projects delivered in My Little Wins, and walk into performance reviews or job transitions with a clear record of your growth.',
    logbookSections: ['Weekly Execution Log', 'My Little Wins', 'Quarterly Checkpoint'],
  },
  {
    id: 'business',
    label: 'My business.',
    headline: 'Move from daily firefighting to steady execution.',
    howItHelps:
      'Turn big business goals into focused monthly game plans and weekly Top 3 Priorities. Every 90 days, use the Quarterly Checkpoint to inspect what drove real momentum and refine your next quarter.',
    logbookSections: ['My Monthly Game Plan', 'Weekly Execution Log', 'Quarterly Checkpoint'],
  },
  {
    id: 'spiritual-life',
    label: 'My spiritual life.',
    headline: 'Create space for stillness, gratitude, and reflection.',
    howItHelps:
      'Anchor your mornings and evenings with daily gratitude entries, personal reflections, and lessons learned. Over twelve months, your logbook becomes a treasured record of faith, clarity, and growth.',
    logbookSections: ['Daily Intentional Living Log', 'My Little Wins', 'Year-End Reflection'],
  },
  {
    id: 'health-wellbeing',
    label: 'My health and wellbeing.',
    headline: 'Build consistency without all-or-nothing pressure.',
    howItHelps:
      'Set realistic monthly wellness goals—sleep, movement, nutrition, or rest—and celebrate every small win when you keep promises to yourself, even during busy seasons.',
    logbookSections: ['My Monthly Game Plan', 'My Little Wins', 'Daily Intentional Living Log'],
  },
  {
    id: 'family-relationships',
    label: 'My family and relationships.',
    headline: 'Protect time for the people who matter most.',
    howItHelps:
      'Include meaningful moments with loved ones inside your Weekly Execution Log instead of letting work swallow every evening, and record cherished memories in your reflections.',
    logbookSections: ['Weekly Execution Log', 'Daily Intentional Living Log', 'Year-End Reflection'],
  },
  {
    id: 'daily-habits',
    label: 'My daily habits.',
    headline: 'Turn intention into repeatable daily rhythm.',
    howItHelps:
      'Keep your top priorities clear and uncomplicated each morning, reflect on what went well each night, and notice how small daily choices compound across every quarter.',
    logbookSections: ['Daily Intentional Living Log', 'Weekly Execution Log', 'My Little Wins'],
  },
];

export const TRANSFORMATION_BEFORE: string[] = [
  'Goals written down but rarely revisited.',
  'Daily activities disconnected from bigger plans.',
  'Small wins easily forgotten.',
  'Little record of personal progress.',
  'No consistent opportunity to reflect.',
];

export const TRANSFORMATION_AFTER: string[] = [
  'A clearer picture of what matters.',
  'Monthly goals connected to daily action.',
  'Progress that can be reviewed.',
  'Little wins worth celebrating.',
  'A documented record of the year.',
];

export interface AudienceProfile {
  title: string;
  description: string;
}

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    title: 'Students',
    description:
      'Balance coursework, exams, skill-building, and personal goals without losing track of your semester.',
  },
  {
    title: 'Entrepreneurs',
    description:
      'Turn big business ideas into monthly game plans, weekly execution targets, and quarterly reviews.',
  },
  {
    title: 'Professionals',
    description:
      'Stay focused on high-priority projects and keep a clear record of career milestones and lessons.',
  },
  {
    title: 'Busy parents',
    description:
      'Bring calm structure to full days while still protecting space for your own personal growth and wins.',
  },
  {
    title: 'Freelancers',
    description:
      'Manage client deliverables, income targets, and personal routines in one clean, structured companion.',
  },
  {
    title: 'Personal development enthusiasts',
    description:
      'Go beyond reading books and watching talks—actually document and reflect on your own transformation.',
  },
  {
    title: 'People managing multiple responsibilities',
    description:
      'Keep work, family, finances, and personal goals aligned without feeling scattered across ten apps.',
  },
  {
    title: 'Anyone who wants to live more intentionally',
    description:
      'Stop letting months blur together and create a simple rhythm to plan, track, and remember your year.',
  },
];

export interface DeliveryStep {
  step: string;
  title: string;
  description: string;
}

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    step: 'STEP 1',
    title: 'GET YOUR LOGBOOK.',
    description:
      'Click the purchase button and proceed directly to the secure Selar checkout.',
  },
  {
    step: 'STEP 2',
    title: 'COMPLETE PAYMENT.',
    description:
      'Enter your checkout details and complete your $5 payment safely on Selar.',
  },
  {
    step: 'STEP 3',
    title: 'CHECK YOUR EMAIL.',
    description:
      'Your digital logbook will be delivered to the email address used during checkout.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '1. What exactly is MY YEAR IN VIEW LOGBOOK?',
    answer:
      'MY YEAR IN VIEW LOGBOOK is a downloadable digital planning and personal growth logbook created by AUDACITYX COACHING CONSULT. It connects your annual vision, monthly goals, weekly plans, daily priorities, little wins, quarterly checkpoints, and year-end reflections in one structured companion.',
  },
  {
    question: '2. Is this a physical book?',
    answer:
      'No. This is a digital downloadable product (PDF). Because it is digital, you do not have to wait for shipping or pay international delivery fees—you receive the digital files via email after completing checkout on Selar.',
  },
  {
    question: '3. How will I receive my purchase?',
    answer:
      'All payments and digital file deliveries are handled securely through Selar. Once your payment is completed on Selar, your digital logbook files will be delivered to the email address you provided at checkout. Be sure to check your inbox as well as your spam or promotions folder.',
  },
  {
    question: '4. Can I print the logbook?',
    answer:
      'Yes. You can print the entire logbook at home or at a local print shop, bind it into a physical notebook, or simply print specific pages—such as the Monthly Game Plan or Weekly Execution Log—whenever you need fresh copies.',
  },
  {
    question: '5. Can I use it on my phone?',
    answer:
      'Yes. Because it is a digital PDF logbook, you can open and view it directly on your Android phone, iPhone, iPad, tablet, or laptop, or write on it using your preferred PDF annotation app.',
  },
  {
    question: '6. Is it suitable for beginners?',
    answer:
      'Absolutely. You do not need any complicated productivity system to use it. Every section uses straightforward prompts and clean tables designed to guide you gently from big-picture goals to simple daily priorities.',
  },
  {
    question: '7. Do I need to complete every page?',
    answer:
      'Not at all. The logbook is designed to serve you, not stress you out. If you miss a day or a week, simply pick up right where you are—your quarterly checkpoints and reflection pages are still there to help you reset and keep moving.',
  },
  {
    question: '8. How much does it cost?',
    answer:
      'MY YEAR IN VIEW LOGBOOK is priced at just $5 for the complete downloadable digital logbook.',
  },
  {
    question: '9. Can I reuse it for another year?',
    answer:
      'Yes. Once you download your digital logbook files, you can save a clean master copy and reuse or reprint the pages whenever you begin a new year or a new personal season.',
  },
];
