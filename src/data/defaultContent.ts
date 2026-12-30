import {PortfolioData} from '../types/portfolio';

export const JAS_LOGO_PATH =
  '/assets/aistudio/ChatGPT_Image_Oct_27__2026__100c4f74_d9659f93.jpg';

export const ENQUIRY_CATEGORIES = [
  'Technology project',
  'Business collaboration',
  'Consulting',
  'Education partnership',
  'Creative production',
  'Research collaboration',
  'Speaking or professional opportunity',
  'Other',
] as const;

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    brandName: 'JAS',
    fullName: 'Emmanuel Asare',
    tagline: 'Think. Build. Innovate. Impact.',
    positioning:
      'Turning ideas into practical solutions through technology, education, research, and creativity.',
    heroLabel: 'Independent Technologist · Educator · Entrepreneur · Researcher',
    heroHeadline: 'Building ideas into solutions that matter.',
    heroDescription:
      "I'm Emmanuel Asare, professionally known as JAS. I work at the intersection of technology, education, entrepreneurship, research, and creative innovation. I enjoy identifying problems, exploring possibilities, and building practical solutions that create meaningful impact.",
    philosophy:
      'Everything that exists was created by someone. I believe in learning, experimenting, building, and improving until an idea becomes something meaningful.',
    aboutHeadline:
      'Curiosity drives me. Problems challenge me. Building gives my ideas purpose.',
    aboutStory: [
      'My path began with quantitative and analytical training in Actuarial Science at the Kwame Nkrumah University of Science and Technology (KNUST). That foundation taught me to examine complex systems carefully, look for evidence before jumping to conclusions, and model how decisions unfold over time.',
      'Alongside that analytical lens, I developed a deep interest in technology, software concepts, and digital innovation. Rather than treating technology as an abstract specialty, I see it as a practical instrument for solving everyday human, educational, and business challenges.',
      'As a Computing Facilitator at Kwajen International School, I work directly with young learners—designing computing lessons, fostering digital literacy, and helping students experience technology not only as consumers, but as thoughtful creators and problem solvers.',
      'Outside the classroom, my entrepreneurial journey revolves around exploring startup concepts, researching real market needs, and prototyping digital products across youth mental wellness, agricultural access, digital safety, and educational libraries. More recently, I have been actively exploring AI-assisted development and AI-assisted creative production to move ideas from early concepts into testable prototypes and visual stories faster.',
      'Across every discipline I engage with, my focus stays grounded in continuous learning, honest execution, and building work that creates lasting, practical value.',
    ],
    beyondTitlesTitle: 'Beyond Job Titles',
    beyondTitlesBody:
      'Meaningful problems rarely fit neatly inside a single profession. A youth wellness platform needs technological sensitivity, research rigour, and cultural awareness. An AgriTech marketplace requires business viability just as much as accessible mobile and USSD design. Working across technology, education, entrepreneurship, research, and storytelling allows me to look at challenges from multiple angles and connect disciplines into clearer, more human-centred solutions.',
    mission:
      'To live with integrity, remain ready to learn, and use my knowledge, creativity, and abilities to make a meaningful impact on my generation and the world.',
    workingPrinciples: [
      'Integrity before recognition.',
      'Learning before assumptions.',
      'Evidence before conclusions.',
      'Execution before endless planning.',
      'Innovation with purpose.',
      'Impact beyond personal success.',
    ],
    portraitUrl: '',
    portraitCaption: 'Emmanuel Asare (JAS) — Portrait placeholder (upload via Content Manager)',
    snapshot: [
      {
        id: 'snap-knust',
        label: 'Academic Foundation',
        detail:
          'BSc Actuarial Science, Kwame Nkrumah University of Science and Technology (KNUST).',
      },
      {
        id: 'snap-kwajen',
        label: 'Computing Education',
        detail: 'Computing Facilitator at Kwajen International School.',
      },
      {
        id: 'snap-entrepreneur',
        label: 'Ventures & Creative Studio',
        detail:
          'Entrepreneur and founder working across digital innovation and creative production.',
      },
      {
        id: 'snap-research',
        label: 'Research & Analysis',
        detail:
          'Analytical problem-solving, market exploration, and evidence-informed product thinking.',
      },
      {
        id: 'snap-ai',
        label: 'Modern Digital Craft',
        detail:
          'Experience exploring AI-assisted development workflows and practical digital solutions.',
      },
    ],
  },
  pillars: [
    {
      id: 'pillar-tech',
      number: '01',
      title: 'Technology & Digital Innovation',
      description:
        'Structuring digital product ideas, prototyping web and mobile concepts, and applying AI-assisted development workflows to solve practical problems.',
      filterLink: 'Technology',
      targetRoute: '/projects',
    },
    {
      id: 'pillar-edu',
      number: '02',
      title: 'Education & Youth Empowerment',
      description:
        'Facilitating computing education, developing project-based learning resources, and building accessible tools that equip young people with digital confidence.',
      filterLink: 'Education',
      targetRoute: '/projects',
    },
    {
      id: 'pillar-biz',
      number: '03',
      title: 'Entrepreneurship & Business Development',
      description:
        'Evaluating opportunities, designing grounded business models, and turning early startup concepts into structured product roadmaps.',
      filterLink: 'Entrepreneurship',
      targetRoute: '/projects',
    },
    {
      id: 'pillar-research',
      number: '04',
      title: 'Research & Data Analysis',
      description:
        'Approaching challenges with analytical discipline—combining literature exploration, market research, and data interpretation to guide clearer decisions.',
      filterLink: 'Research',
      targetRoute: '/expertise',
    },
    {
      id: 'pillar-creative',
      number: '05',
      title: 'Creative Technology & Storytelling',
      description:
        'Blending screenwriting, storyboarding, creative direction, and AI-assisted video workflows to produce micro-dramas and modern brand narratives.',
      filterLink: 'Creative',
      targetRoute: '/projects',
    },
  ],
  approach: [
    {
      step: '01',
      title: 'Discover',
      summary:
        'Listen closely to the real context, identify the core friction, and define who actually benefits from a solution.',
    },
    {
      step: '02',
      title: 'Research',
      summary:
        'Gather evidence, study existing alternatives, and challenge early assumptions before committing to a direction.',
    },
    {
      step: '03',
      title: 'Design',
      summary:
        'Translate insights into clear product architecture, human-centred user flows, and practical scope.',
    },
    {
      step: '04',
      title: 'Build',
      summary:
        'Move from sketches into functional prototypes and working digital artifacts using disciplined execution.',
    },
    {
      step: '05',
      title: 'Test',
      summary:
        'Put the work in front of real constraints and feedback loops to discover what holds up and what breaks.',
    },
    {
      step: '06',
      title: 'Improve',
      summary:
        'Refine iteratively based on evidence, treating every version as a step toward greater clarity and impact.',
    },
  ],
  capabilities: [
    {
      id: 'cap-tech',
      number: '01',
      title: 'Technology & Digital Solutions',
      summary:
        'Practical capability in shaping, prototyping, and coordinating digital products from early concept to functional build.',
      items: [
        'AI-assisted application development',
        'Web application concepts and prototyping',
        'Mobile application concepts',
        'Product planning and requirements',
        'Digital transformation',
        'Technology integration',
        'Software project coordination',
      ],
    },
    {
      id: 'cap-edu',
      number: '02',
      title: 'Education & Learning',
      summary:
        'Hands-on classroom facilitation and instructional structuring focused on meaningful student engagement and digital readiness.',
      items: [
        'Computing education',
        'Curriculum development',
        'Lesson planning and instructional design',
        'Digital literacy',
        'Project-based learning',
        'Educational technology',
        'Youth empowerment initiatives',
      ],
    },
    {
      id: 'cap-biz',
      number: '03',
      title: 'Entrepreneurship & Business',
      summary:
        'Structured venture thinking focused on understanding real market needs before investing heavy resources.',
      items: [
        'Business model development',
        'Startup ideation',
        'Market and competitor research',
        'Product strategy',
        'Business analysis',
        'Opportunity evaluation',
        'Innovation planning',
      ],
    },
    {
      id: 'cap-research',
      number: '04',
      title: 'Research & Data',
      summary:
        'Analytical training rooted in Actuarial Science applied to exploratory research, data interpretation, and grounded decision support.',
      items: [
        'Research design and literature exploration',
        'Data analysis',
        'Analytical problem-solving',
        'Market research',
        'Evidence-based recommendations',
        'Business intelligence concepts',
      ],
    },
    {
      id: 'cap-creative',
      number: '05',
      title: 'Creative Technology',
      summary:
        'Combining narrative discipline with emerging AI-assisted visual production tools for compelling short-form storytelling.',
      items: [
        'AI-assisted advertising',
        'Creative direction',
        'Video production planning',
        'Screenwriting',
        'Micro-drama development',
        'Storyboarding',
        'Digital content strategy',
      ],
    },
  ],
  projects: [
    {
      id: 'youthear',
      title: 'YouthEar',
      categoryLabel: 'Youth Technology / Mental Wellness',
      filterTags: ['Technology', 'Research', 'Entrepreneurship'],
      featured: true,
      visualKey: 'youthear',
      shortDescription:
        'YouthEar is a youth-focused emotional literacy and mental wellness platform designed for adolescents in Ghana.',
      problem:
        'Many adolescents face emotional pressures without accessible, stigma-free, language-inclusive spaces to understand their feelings or connect with supportive listeners.',
      solution:
        'A safety-conscious web and mobile-accessible platform combining mood tracking, emotional literacy guides, anonymous participation, and structured listener discovery.',
      targetAudience:
        'Adolescents and young people in Ghana, alongside youth support advocates and educators.',
      role: 'Founder, Product Strategist & AI-Assisted Builder',
      highlights: [
        'Emotional literacy modules',
        'Anonymous participation',
        'Language accessibility',
        'Mood tracking',
        'Listener discovery',
        'Youth-friendly resources',
        'Safety-conscious design',
      ],
      technologies: ['Supabase', 'AI-assisted development tools'],
      status: 'Product development / MVP',
      lessonsAndDirection:
        'Designing for adolescent emotional wellbeing demands careful safeguarding boundaries, plain non-clinical language, and low-friction privacy before adding complex social features. Next steps focus on structured validation and safeguarding review.',
      caseStudySlug: 'youthear',
    },
    {
      id: 'connectiyen',
      title: 'ConnectiYen',
      categoryLabel: 'AgriTech / Entrepreneurship',
      filterTags: ['Entrepreneurship', 'Technology', 'Research'],
      featured: true,
      visualKey: 'connectiyen',
      shortDescription:
        'ConnectiYen is an agricultural technology concept designed to connect farmers, buyers, and agricultural service providers.',
      problem:
        'Smallholder farmers frequently face fragmented market visibility, uneven price transparency, limited access to timely agricultural information, and connectivity barriers.',
      solution:
        'An inclusive agricultural marketplace ecosystem pairing mobile access with USSD pathways, transparent buyer-farmer connections, payment integration concepts, and weather updates.',
      targetAudience:
        'Smallholder farmers, agricultural produce buyers, aggregators, and agri-service providers in Ghana.',
      role: 'Concept Founder, Market Researcher & Product Planner',
      highlights: [
        'Farmer-to-buyer connections',
        'Digital agricultural marketplaces',
        'Payment integration concepts',
        'Weather information',
        'USSD and mobile accessibility',
        'Agricultural ecosystem development',
      ],
      technologies: ['Architecture & stack currently being scoped (Mobile + USSD concepts)'],
      status: 'Startup development / MVP planning',
      lessonsAndDirection:
        'Trust, low-bandwidth accessibility (USSD alongside smartphones), and logistics realities matter more than complex app interfaces. Future direction centers on field validation with farmers and buyers before full technical buildout.',
      caseStudySlug: 'connectiyen',
    },
    {
      id: 'jas-shield',
      title: 'Jas SHIELD',
      categoryLabel: 'Mobile Technology / Digital Safety',
      filterTags: ['Technology'],
      featured: true,
      visualKey: 'jas-shield',
      shortDescription:
        'Jas SHIELD is an Android digital safety concept designed to help individuals and families manage device protection.',
      problem:
        'Families and individuals often struggle to configure straightforward, privacy-respecting device boundaries without relying on intrusive cloud tracking.',
      solution:
        'An Android-native utility offering clear personal and family protection modes, guardian-controlled restrictions, device activity visibility, and local encrypted storage.',
      targetAudience:
        'Parents, guardians, families, and individual Android users seeking structured digital boundaries.',
      role: 'Product Designer & Android Concept Developer',
      highlights: [
        'Personal and family protection modes',
        'Guardian-controlled restrictions',
        'Device activity visibility',
        'Local encrypted storage',
        'Android-native development',
      ],
      technologies: ['Kotlin', 'Jetpack Compose'],
      status: 'Product development',
      lessonsAndDirection:
        'Prioritising local encrypted storage reinforces user trust and data minimisation. Ongoing work focuses on Android permission clarity, reliable family controls, and clean Jetpack Compose ergonomics.',
    },
    {
      id: 'pay-2-read',
      title: 'Pay 2 Read',
      categoryLabel: 'Education Technology',
      filterTags: ['Education', 'Entrepreneurship', 'Technology'],
      featured: true,
      visualKey: 'pay-2-read',
      shortDescription:
        'A digital library concept designed to improve access to learning resources and support reading engagement through digital access and progress tracking.',
      problem:
        'Students and schools often encounter limited physical book availability and minimal visibility into consistent reading habits.',
      solution:
        'An accessible digital reading platform organising curated learning resources with straightforward reading progress tracking and school-aligned support.',
      targetAudience:
        'Students, basic and secondary schools, educators, and parents supporting reading development.',
      role: 'Concept Creator & EdTech Strategist',
      highlights: [
        'Digital learning resources',
        'Reading progress tracking',
        'Student engagement',
        'School-based learning support',
      ],
      technologies: ['Technology stack under evaluation (Web / Mobile concept)'],
      status: 'Concept / project development',
      lessonsAndDirection:
        'Sustainable licensing, offline-friendly reading access, and teacher-friendly progress summaries are key to real school adoption. Currently refining the access model and content structure.',
    },
    {
      id: 'jas-micro-drama-studio',
      title: 'JAS Micro-Drama Studio',
      categoryLabel: 'Creative Technology / Digital Media',
      filterTags: ['Creative', 'Entrepreneurship'],
      featured: true,
      visualKey: 'micro-drama',
      shortDescription:
        'An AI-assisted creative production initiative focused on developing short-form cinematic stories, advertisements, and micro-drama experiences.',
      problem:
        'Independent creators and growing brands often face high production costs when bringing scripted visual concepts, commercials, and serialized short dramas to life.',
      solution:
        'A structured creative pipeline uniting human story development, screenwriting, character continuity, and storyboarding with modern AI-assisted visual production tools.',
      targetAudience:
        'Brands, creative agencies, digital media audiences, and independent production partners.',
      role: 'Creative Director, Screenwriter & AI-Assisted Producer',
      highlights: [
        'Story development',
        'Screenwriting',
        'Character development',
        'Storyboarding',
        'AI-assisted video production',
        'Creative direction',
        'Production continuity',
      ],
      technologies: ['AI-assisted visual & video production workflows', 'Storyboarding & script systems'],
      status: 'Active creative initiative',
      lessonsAndDirection:
        'AI tools accelerate visual iteration, yet compelling micro-drama still depends on disciplined script structure, emotional pacing, and consistent visual continuity across shots.',
    },
    {
      id: 'computing-education-portfolio',
      title: 'Computing Education Portfolio',
      categoryLabel: 'Education / Digital Skills',
      filterTags: ['Education'],
      featured: true,
      visualKey: 'computing-education',
      shortDescription:
        'A collection of computing education initiatives, curriculum resources, lesson plans, digital learning materials, and practical learning experiences.',
      problem:
        'Computing instruction can easily become overly theoretical if learners lack structured hands-on projects and relatable real-world context.',
      solution:
        'Student-centred computing curricula, practical lesson plans, and project-based exercises that develop foundational digital literacy and structured problem-solving.',
      targetAudience:
        'Primary and junior high learners, school leadership, and fellow computing educators.',
      role: 'Computing Facilitator & Instructional Designer',
      highlights: [
        'Computing curriculum development',
        'Digital literacy',
        'Classroom technology',
        'Project-based learning',
        'Student-centred instruction',
      ],
      technologies: ['Classroom computing tools', 'Structured instructional templates'],
      status: 'Ongoing professional practice',
      lessonsAndDirection:
        'Students grasp abstract digital concepts far more effectively when lessons connect directly to tangible creative tasks and collaborative problem-solving.',
    },
    {
      id: 'transconnect',
      title: 'TransConnect',
      categoryLabel: 'Mobility & Logistics Concept',
      filterTags: ['Technology', 'Entrepreneurship'],
      featured: false,
      visualKey: 'concept-schematic',
      shortDescription:
        'An exploratory digital mobility and transport coordination concept investigating ways to simplify commuter and logistics connections.',
      problem:
        'Fragmented transport scheduling and limited real-time coordination create everyday friction for passengers and small-scale goods movement.',
      solution:
        'A structured concept exploring route clarity, booking coordination, and practical communication between transport operators and users.',
      targetAudience: 'Commuters, local transport operators, and small business logistics users.',
      role: 'Concept Initiator & Systems Planner',
      highlights: [
        'Transport coordination workflows',
        'Service accessibility mapping',
        'Early feasibility research',
      ],
      technologies: ['Early concept stage — stack not yet finalised'],
      status: 'Concept exploration (editable)',
      lessonsAndDirection:
        'Operational adoption by drivers and station coordinators is the primary design hurdle to investigate before technical prototyping.',
    },
    {
      id: 'edubridge-ghana',
      title: 'EduBridge Ghana',
      categoryLabel: 'Education Access Initiative',
      filterTags: ['Education', 'Research'],
      featured: false,
      visualKey: 'concept-schematic',
      shortDescription:
        'An education-focused initiative concept exploring ways to bridge resource gaps and connect learners with structured academic and digital support.',
      problem:
        'Unequal access to curated learning materials and mentorship creates persistent learning gaps across different school environments.',
      solution:
        'A modular concept combining accessible study resources, digital skill pathways, and educator collaboration.',
      targetAudience: 'Students, teachers, and education partners across Ghana.',
      role: 'Education Innovator & Concept Developer',
      highlights: [
        'Accessible learning pathways',
        'Educator resource sharing',
        'Youth digital readiness',
      ],
      technologies: ['Early concept stage — editable specification'],
      status: 'Concept & research phase (editable)',
      lessonsAndDirection:
        'Aligning with local curriculum realities and low-data environments will guide any future pilot scope.',
    },
    {
      id: 'farmsmart-ghana',
      title: 'FarmSmart Ghana',
      categoryLabel: 'AgriTech & Data Concept',
      filterTags: ['Research', 'Technology', 'Entrepreneurship'],
      featured: false,
      visualKey: 'concept-schematic',
      shortDescription:
        'A research-oriented agricultural advisory concept exploring how accessible data, seasonal planning insights, and digital tools can assist local farmers.',
      problem:
        'Many growers make critical planting and input decisions without timely, localised data or accessible advisory references.',
      solution:
        'A practical advisory concept translating weather, seasonal guidance, and farm record concepts into plain-language digital formats.',
      targetAudience: 'Small-to-medium scale farmers and agricultural extension partners.',
      role: 'Researcher & Concept Architect',
      highlights: [
        'Plain-language advisory concepts',
        'Seasonal planning exploration',
        'Complementary research alongside ConnectiYen',
      ],
      technologies: ['Concept & research exploration'],
      status: 'Early concept / research (editable)',
      lessonsAndDirection:
        'Insights from FarmSmart Ghana directly inform broader agricultural ecosystem thinking within ConnectiYen.',
    },
    {
      id: 'knowledgequest',
      title: 'KnowledgeQuest',
      categoryLabel: 'Interactive Learning Concept',
      filterTags: ['Education', 'Technology', 'Creative'],
      featured: false,
      visualKey: 'concept-schematic',
      shortDescription:
        'An interactive, challenge-based learning concept designed to spark curiosity and reinforce computing and general knowledge through structured exploration.',
      problem:
        'Traditional drill-and-memorise study formats often fail to sustain learner curiosity or encourage active conceptual inquiry.',
      solution:
        'A guided challenge and discovery experience blending playful progression mechanics with curriculum-aligned learning checkpoints.',
      targetAudience: 'Young learners, schools, and self-directed students.',
      role: 'Instructional Concept Designer',
      highlights: [
        'Curiosity-driven learning loops',
        'Structured knowledge checkpoints',
        'Youth-friendly visual interaction',
      ],
      technologies: ['Concept prototype planning'],
      status: 'Concept / early ideation (editable)',
      lessonsAndDirection:
        'Balancing engagement with genuine educational substance remains the guiding design constraint for future prototyping.',
    },
  ],
  caseStudies: [
    {
      slug: 'youthear',
      projectTitle: 'YouthEar',
      subtitle:
        'Designing a safety-conscious emotional literacy and mental wellness platform for adolescents in Ghana.',
      categoryLabel: 'Youth Technology / Mental Wellness',
      status: 'Product development / MVP',
      visualKey: 'youthear',
      lastUpdatedNote:
        'Working case study — placeholder blocks are explicitly marked where pilot evidence and visual captures are pending.',
      sections: [
        {
          key: 'challenge',
          number: '01',
          title: 'The Challenge',
          content:
            'Adolescents in Ghana navigate academic stress, family expectations, social identity shifts, and everyday emotional hurdles, yet accessible, youth-friendly spaces for emotional reflection and safe conversation remain scarce. Existing mental health resources often feel clinical, hard to access anonymously, or disconnected from local language and cultural context.',
        },
        {
          key: 'why-it-matters',
          number: '02',
          title: 'Why the Problem Matters',
          content:
            'Emotional literacy built during adolescence shapes decision-making, academic resilience, and long-term wellbeing. Without low-barrier avenues to name emotions early and seek constructive support, manageable struggles can compound silently due to stigma or lack of guidance.',
        },
        {
          key: 'research-discovery',
          number: '03',
          title: 'Research & Discovery',
          content:
            'Initial discovery focused on reviewing adolescent mental wellness barriers, examining youth-facing digital support patterns, and mapping safeguarding considerations for minors interacting on digital platforms.',
          placeholderNote:
            'Editable placeholder: Insert formal user interview summaries, educator/counsellor consultation notes, and validated discovery artefacts once documented.',
        },
        {
          key: 'key-insights',
          number: '04',
          title: 'Key Insights',
          content:
            'Three core principles emerged during framing: (1) anonymity lowers the initial barrier to honest reflection, (2) everyday emotional vocabulary and language accessibility matter more than heavy clinical jargon, and (3) safety-first guardrails must be foundational rather than bolted on later.',
        },
        {
          key: 'proposed-solution',
          number: '05',
          title: 'Proposed Solution',
          content:
            'YouthEar brings together guided mood tracking, accessible emotional literacy content, anonymous participation options, curated youth-friendly resources, and a structured pathway for listener discovery within a calm, privacy-respecting interface.',
        },
        {
          key: 'product-strategy',
          number: '06',
          title: 'Product & Project Strategy',
          content:
            'Adopt a disciplined MVP strategy: validate emotional check-ins, resource readability, and safe onboarding flows first before expanding into broader community or live listener-matching capabilities.',
        },
        {
          key: 'implementation-approach',
          number: '07',
          title: 'Implementation Approach',
          content:
            'Leveraging Supabase for structured data management and authentication foundations alongside AI-assisted development tools to iterate rapidly on interface architecture, content structures, and early functional prototypes.',
          placeholderNote:
            'Editable placeholder: Attach verified MVP screenshots, database schema highlights, and safeguarding workflow diagrams when ready for public sharing.',
        },
        {
          key: 'challenges-lessons',
          number: '08',
          title: 'Challenges & Lessons',
          content:
            'A major design tension lies in balancing anonymous accessibility with responsible youth safeguarding and clear escalation pathways when a young person needs professional help. Another ongoing lesson is keeping the interface lightweight for modest mobile devices and intermittent data connections.',
        },
        {
          key: 'current-progress',
          number: '09',
          title: 'Current Progress',
          content:
            'Active product development / MVP stage. Core product architecture, emotional literacy direction, and early technical prototypes are being refined iteratively.',
          placeholderNote:
            'Editable placeholder: Add confirmed pilot dates, participant feedback, or milestone outcomes once testing takes place. No metrics are invented here.',
        },
        {
          key: 'future-opportunities',
          number: '10',
          title: 'Future Opportunities',
          content:
            'Potential partnerships with schools, youth-focused NGOs, trained counselling networks, and local language contributors to expand accessibility and responsible real-world reach.',
        },
      ],
    },
    {
      slug: 'connectiyen',
      projectTitle: 'ConnectiYen',
      subtitle:
        'Exploring an inclusive agricultural marketplace connecting farmers, buyers, and service providers across mobile and USSD.',
      categoryLabel: 'AgriTech / Entrepreneurship',
      status: 'Startup development / MVP planning',
      visualKey: 'connectiyen',
      lastUpdatedNote:
        'Working case study — clearly distinguishes conceptual architecture from future field validation.',
      sections: [
        {
          key: 'challenge',
          number: '01',
          title: 'The Challenge',
          content:
            'Agricultural value chains in Ghana often suffer from information asymmetry: smallholder farmers struggle to reach reliable buyers at fair prices, buyers face inconsistent supply visibility, and essential agricultural services and weather updates remain fragmented across disconnected channels.',
        },
        {
          key: 'why-it-matters',
          number: '02',
          title: 'Why the Problem Matters',
          content:
            'Agriculture sustains a substantial share of livelihoods and food security. Improving market transparency and reducing post-harvest matching delays directly supports farmer income stability and more predictable local supply chains.',
        },
        {
          key: 'research-discovery',
          number: '03',
          title: 'Research & Discovery',
          content:
            'Exploratory market and ecosystem analysis examining how produce currently moves from farm gate to buyers, where mobile money and USSD patterns fit rural usage, and why smartphone-only AgriTech apps often struggle with sustained farmer adoption.',
          placeholderNote:
            'Editable placeholder: Insert documented farmer/buyer field interviews, regional crop focus findings, and pricing study observations once collected.',
        },
        {
          key: 'key-insights',
          number: '04',
          title: 'Key Insights',
          content:
            'Inclusion requires dual-channel thinking: feature-phone USSD accessibility for broad reach alongside a richer mobile interface for buyers, aggregators, and service providers. Trust in transactions and clear payment workflows are just as critical as listing discovery.',
        },
        {
          key: 'proposed-solution',
          number: '05',
          title: 'Proposed Solution',
          content:
            'ConnectiYen is conceived as an agricultural ecosystem platform enabling farmer-to-buyer connections, structured marketplace listings, payment integration concepts, localised weather information, and access to agricultural service providers.',
        },
        {
          key: 'product-strategy',
          number: '06',
          title: 'Product & Project Strategy',
          content:
            'Focus initial MVP planning on a narrow, testable regional corridor and core matching workflow rather than trying to digitise every agricultural service simultaneously. Establish operational trust and repeat buyer-farmer interactions first.',
        },
        {
          key: 'implementation-approach',
          number: '07',
          title: 'Implementation Approach',
          content:
            'Structured in phases: (1) ecosystem mapping and requirements definition, (2) low-fidelity mobile and USSD flow prototyping, and (3) phased technical build integrating accessible communication and payment rails.',
          placeholderNote:
            'Editable placeholder: Add confirmed technical architecture diagrams, USSD menu flow screenshots, and integration specifications once finalised.',
        },
        {
          key: 'challenges-lessons',
          number: '08',
          title: 'Challenges & Lessons',
          content:
            'Key realities being factored into planning include rural network variability, produce quality verification before payment, logistics coordination, and onboarding support for first-time digital marketplace users.',
        },
        {
          key: 'current-progress',
          number: '09',
          title: 'Current Progress',
          content:
            'Startup development and MVP planning phase. Business model assumptions, marketplace workflows, and ecosystem partnerships are being shaped ahead of pilot execution.',
          placeholderNote:
            'Editable placeholder: Record verified pilot transactions, active farmer/buyer sign-ups, or partner institutions only after live trials begin.',
        },
        {
          key: 'future-opportunities',
          number: '10',
          title: 'Future Opportunities',
          content:
            'Long-term expansion into embedded agri-input directories, transport coordination, seasonal weather advisory alerts, and cooperative analytics supporting data-informed agricultural growth.',
        },
      ],
    },
  ],
  services: [
    {
      id: 'srv-product-consulting',
      number: '01',
      title: 'Digital Product & Technology Consulting',
      summary:
        'Help individuals, startups, and organisations explore, structure, and develop practical digital product ideas before committing heavy budgets.',
      whoItServes:
        'Founders, small-to-medium businesses, non-profits, and institutions shaping new digital initiatives.',
      problemsAddressed: [
        'Unclear product scope or scattered requirements',
        'Difficulty translating an operational problem into a structured digital concept',
        'Misalignment between user needs, technical options, and practical constraints',
      ],
      deliverables: [
        'Problem framing and product requirements brief',
        'User journey and feature prioritisation roadmap',
        'Technology & implementation feasibility recommendations',
      ],
      ctaLabel: 'Request a Consultation',
      defaultEnquiryType: 'Consulting',
    },
    {
      id: 'srv-ai-dev',
      number: '02',
      title: 'AI-Assisted Digital Development',
      summary:
        'Support the planning, prototyping, and development of modern web and digital solutions using structured AI-assisted development workflows.',
      whoItServes:
        'Early-stage founders, entrepreneurs, educators, and organisations needing testable MVPs and custom web tools.',
      problemsAddressed: [
        'Slow turnaround from concept to interactive prototype',
        'Need for clean, maintainable early-stage web applications to validate ideas',
        'Bridging product planning with hands-on digital execution',
      ],
      deliverables: [
        'Interactive prototypes and MVP web applications',
        'Clean content-ready frontend architecture',
        'Iterative testing and refinement support',
      ],
      ctaLabel: 'Discuss Your Project',
      defaultEnquiryType: 'Technology project',
    },
    {
      id: 'srv-research-strategy',
      number: '03',
      title: 'Business Research & Product Strategy',
      summary:
        'Support market research, competitor analysis, business model development, and analytical product planning grounded in evidence.',
      whoItServes:
        'Startup builders, business owners, researchers, and innovation teams evaluating new opportunities.',
      problemsAddressed: [
        'Launching ideas based on untested assumptions',
        'Lack of clear competitor positioning or structured business model logic',
        'Need for organised synthesis of market and operational data',
      ],
      deliverables: [
        'Market and competitor landscape brief',
        'Structured business model and value proposition canvas',
        'Evidence-based strategic recommendations document',
      ],
      ctaLabel: 'Request a Consultation',
      defaultEnquiryType: 'Business collaboration',
    },
    {
      id: 'srv-education',
      number: '04',
      title: 'Computing Education & Digital Learning',
      summary:
        'Develop computing learning materials, curriculum resources, digital literacy programmes, and practical technology-driven learning experiences.',
      whoItServes:
        'Schools, educational institutions, youth empowerment initiatives, and training organisations.',
      problemsAddressed: [
        'Overly theoretical computing lessons that disengage learners',
        'Need for structured project-based lesson plans and digital literacy tracks',
        'Integrating practical technology tools thoughtfully into classroom instruction',
      ],
      deliverables: [
        'Structured computing curriculum outlines and lesson modules',
        'Project-based classroom guides and digital learning resources',
        'Workshop facilitation and educator support sessions',
      ],
      ctaLabel: 'Discuss Your Project',
      defaultEnquiryType: 'Education partnership',
    },
    {
      id: 'srv-creative',
      number: '05',
      title: 'Creative Content & AI-Assisted Production',
      summary:
        'Support advertising concepts, creative direction, screenplays, storyboards, and AI-assisted short-form video and micro-drama production.',
      whoItServes:
        'Brands, creative agencies, startups, and production collaborators seeking distinctive visual storytelling.',
      problemsAddressed: [
        'High visual production barriers for narrative campaigns and brand ads',
        'Need for coherent storyboards, scripts, and visual continuity in AI-assisted media',
        'Translating brand positioning into memorable short-form stories',
      ],
      deliverables: [
        'Creative concept decks, screenplays, and shot-by-shot storyboards',
        'AI-assisted short-form video and commercial prototypes',
        'Visual continuity direction and content strategy outlines',
      ],
      ctaLabel: 'Discuss Your Project',
      defaultEnquiryType: 'Creative production',
    },
  ],
  insights: [
    {
      id: 'ins-ai-solutions',
      title: 'Building Practical Solutions with AI-Assisted Development',
      category: 'Artificial Intelligence',
      summary:
        'Editable reflection placeholder exploring how AI-assisted development accelerates prototyping while still requiring clear problem definition, human judgement, and disciplined testing.',
      statusNote: 'Draft placeholder · Ready for publication',
      outlinePoints: [
        'Why clarity of requirements matters more than prompt volume',
        'Moving from idea to testable prototype responsibly',
        'Where human architectural oversight remains non-negotiable',
      ],
      editableDraftBody:
        'This is an editable article placeholder created for the JAS Insights & Thought Leadership section. Replace this draft with your finished essay, personal reflections, and confirmed examples via the Content Manager whenever you are ready to publish.',
    },
    {
      id: 'ins-digital-literacy',
      title: 'Why Digital Literacy Matters for the Next Generation',
      category: 'Education & Technology',
      summary:
        'Editable reflection placeholder on preparing young learners not merely to use devices, but to think critically, create responsibly, and navigate digital environments safely.',
      statusNote: 'Draft placeholder · Ready for publication',
      outlinePoints: [
        'Moving classrooms from passive consumption to project-based creation',
        'Connecting computing concepts with everyday problem-solving',
        'Digital safety and ethical awareness for adolescents',
      ],
      editableDraftBody:
        'This is an editable article placeholder. Use the Content Manager to expand this outline with classroom insights, curriculum lessons, and reflections from facilitating computing education.',
    },
    {
      id: 'ins-startup-ideas',
      title: 'Turning Startup Ideas into Testable Products',
      category: 'Entrepreneurship',
      summary:
        'Editable reflection placeholder examining how early-stage builders can test assumptions, narrow MVP scope, and learn from real-world constraints before over-engineering.',
      statusNote: 'Draft placeholder · Ready for publication',
      outlinePoints: [
        'Separating core user pain points from wish-list features',
        'Using discovery research to shape realistic MVP boundaries',
        'Learning quickly from local infrastructure and adoption realities',
      ],
      editableDraftBody:
        'This is an editable article placeholder. Add your personal startup lessons and product strategy frameworks here when ready.',
    },
    {
      id: 'ins-youth-empowerment',
      title: 'The Role of Technology in Youth Empowerment',
      category: 'Youth Empowerment',
      summary:
        'Editable reflection placeholder exploring how thoughtfully designed digital platforms can widen access to emotional literacy, educational tools, and practical digital skills.',
      statusNote: 'Draft placeholder · Ready for publication',
      outlinePoints: [
        'Designing for accessibility, language inclusion, and safety',
        'Balancing innovation with community and educator partnership',
        'Building technology with young people rather than merely for them',
      ],
      editableDraftBody:
        'This is an editable article placeholder. Update this space with your full commentary and documented reflections via the Content Manager.',
    },
    {
      id: 'ins-building-products',
      title: 'What I Am Learning from Building Digital Products',
      category: 'Digital Innovation',
      summary:
        'Editable journal placeholder capturing honest lessons on scoping, iteration, research discipline, and working across multiple disciplines as an independent builder.',
      statusNote: 'Draft placeholder · Ready for publication',
      outlinePoints: [
        'Execution before endless planning',
        'How analytical thinking from Actuarial Science informs product decisions',
        'Why continuous iteration beats waiting for perfection',
      ],
      editableDraftBody:
        'This is an editable article placeholder. Replace with your own dated reflections and build notes as your projects evolve.',
    },
  ],
  contact: {
    professionalEmail: '',
    whatsappNumber: '',
    linkedinUrl: '',
    githubUrl: '',
    otherPlatforms: '',
    locationLabel: 'Ghana · Available for local and international collaboration',
    webhookEndpoint: '',
  },
};
