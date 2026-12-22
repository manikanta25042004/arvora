import type {
  EventRecord,
  InterestCategory,
  LearningPath,
  MentorRecord,
  OpportunityRecord,
  PlatformSettingsRecord,
  WorkEnvironment,
  WorkStyle,
} from '../lib/types';

export const HERO_IMAGE = '/src/assets/images/hero_kids_10_16_1797960018467.jpg';
export const TECH_AI_IMAGE = '/src/assets/images/cat_tech_ai_1797957277691.jpg';
export const ARTS_CREATIVE_IMAGE = '/src/assets/images/cat_arts_creative_1797957276712.jpg';
export const AGRI_SCIENCE_IMAGE = '/src/assets/images/cat_agriculture_science_1797957278382.jpg';
export const MUSIC_IMAGE = '/src/assets/images/cat_music_performance_1797957279314.jpg';
export const COMMUNITY_IMAGE = '/src/assets/images/community_mentorship_1797957278451.jpg';
export const DANCE_IMAGE = '/src/assets/images/cat_dance_kids_1797960019383.jpg';
export const SPORTS_IMAGE = '/src/assets/images/cat_sports_kids_1797960019719.jpg';
export const CONTENT_IMAGE = '/src/assets/images/cat_content_creator_kids_1797960019859.jpg';
export const ENTREPRENEURSHIP_IMAGE = '/src/assets/images/cat_entrepreneurship_kids_1797960021365.jpg';
export const ELECTRONICS_IMAGE = '/src/assets/images/cat_electronics_science_kids_1797960022099.jpg';

export const INTEREST_CATEGORIES: InterestCategory[] = [
  {
    slug: 'music',
    index: '01',
    name: 'Music',
    cluster: 'Creative & Media',
    shortDescription: 'Composition, vocal craft, instrumental practice, and modern audio production.',
    overview:
      'Music connects discipline, ear training, emotion, and storytelling. Whether learning an instrument from scratch or shaping original beats in a digital studio, young musicians build lifelong focus and collaborative fluency.',
    image: MUSIC_IMAGE,
    artTone: 'forest',
    artMotif: 'waveform',
    skills: ['Rhythm & Ear Training', 'Basic Music Theory', 'Songwriting', 'Audio Recording', 'Live Collaboration'],
    resources: [
      { key: 'music-teoria-guide', title: 'Introduction to Scales and Intervals', type: 'Guide', description: 'Foundational self-paced reading on notes, tempo, and chord construction.', url: '', note: 'Starter guide outline · Add curated link in Admin' },
      { key: 'music-home-recording', title: 'Smartphone & Entry Mic Recording Basics', type: 'Article', description: 'Practical room placement and clean vocal capture without expensive gear.', url: '', note: 'Starter guide outline' },
      { key: 'music-ear-practice', title: 'Daily 15-Minute Ear Training Routine', type: 'Guide', description: 'Recognize rhythm patterns and pitch intervals using everyday melodies.', url: '', note: 'Beginner practice plan' },
    ],
    projects: [
      'Record a 60-second original acoustic loop using everyday sounds.',
      'Re-arrange a folk melody into a modern instrumental sketch.',
      'Compose a short theme track for a student short film.',
    ],
    careers: ['Music Composer', 'Sound Designer', 'Audio Engineer', 'Music Educator', 'Live Performer'],
  },
  {
    slug: 'dance',
    index: '02',
    name: 'Dance',
    cluster: 'Creative & Media',
    shortDescription: 'Movement expression, choreography, classical traditions, and stage discipline.',
    overview:
      'Dance develops spatial awareness, endurance, cultural literacy, and confidence under lights. Exploring movement teaches how to translate rhythm and narrative directly through physical craft.',
    image: DANCE_IMAGE,
    imagePosition: 'object-center',
    artTone: 'pine',
    artMotif: 'arcs',
    skills: ['Rhythm & Musicality', 'Choreography Planning', 'Body Alignment', 'Stage Presence', 'Team Synchronization'],
    resources: [
      { key: 'dance-warmup', title: 'Safe Daily Warm-Up & Mobility Sequence', type: 'Guide', description: 'Essential joint preparation and stretching habits for young dancers.', url: '', note: 'Starter guide outline' },
      { key: 'dance-choreo-notes', title: 'Mapping 8-Count Choreography Phrases', type: 'Article', description: 'How to break songs into visual beats, transitions, and formations.', url: '', note: 'Beginner workbook' },
    ],
    projects: [
      'Choreograph a 45-second solo piece responding to a single emotion.',
      'Document the story and origin behind one regional dance form.',
      'Lead a small peer rehearsal session teaching an 8-count routine.',
    ],
    careers: ['Choreographer', 'Performing Artist', 'Movement Director', 'Dance Educator', 'Fitness Specialist'],
  },
  {
    slug: 'photography',
    index: '03',
    name: 'Photography',
    cluster: 'Creative & Media',
    shortDescription: 'Visual framing, natural lighting, documentary storytelling, and color editing.',
    overview:
      'Photography trains you to observe quietly before pressing the shutter. Using either a phone camera or a DSLR, learners discover composition, exposure, portrait ethics, and visual journalism.',
    image: ARTS_CREATIVE_IMAGE,
    imagePosition: 'object-right',
    artTone: 'sage',
    artMotif: 'aperture',
    skills: ['Rule of Thirds & Framing', 'Natural Light Reading', 'Exposure Triangle', 'Story Sequencing', 'Ethical Editing'],
    resources: [
      { key: 'photo-exposure-guide', title: 'Shutter Speed, Aperture & ISO Explained Simply', type: 'Guide', description: 'A visual primer for manual control on cameras and phone pro modes.', url: '', note: 'Starter guide outline' },
      { key: 'photo-daylight-study', title: 'Golden Hour vs. Window Light Exercise', type: 'Article', description: 'Observe how shadow direction shapes portraits and still life.', url: '', note: 'Practice prompt' },
    ],
    projects: [
      'Create a 6-photo essay documenting one morning in your neighborhood.',
      'Shoot the same object under morning, noon, and evening natural light.',
      'Build a clean 12-image beginner portfolio with short captions.',
    ],
    careers: ['Documentary Photographer', 'Editorial Portraitist', 'Photo Editor', 'Visual Archivist', 'Commercial Photographer'],
    relatedPathSlug: 'photographer',
  },
  {
    slug: 'film-making',
    index: '04',
    name: 'Film Making',
    cluster: 'Creative & Media',
    shortDescription: 'Scriptwriting, cinematography, sound design, editing, and visual direction.',
    overview:
      'Filmmaking unites writing, photography, rhythm, and teamwork into moving stories. From one-minute documentaries to short fiction, beginners learn how ideas move from storyboard to final cut.',
    image: ARTS_CREATIVE_IMAGE,
    imagePosition: 'object-center',
    artTone: 'forest',
    artMotif: 'frame',
    skills: ['Storyboarding', 'Shot Composition', 'Audio Capture', 'Video Editing Rhythm', 'Script Structuring'],
    resources: [
      { key: 'film-storyboard', title: 'One-Page Storyboard Template', type: 'Guide', description: 'Sketch scenes, camera angles, and dialogue before filming day.', url: '', note: 'Starter template' },
      { key: 'film-cuts', title: 'Cutting for Rhythm & Clarity', type: 'Article', description: 'Understand J-cuts, L-cuts, and pacing in beginner editing software.', url: '', note: 'Starter guide outline' },
    ],
    projects: [
      'Film a 90-second silent visual story with three shot types.',
      'Record a short documentary interview with a local craftsperson.',
      'Write and storyboard a 3-scene short screenplay.',
    ],
    careers: ['Film Director', 'Cinematographer', 'Video Editor', 'Documentary Producer', 'Screenwriter'],
  },
  {
    slug: 'agriculture-and-farming',
    index: '05',
    name: 'Agriculture and Farming',
    cluster: 'Leadership & Field',
    shortDescription: 'Sustainable soil health, smart irrigation, hydroponics, and agri-innovation.',
    overview:
      'Modern agriculture blends ecological stewardship with sensors, data, and resilient crop design. Young innovators can improve water efficiency, soil regeneration, and local food systems.',
    image: AGRI_SCIENCE_IMAGE,
    artTone: 'moss',
    artMotif: 'rows',
    skills: ['Soil & Compost Science', 'Water Management', 'Crop Planning', 'Hydroponic Basics', 'Agri-Data Observation'],
    resources: [
      { key: 'agri-soil-primer', title: 'Understanding Soil pH, Moisture & Organic Matter', type: 'Guide', description: 'Simple observation methods for evaluating healthy growing beds.', url: '', note: 'Starter guide outline' },
      { key: 'agri-hydroponics', title: 'Small-Scale Home Container & Drip Systems', type: 'Article', description: 'Build water-saving micro-gardens with accessible materials.', url: '', note: 'Hands-on primer' },
    ],
    projects: [
      'Test compost vs. regular garden soil growth across 30 days with logs.',
      'Design a low-cost gravity drip irrigation layout for a balcony or yard.',
      'Map seasonal crop rotation for one local region.',
    ],
    careers: ['Agronomist', 'Precision Agriculture Engineer', 'Sustainable Farm Manager', 'Food Systems Researcher', 'Agri-Entrepreneur'],
    relatedPathSlug: 'modern-agriculture',
  },
  {
    slug: 'electronics',
    index: '06',
    name: 'Electronics',
    cluster: 'Technology & Science',
    shortDescription: 'Circuits, sensors, microcontrollers, hardware prototyping, and repair literacy.',
    overview:
      'Electronics turns invisible electricity into physical tools that sense light, temperature, motion, and sound. Hands-on circuit building develops patience, debugging instincts, and systems thinking.',
    image: ELECTRONICS_IMAGE,
    imagePosition: 'object-left',
    artTone: 'pine',
    artMotif: 'circuit',
    skills: ['Circuit Fundamentals', 'Breadboard Prototyping', 'Multimeter Diagnostics', 'Sensor Integration', 'Soldering Safety'],
    resources: [
      { key: 'elec-ohms-law', title: 'Voltage, Current & Resistance Without Jargon', type: 'Guide', description: 'Visual water-pipe analogies and safe beginner LED circuits.', url: '', note: 'Starter guide outline' },
      { key: 'elec-microcontrollers', title: 'First Microcontroller Blink & Sensor Project', type: 'Article', description: 'Connect a temperature or light sensor and read live numbers.', url: '', note: 'Starter guide outline' },
    ],
    projects: [
      'Build a light-sensitive night lamp circuit on a solderless breadboard.',
      'Create a soil moisture alert device for a potted plant.',
      'Disassemble and document components inside a retired safe household remote.',
    ],
    careers: ['Embedded Systems Engineer', 'Hardware Designer', 'Robotics Technician', 'IoT Developer', 'Electrical Engineer'],
  },
  {
    slug: 'software-development',
    index: '07',
    name: 'Software Development',
    cluster: 'Technology & Science',
    shortDescription: 'Programming logic, Python, web interfaces, problem solving, and real software.',
    overview:
      'Software development lets you turn ideas into tools used by real communities. Starting with clean programming fundamentals and Python gives beginners a clear bridge from curiosity to working applications.',
    image: TECH_AI_IMAGE,
    imagePosition: 'object-left',
    artTone: 'forest',
    artMotif: 'grid',
    skills: ['Logical Thinking', 'Python Programming', 'Web Fundamentals', 'Version Control', 'Debugging'],
    resources: [
      { key: 'dev-python-basics', title: 'Writing Your First Clean Python Script', type: 'Guide', description: 'Variables, loops, functions, and tiny daily exercises.', url: '', note: 'Connected to Python Developer path' },
      { key: 'dev-git-flow', title: 'How Developers Save & Share Code Safely', type: 'Article', description: 'A gentle overview of repositories, commits, and collaboration.', url: '', note: 'Starter guide outline' },
    ],
    projects: [
      'Build a command-line study timer and daily task organizer in Python.',
      'Create a personal portfolio webpage introducing your favorite projects.',
      'Automate a weekly homework or reading checklist spreadsheet.',
    ],
    careers: ['Software Engineer', 'Web Developer', 'Backend Architect', 'Open-Source Maintainer', 'QA Engineer'],
    relatedPathSlug: 'python-developer',
  },
  {
    slug: 'artificial-intelligence',
    index: '08',
    name: 'Artificial Intelligence',
    cluster: 'Technology & Science',
    shortDescription: 'Data reasoning, machine learning foundations, ethics, and responsible AI tools.',
    overview:
      'Artificial intelligence combines math, data quality, programming, and human judgment. Understanding how models learn—and where they fail—prepares students to build thoughtful, fair technology.',
    image: TECH_AI_IMAGE,
    imagePosition: 'object-right',
    artTone: 'pine',
    artMotif: 'nodes',
    skills: ['Data Literacy', 'Probability Basics', 'Python for Data', 'Model Evaluation', 'Responsible AI Ethics'],
    resources: [
      { key: 'ai-foundations', title: 'What Machine Learning Actually Does', type: 'Guide', description: 'Plain-language tour of training data, features, and bias.', url: '', note: 'Starter guide outline' },
      { key: 'ai-ethics-check', title: 'Critical Questions for Responsible AI Use', type: 'Article', description: 'Verify sources, protect privacy, and recognize hallucinations.', url: '', note: 'Reading guide' },
    ],
    projects: [
      'Audit how a familiar recommendation feed predicts your next item.',
      'Build a simple rule-based study advisor using Python dictionaries.',
      'Clean and chart a small open dataset of weather or school books.',
    ],
    careers: ['Machine Learning Engineer', 'Data Analyst', 'AI Ethics Researcher', 'Applied Scientist', 'Product Analyst'],
    relatedPathSlug: 'ai-and-machine-learning',
  },
  {
    slug: 'content-creation',
    index: '09',
    name: 'Content Creation',
    cluster: 'Creative & Media',
    shortDescription: 'Educational storytelling, scripting, audio/video publishing, and audience ethics.',
    overview:
      'Thoughtful content creators translate complex ideas into clear stories, explainers, and essays that teach others. Great creators value clarity, originality, and sustainable publishing habits.',
    image: CONTENT_IMAGE,
    imagePosition: 'object-center',
    artTone: 'alabaster',
    artMotif: 'lines',
    skills: ['Clear Scripting', 'Visual Consistency', 'Short-Form Editing', 'Research & Fact-Checking', 'Community Care'],
    resources: [
      { key: 'content-editorial-plan', title: 'Designing a 4-Week Publishing Rhythm', type: 'Guide', description: 'Balance quality research with realistic student schedules.', url: '', note: 'Starter guide outline' },
      { key: 'content-hook-structure', title: 'Structuring Clear Educational Explainers', type: 'Article', description: 'Hook, context, visual example, and honest takeaway.', url: '', note: 'Writing framework' },
    ],
    projects: [
      'Produce a 3-part mini-series explaining one science or history concept.',
      'Publish a weekly reflection note documenting one new skill learned.',
      'Design cohesive slide visuals for a student club presentation.',
    ],
    careers: ['Digital Storyteller', 'Educational Creator', 'Editorial Strategist', 'Podcast Producer', 'Brand Writer'],
    relatedPathSlug: 'content-creator',
  },
  {
    slug: 'drawing-and-painting',
    index: '10',
    name: 'Drawing and Painting',
    cluster: 'Creative & Media',
    shortDescription: 'Observational sketching, color mixing, illustration, and expressive brushwork.',
    overview:
      'Drawing and painting sharpen visual memory, patience, and spatial proportion. Whether using pencil on notebook paper, watercolor, or digital canvas, regular sketching builds confident creative voice.',
    image: ARTS_CREATIVE_IMAGE,
    imagePosition: 'object-left',
    artTone: 'sage',
    artMotif: 'brush',
    skills: ['Observational Sketching', 'Light & Shadow', 'Color Mixing', 'Perspective Basics', 'Composition'],
    resources: [
      { key: 'art-value-study', title: 'Five-Shade Pencil Value Exercise', type: 'Guide', description: 'Learn depth and form quickly using simple light gradients.', url: '', note: 'Starter exercise' },
      { key: 'art-color-wheel', title: 'Warm vs. Cool Color Mixing Guide', type: 'Article', description: 'Build calm palettes using only primary paints.', url: '', note: 'Starter guide outline' },
    ],
    projects: [
      'Fill 10 pages with 5-minute sketches of everyday desk objects.',
      'Paint the same leaf or doorway using two contrasting palettes.',
      'Illustrate a book cover for your favorite novel or folktale.',
    ],
    careers: ['Illustrator', 'Concept Artist', 'Graphic Designer', 'Fine Artist', 'Art Educator'],
  },
  {
    slug: 'sports',
    index: '11',
    name: 'Sports',
    cluster: 'Leadership & Field',
    shortDescription: 'Athletic discipline, teamwork, coaching fundamentals, and sports science.',
    overview:
      'Sports build resilience, communication under pressure, physical literacy, and mutual respect. Beyond competing on the field, students can explore coaching, sports journalism, and performance analytics.',
    image: SPORTS_IMAGE,
    imagePosition: 'object-center',
    artTone: 'moss',
    artMotif: 'track',
    skills: ['Consistent Training', 'Team Communication', 'Strategy & Tactics', 'Recovery Habits', 'Fair Play Leadership'],
    resources: [
      { key: 'sports-training-log', title: 'Tracking Weekly Effort & Recovery Safely', type: 'Guide', description: 'Record stamina, sleep, hydration, and gradual progress.', url: '', note: 'Beginner log guide' },
      { key: 'sports-tactics', title: 'Analyzing Teamwork & Positioning', type: 'Article', description: 'Watch matches like a coach to understand spacing and timing.', url: '', note: 'Study prompt' },
    ],
    projects: [
      'Design a 4-week beginner stamina journal for one sport.',
      'Analyze one classic match and write three tactical observations.',
      'Organize a friendly peer sports morning focused on sportsmanship.',
    ],
    careers: ['Athlete', 'Sports Coach', 'Physiotherapist', 'Sports Analyst', 'Athletic Director'],
  },
  {
    slug: 'entrepreneurship',
    index: '12',
    name: 'Entrepreneurship',
    cluster: 'Leadership & Field',
    shortDescription: 'Problem discovery, lean prototyping, ethical leadership, and social ventures.',
    overview:
      'Entrepreneurship begins with noticing a real problem in your school or town and testing a thoughtful, small solution. Learners practice listening, budgeting, clear communication, and accountability.',
    image: ENTREPRENEURSHIP_IMAGE,
    imagePosition: 'object-left',
    artTone: 'forest',
    artMotif: 'compass',
    skills: ['Problem Interviews', 'Simple Budgeting', 'Value Proposition', 'Public Speaking', 'Ethical Decision-Making'],
    resources: [
      { key: 'ent-problem-canvas', title: 'One-Page Problem & Solution Canvas', type: 'Guide', description: 'Clarify who faces the problem, what exists now, and what you will test.', url: '', note: 'Starter worksheet' },
      { key: 'ent-interview-guide', title: 'How to Listen Before Building', type: 'Article', description: 'Ask non-leading questions to validate ideas honestly.', url: '', note: 'Field guide' },
    ],
    projects: [
      'Interview five people about one daily inconvenience and summarize patterns.',
      'Draft a realistic micro-budget for a student-led weekend workshop.',
      'Pitch a 2-minute concept solution solving one local school problem.',
    ],
    careers: ['Founder', 'Social Entrepreneur', 'Product Manager', 'Operations Lead', 'Community Organizer'],
    relatedPathSlug: 'entrepreneur',
  },
  {
    slug: 'science-and-research',
    index: '13',
    name: 'Science and Research',
    cluster: 'Technology & Science',
    shortDescription: 'Experimental design, hypothesis testing, observation logs, and literature reviews.',
    overview:
      'Science and research turn curiosity into testable questions. Students learn how to form hypotheses, design fair experiments, document honest measurements, and share findings clearly.',
    image: ELECTRONICS_IMAGE,
    imagePosition: 'object-right',
    artTone: 'alabaster',
    artMotif: 'orbit',
    skills: ['Hypothesis Design', 'Controlled Observation', 'Data Graphing', 'Source Verification', 'Clear Lab Writing'],
    resources: [
      { key: 'sci-method-card', title: 'Designing a Fair Observation Experiment', type: 'Guide', description: 'Separate variables, controls, and repeat measurements.', url: '', note: 'Starter guide outline' },
      { key: 'sci-reading-papers', title: 'How to Read a Short Research Abstract', type: 'Article', description: 'Identify the question, method, sample, and limitation.', url: '', note: 'Study guide' },
    ],
    projects: [
      'Measure natural sunlight intensity across rooms over five days.',
      'Compare water evaporation rates across different container shapes.',
      'Write a 1-page neutral summary of one peer-reviewed youth science topic.',
    ],
    careers: ['Research Scientist', 'Laboratory Analyst', 'Environmental Scientist', 'Science Communicator', 'Biomedical Researcher'],
  },
  {
    slug: 'innovation-and-creative-thinking',
    index: '14',
    name: 'Innovation and Creative Thinking',
    cluster: 'Leadership & Field',
    shortDescription: 'Design thinking, systems mapping, prototyping, and cross-disciplinary imagination.',
    overview:
      'Innovation happens where disciplines overlap—blending art with sensors, ecology with code, or storytelling with education. This path trains flexible problem framing and rapid sketching.',
    image: ENTREPRENEURSHIP_IMAGE,
    imagePosition: 'object-right',
    artTone: 'sage',
    artMotif: 'layers',
    skills: ['Design Thinking', 'Systems Mapping', 'Rapid Sketching', 'Constructive Critique', 'Cross-Domain Synthesis'],
    resources: [
      { key: 'innov-hmw', title: 'Framing "How Might We" Questions', type: 'Guide', description: 'Turn frustrations into open, solvable design prompts.', url: '', note: 'Starter guide outline' },
      { key: 'innov-paper-proto', title: 'Low-Cost Paper & Cardboard Prototyping', type: 'Article', description: 'Test usability ideas in 20 minutes before building digitally.', url: '', note: 'Workshop method' },
    ],
    projects: [
      'Redesign your daily school bag or study desk using a paper sketch model.',
      'Map how two unrelated fields (like music and farming) could inspire one tool.',
      'Run a 30-minute brainstorm journal solving one community accessibility challenge.',
    ],
    careers: ['Design Strategist', 'UX Researcher', 'Innovation Facilitator', 'Industrial Designer', 'Systems Thinker'],
  },
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    slug: 'python-developer',
    title: 'Python Developer',
    categorySlug: 'software-development',
    level: 'Beginner',
    durationLabel: '6 stages · Self-paced',
    summary:
      'Start from zero programming experience and progress cleanly through Python fundamentals, data structures, real projects, and a shareable portfolio.',
    image: TECH_AI_IMAGE,
    artTone: 'forest',
    stages: [
      {
        number: 1,
        title: 'Programming Fundamentals',
        level: 'Beginner',
        description: 'Build clear mental models for instructions, variables, logic flow, and problem breakdown.',
        projectIdea: 'Write a step-by-step plain-English algorithm for sorting your study schedule.',
        lessons: [
          { id: 'py-1-1', title: 'How Computers Follow Instructions', description: 'Understand inputs, processing, memory, and outputs.', resourceLabel: 'Concept Guide', resourceUrl: '', duration: '20 min' },
          { id: 'py-1-2', title: 'Setting Up Your Coding Workspace', description: 'Prepare a clean beginner editor or browser notebook.', resourceLabel: 'Setup Checklist', resourceUrl: '', duration: '25 min' },
          { id: 'py-1-3', title: 'Breaking Big Problems Into Tiny Steps', description: 'Practice pseudocode before touching syntax.', resourceLabel: 'Worksheet', resourceUrl: '', duration: '30 min' },
        ],
      },
      {
        number: 2,
        title: 'Python Basics',
        level: 'Beginner',
        description: 'Learn variables, conditionals, loops, functions, and clean readable syntax.',
        projectIdea: 'Create an interactive quiz script asking five questions and tallying correct answers.',
        lessons: [
          { id: 'py-2-1', title: 'Variables, Types & User Input', description: 'Store text, numbers, and booleans accurately.', resourceLabel: 'Lesson Notes', resourceUrl: '', duration: '35 min' },
          { id: 'py-2-2', title: 'If/Else Decisions & Loops', description: 'Control repetition and branching logic cleanly.', resourceLabel: 'Practice Exercises', resourceUrl: '', duration: '45 min' },
          { id: 'py-2-3', title: 'Writing Reusable Functions', description: 'Organize code into clear, testable blocks.', resourceLabel: 'Starter Lab', resourceUrl: '', duration: '40 min' },
        ],
      },
      {
        number: 3,
        title: 'Data Structures',
        level: 'Intermediate',
        description: 'Organize information effectively with lists, dictionaries, sets, and tuples.',
        projectIdea: 'Build a personal reading tracker storing book titles, authors, and status.',
        lessons: [
          { id: 'py-3-1', title: 'Lists & Tuples in Everyday Code', description: 'Store ordered collections and iterate cleanly.', resourceLabel: 'Lesson Notes', resourceUrl: '', duration: '40 min' },
          { id: 'py-3-2', title: 'Dictionaries & Key-Value Thinking', description: 'Model structured records quickly and readably.', resourceLabel: 'Practice Lab', resourceUrl: '', duration: '45 min' },
          { id: 'py-3-3', title: 'Working With Files Safely', description: 'Read and save CSV or JSON study logs.', resourceLabel: 'Guide', resourceUrl: '', duration: '40 min' },
        ],
      },
      {
        number: 4,
        title: 'Python Libraries',
        level: 'Intermediate',
        description: 'Explore helpful standard and community libraries for automation, data, and APIs.',
        projectIdea: 'Summarize a small sample CSV table and print a clean category breakdown.',
        lessons: [
          { id: 'py-4-1', title: 'Standard Library Essentials', description: 'Use datetime, math, random, and pathlib.', resourceLabel: 'Reference', resourceUrl: '', duration: '35 min' },
          { id: 'py-4-2', title: 'Virtual Environments & Packages', description: 'Keep each project isolated and reproducible.', resourceLabel: 'Guide', resourceUrl: '', duration: '30 min' },
          { id: 'py-4-3', title: 'Intro to Data Handling & Charts', description: 'Inspect simple tables and visualize trends clearly.', resourceLabel: 'Starter Notebook', resourceUrl: '', duration: '50 min' },
        ],
      },
      {
        number: 5,
        title: 'Real-World Projects',
        level: 'Advanced',
        description: 'Combine planning, testing, error handling, and user empathy into complete scripts.',
        projectIdea: 'Ship a command-line study planner with reminders, exportable summaries, and unit tests.',
        lessons: [
          { id: 'py-5-1', title: 'Error Handling & Input Validation', description: 'Write resilient code that recovers gracefully.', resourceLabel: 'Checklist', resourceUrl: '', duration: '40 min' },
          { id: 'py-5-2', title: 'Building & Testing Your Capstone Tool', description: 'Plan scope, write clean modules, and test edge cases.', resourceLabel: 'Project Brief', resourceUrl: '', duration: '90 min' },
        ],
      },
      {
        number: 6,
        title: 'Portfolio Development',
        level: 'Advanced',
        description: 'Present your work honestly with clear documentation, screenshots, and reflections.',
        projectIdea: 'Publish two documented beginner projects with READMEs explaining what you learned.',
        lessons: [
          { id: 'py-6-1', title: 'Writing Honest, Clear READMEs', description: 'Explain problem, design choices, and how to run.', resourceLabel: 'Template', resourceUrl: '', duration: '30 min' },
          { id: 'py-6-2', title: 'Curating Your First Project Showcase', description: 'Select work that demonstrates growth and clarity.', resourceLabel: 'Review Guide', resourceUrl: '', duration: '35 min' },
        ],
      },
    ],
  },
  {
    slug: 'ai-and-machine-learning',
    title: 'AI and Machine Learning',
    categorySlug: 'artificial-intelligence',
    level: 'Intermediate',
    durationLabel: '4 stages · Self-paced',
    summary: 'Demystify data literacy, basic math intuition, model evaluation, and ethical design principles for thoughtful AI builders.',
    artTone: 'pine',
    stages: [
      {
        number: 1,
        title: 'Data & Math Intuition',
        level: 'Beginner',
        description: 'Understand datasets, averages, probability, and why clean data shapes every outcome.',
        projectIdea: 'Audit a small public table for missing values and bias risks.',
        lessons: [
          { id: 'ai-1-1', title: 'What Makes a Dataset Trustworthy?', description: 'Sampling, labeling, and spotting gaps.', resourceLabel: 'Guide', resourceUrl: '', duration: '30 min' },
          { id: 'ai-1-2', title: 'Friendly Probability & Graphs', description: 'Interpret distributions visually.', resourceLabel: 'Notes', resourceUrl: '', duration: '35 min' },
        ],
      },
      {
        number: 2,
        title: 'Core ML Concepts',
        level: 'Intermediate',
        description: 'Compare classification, regression, clustering, and rule-based systems.',
        projectIdea: 'Build a transparent rule-based recommender before using any model.',
        lessons: [
          { id: 'ai-2-1', title: 'Supervised vs. Unsupervised Learning', description: 'Match problem types to honest methods.', resourceLabel: 'Concept Map', resourceUrl: '', duration: '35 min' },
          { id: 'ai-2-2', title: 'Training, Testing & Overfitting', description: 'Prevent memorizing instead of generalizing.', resourceLabel: 'Lab Brief', resourceUrl: '', duration: '45 min' },
        ],
      },
      {
        number: 3,
        title: 'Evaluation & Ethics',
        level: 'Intermediate',
        description: 'Examine fairness, privacy, explainability, and human-in-the-loop review.',
        projectIdea: 'Write a 1-page model card documenting limitations of a sample tool.',
        lessons: [
          { id: 'ai-3-1', title: 'Reading Beyond Single Accuracy Numbers', description: 'Balance precision, recall, and real impact.', resourceLabel: 'Reading', resourceUrl: '', duration: '35 min' },
          { id: 'ai-3-2', title: 'Designing Privacy-Safe Youth Tools', description: 'Collect only what is truly necessary.', resourceLabel: 'Ethics Checklist', resourceUrl: '', duration: '30 min' },
        ],
      },
      {
        number: 4,
        title: 'Applied Mini-Project',
        level: 'Advanced',
        description: 'Scope, build, test, and communicate a small responsible data prototype.',
        projectIdea: 'Present a documented dataset exploration with honest conclusions.',
        lessons: [
          { id: 'ai-4-1', title: 'Documenting Your Findings Clearly', description: 'Share assumptions, visuals, and next questions.', resourceLabel: 'Showcase Brief', resourceUrl: '', duration: '60 min' },
        ],
      },
    ],
  },
  {
    slug: 'photographer',
    title: 'Photographer',
    categorySlug: 'photography',
    level: 'Beginner',
    durationLabel: '4 stages · Self-paced',
    summary: 'Master composition, natural light reading, ethical documentary storytelling, and building a calm, cohesive visual portfolio.',
    image: ARTS_CREATIVE_IMAGE,
    artTone: 'sage',
    stages: [
      {
        number: 1,
        title: 'Seeing With Light',
        level: 'Beginner',
        description: 'Train observation of direction, shadow, color temperature, and quiet moments.',
        projectIdea: 'Capture 10 images using only window light in one room.',
        lessons: [
          { id: 'ph-1-1', title: 'Reading Hard vs. Soft Daylight', description: 'Use clouds, curtains, and golden hour effectively.', resourceLabel: 'Field Card', resourceUrl: '', duration: '25 min' },
          { id: 'ph-1-2', title: 'Simple Framing & Negative Space', description: 'Remove distractions before clicking.', resourceLabel: 'Guide', resourceUrl: '', duration: '30 min' },
        ],
      },
      {
        number: 2,
        title: 'Camera Control',
        level: 'Beginner',
        description: 'Gain steady manual intuition over shutter speed, aperture, focus, and exposure.',
        projectIdea: 'Freeze motion and capture gentle blur on the same moving subject.',
        lessons: [
          { id: 'ph-2-1', title: 'Exposure Triangle Fundamentals', description: 'Balance brightness, depth, and motion.', resourceLabel: 'Primer', resourceUrl: '', duration: '40 min' },
          { id: 'ph-2-2', title: 'Phone Pro Mode & Stability', description: 'Sharp handheld results with accessible gear.', resourceLabel: 'Checklist', resourceUrl: '', duration: '25 min' },
        ],
      },
      {
        number: 3,
        title: 'Visual Storytelling',
        level: 'Intermediate',
        description: 'Sequence wide, medium, and detail frames respectfully with honest captions.',
        projectIdea: 'Document one local craft or school club in a 6-photo essay.',
        lessons: [
          { id: 'ph-3-1', title: 'Consent & Documentary Ethics', description: 'Ask clearly and represent people with dignity.', resourceLabel: 'Ethics Guide', resourceUrl: '', duration: '25 min' },
          { id: 'ph-3-2', title: 'Editing a Cohesive Sequence', description: 'Select the strongest frames and cut repetition.', resourceLabel: 'Review Sheet', resourceUrl: '', duration: '35 min' },
        ],
      },
      {
        number: 4,
        title: 'Portfolio Presentation',
        level: 'Intermediate',
        description: 'Curate consistent color grading and present work cleanly online or in print.',
        projectIdea: 'Assemble a 12-photo curated gallery with concise reflections.',
        lessons: [
          { id: 'ph-4-1', title: 'Subtle, Natural Color Adjustments', description: 'Avoid over-processing; preserve texture.', resourceLabel: 'Editing Notes', resourceUrl: '', duration: '30 min' },
        ],
      },
    ],
  },
  {
    slug: 'content-creator',
    title: 'Content Creator',
    categorySlug: 'content-creation',
    level: 'Beginner',
    durationLabel: '3 stages · Self-paced',
    summary: 'Learn research-backed scripting, clear visual framing, sustainable schedules, and honest educational publishing.',
    artTone: 'alabaster',
    stages: [
      {
        number: 1,
        title: 'Finding Your Voice & Topic',
        level: 'Beginner',
        description: 'Define who you want to help, what you genuinely enjoy researching, and what format fits.',
        projectIdea: 'Write three concise topic outlines answering common beginner questions.',
        lessons: [
          { id: 'cc-1-1', title: 'Clarity Over Algorithms', description: 'Choose subjects you care to study deeply.', resourceLabel: 'Workbook', resourceUrl: '', duration: '25 min' },
          { id: 'cc-1-2', title: 'Honest Research & Citation Habits', description: 'Double-check facts before hitting publish.', resourceLabel: 'Checklist', resourceUrl: '', duration: '30 min' },
        ],
      },
      {
        number: 2,
        title: 'Scripting & Recording Basics',
        level: 'Intermediate',
        description: 'Shape tight scripts, steady audio, readable captions, and calm visual pacing.',
        projectIdea: 'Record and edit a 60-second explainer using natural daylight and clear voice.',
        lessons: [
          { id: 'cc-2-1', title: 'One-Idea-Per-Piece Structure', description: 'Open directly, illustrate clearly, conclude calmly.', resourceLabel: 'Template', resourceUrl: '', duration: '35 min' },
          { id: 'cc-2-2', title: 'Audio Clarity Before Fancy Cameras', description: 'Quiet spaces make beginner videos feel pro.', resourceLabel: 'Guide', resourceUrl: '', duration: '25 min' },
        ],
      },
      {
        number: 3,
        title: 'Consistent Publishing & Reflection',
        level: 'Intermediate',
        description: 'Build healthy creative routines and review audience feedback thoughtfully.',
        projectIdea: 'Complete a realistic 4-week mini publishing sprint without burnout.',
        lessons: [
          { id: 'cc-3-1', title: 'Reviewing What Helped Viewers', description: 'Look at comprehension, not vanity counts.', resourceLabel: 'Reflection Sheet', resourceUrl: '', duration: '30 min' },
        ],
      },
    ],
  },
  {
    slug: 'entrepreneur',
    title: 'Entrepreneur',
    categorySlug: 'entrepreneurship',
    level: 'Beginner',
    durationLabel: '4 stages · Self-paced',
    summary: 'Move from observing real community problems to talking with users, prototyping affordably, and pitching with clarity.',
    artTone: 'forest',
    stages: [
      {
        number: 1,
        title: 'Problem Discovery',
        level: 'Beginner',
        description: 'Spot meaningful everyday friction and listen before jumping to solutions.',
        projectIdea: 'Document five honest conversations about a local school or town challenge.',
        lessons: [
          { id: 'en-1-1', title: 'Finding Worthwhile Problems', description: 'Start small, local, and concrete.', resourceLabel: 'Field Notes', resourceUrl: '', duration: '30 min' },
          { id: 'en-1-2', title: 'Non-Leading Interview Questions', description: 'Ask about past actions instead of opinions.', resourceLabel: 'Question List', resourceUrl: '', duration: '25 min' },
        ],
      },
      {
        number: 2,
        title: 'Simple Solution Prototyping',
        level: 'Beginner',
        description: 'Sketch and test the smallest honest version that helps one person.',
        projectIdea: 'Draft a one-page service poster or paper prototype and test it with peers.',
        lessons: [
          { id: 'en-2-1', title: 'Scoping a Tiny First Pilot', description: 'Learn quickly without heavy spending.', resourceLabel: 'Canvas', resourceUrl: '', duration: '35 min' },
        ],
      },
      {
        number: 3,
        title: 'Ethics, Cost & Teamwork',
        level: 'Intermediate',
        description: 'Track basic expenses, divide responsibilities fairly, and serve users honestly.',
        projectIdea: 'Create a simple income-and-cost table for a small student initiative.',
        lessons: [
          { id: 'en-3-1', title: 'Basic Budgeting & Transparency', description: 'Understand fixed costs, value, and sustainability.', resourceLabel: 'Sheet Outline', resourceUrl: '', duration: '40 min' },
        ],
      },
      {
        number: 4,
        title: 'Story & Pitch',
        level: 'Intermediate',
        description: 'Present your problem, learning, and next step clearly in under three minutes.',
        projectIdea: 'Record a calm 2-minute summary sharing what worked and what changed.',
        lessons: [
          { id: 'en-4-1', title: 'Clear 5-Slide Pitch Structure', description: 'Problem, insight, prototype, evidence, next step.', resourceLabel: 'Slide Guide', resourceUrl: '', duration: '35 min' },
        ],
      },
    ],
  },
  {
    slug: 'modern-agriculture',
    title: 'Modern Agriculture',
    categorySlug: 'agriculture-and-farming',
    level: 'Beginner',
    durationLabel: '4 stages · Self-paced',
    summary: 'Connect ecological soil care, efficient water design, small-space hydroponics, and thoughtful farm observation logs.',
    image: AGRI_SCIENCE_IMAGE,
    artTone: 'moss',
    stages: [
      {
        number: 1,
        title: 'Soil & Living Ecosystems',
        level: 'Beginner',
        description: 'Observe texture, moisture retention, composting, and plant health signals.',
        projectIdea: 'Keep a 14-day soil moisture and seedling observation notebook.',
        lessons: [
          { id: 'ag-1-1', title: 'What Healthy Soil Contains', description: 'Minerals, microbes, air, and organic matter.', resourceLabel: 'Primer', resourceUrl: '', duration: '30 min' },
          { id: 'ag-1-2', title: 'Composting Basics at Home or School', description: 'Balance greens, browns, airflow, and moisture.', resourceLabel: 'Guide', resourceUrl: '', duration: '25 min' },
        ],
      },
      {
        number: 2,
        title: 'Water-Wise Irrigation',
        level: 'Intermediate',
        description: 'Design simple drip lines and mulching habits to lower water waste.',
        projectIdea: 'Sketch a small gravity-fed drip layout for five planters.',
        lessons: [
          { id: 'ag-2-1', title: 'Mulch, Shade & Timing', description: 'Reduce evaporation without extra machinery.', resourceLabel: 'Field Card', resourceUrl: '', duration: '30 min' },
        ],
      },
      {
        number: 3,
        title: 'Hydroponics & Sensors',
        level: 'Intermediate',
        description: 'Explore nutrient water systems and basic light/temperature monitoring.',
        projectIdea: 'Document light hours and water levels for a small herb container.',
        lessons: [
          { id: 'ag-3-1', title: 'Intro to Nutrient Film & Wick Systems', description: 'Compare simple low-power growing setups.', resourceLabel: 'Diagram Notes', resourceUrl: '', duration: '35 min' },
        ],
      },
      {
        number: 4,
        title: 'Local Food Systems & Planning',
        level: 'Advanced',
        description: 'Connect growing calendars, storage, and community nutrition resilience.',
        projectIdea: 'Map a seasonal harvest calendar tailored to your climate.',
        lessons: [
          { id: 'ag-4-1', title: 'Seasonal Planning & Resilience', description: 'Balance yield, soil recovery, and diversity.', resourceLabel: 'Worksheet', resourceUrl: '', duration: '40 min' },
        ],
      },
    ],
  },
];

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettingsRecord = {
  heroHeadline: 'Your Dreams Deserve a Direction.',
  heroSubtext:
    'Discover what inspires you. Explore what you can become. Build the future you imagine with ARVORA.',
  impactStudentsLabel: 'Editable',
  impactMentorsLabel: 'Editable',
  impactPathsLabel: '6 Active',
  impactOpportunitiesLabel: 'Editable',
  impactDisclaimer:
    'Placeholder indicators only. Administrators can replace these labels with verified program totals inside the Admin Dashboard as ARVORA grows.',
};

export const STARTER_OPPORTUNITIES: Omit<OpportunityRecord, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'demo-opp-python-camp',
    title: 'Beginner Python & Problem-Solving Study Circle',
    description:
      'Sample demonstration listing illustrating how guided peer coding circles appear in ARVORA. Replace with verified cohort details before public launch.',
    type: 'Workshop',
    categorySlug: 'software-development',
    eligibility: 'Students aged 14–20 (No prior coding needed)',
    provider: 'ARVORA Demonstration Entry',
    applicationLink: '',
    deadline: 'TBD (Placeholder)',
    verificationStatus: 'Demonstration Placeholder',
    published: true,
  },
  {
    id: 'demo-opp-youth-scholarship',
    title: 'Annual Youth Creative & STEM Micro-Grant (Template)',
    description:
      'Template placeholder demonstrating how scholarship opportunities display eligibility, deadlines, and verification status. No active funding is implied.',
    type: 'Scholarship',
    categorySlug: 'innovation-and-creative-thinking',
    eligibility: 'High school and undergraduate learners',
    provider: 'ARVORA Demonstration Entry',
    applicationLink: '',
    deadline: 'TBD (Placeholder)',
    verificationStatus: 'Demonstration Placeholder',
    published: true,
  },
  {
    id: 'demo-opp-agri-lab',
    title: 'Sustainable Campus Gardening Open Workshop',
    description:
      'Demonstration template for local hands-on agriculture and soil science learning sessions.',
    type: 'Workshop',
    categorySlug: 'agriculture-and-farming',
    eligibility: 'Open to beginners and educators',
    provider: 'ARVORA Demonstration Entry',
    applicationLink: '',
    deadline: 'TBD (Placeholder)',
    verificationStatus: 'Demonstration Placeholder',
    published: true,
  },
  {
    id: 'demo-opp-photo-challenge',
    title: 'Everyday Light Documentary Photography Showcase',
    description:
      'Sample competition listing showing how visual arts calls appear once reviewed by administrators.',
    type: 'Competition',
    categorySlug: 'photography',
    eligibility: 'Ages 13–22 · Phone or camera welcome',
    provider: 'ARVORA Demonstration Entry',
    applicationLink: '',
    deadline: 'TBD (Placeholder)',
    verificationStatus: 'Demonstration Placeholder',
    published: true,
  },
  {
    id: 'demo-opp-open-course',
    title: 'Introduction to Data Literacy & Responsible AI',
    description:
      'Placeholder course card ready to link to verified open-access educational syllabi once approved by ARVORA editors.',
    type: 'Course',
    categorySlug: 'artificial-intelligence',
    eligibility: 'Self-paced · All ages',
    provider: 'ARVORA Demonstration Entry',
    applicationLink: '',
    deadline: 'Rolling (Placeholder)',
    verificationStatus: 'Demonstration Placeholder',
    published: true,
  },
  {
    id: 'demo-opp-hackathon',
    title: 'Community Solutions Weekend Buildathon (Sample)',
    description:
      'Sample team hackathon entry demonstrating how interdisciplinary youth collaboration events are listed.',
    type: 'Hackathon',
    categorySlug: 'entrepreneurship',
    eligibility: 'Teams of 2–4 students',
    provider: 'ARVORA Demonstration Entry',
    applicationLink: '',
    deadline: 'TBD (Placeholder)',
    verificationStatus: 'Demonstration Placeholder',
    published: true,
  },
];

export const STARTER_EVENTS: Omit<EventRecord, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'demo-evt-orientation',
    title: 'ARVORA Welcome & Interest Mapping Session (Sample)',
    description:
      'Interactive walkthrough helping new students reflect on curiosity, choose a first learning path, and ask questions safely.',
    dateLabel: 'Schedule TBD (Demo)',
    format: 'Online',
    categorySlug: 'innovation-and-creative-thinking',
    isDemo: true,
    published: true,
  },
  {
    id: 'demo-evt-storytellers',
    title: 'Visual Storytelling & Photography Critique Circle (Sample)',
    description:
      'Supportive small-group review of beginner photo essays and short film storyboards.',
    dateLabel: 'Schedule TBD (Demo)',
    format: 'Online',
    categorySlug: 'photography',
    isDemo: true,
    published: true,
  },
  {
    id: 'demo-evt-builders',
    title: 'First Circuits & Python Builders Night (Sample)',
    description:
      'Collaborative beginner showcase sharing simple breadboard experiments and starter Python scripts.',
    dateLabel: 'Schedule TBD (Demo)',
    format: 'Hybrid',
    categorySlug: 'electronics',
    isDemo: true,
    published: true,
  },
];

export const STARTER_MENTORS: Omit<MentorRecord, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'demo-mentor-tech',
    ownerId: 'demo-mentor-owner-1',
    displayName: 'Ananya Rao (Demo Mentor Profile)',
    roleTitle: 'Software Engineer · Sample Profile',
    expertise: 'Python, beginner project planning, and study habits',
    categories: ['software-development', 'artificial-intelligence'],
    experience:
      'Demonstration profile illustrating how approved mentors appear in ARVORA without exposing private email addresses or phone numbers.',
    guidanceAreas: 'First coding roadmaps, portfolio reviews, debugging confidence',
    availability: 'Sample: 2 hours / month',
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'demo-mentor-creative',
    ownerId: 'demo-mentor-owner-2',
    displayName: 'Rohan Mehta (Demo Mentor Profile)',
    roleTitle: 'Visual Storyteller · Sample Profile',
    expertise: 'Documentary photography, framing, and short film editing',
    categories: ['photography', 'film-making', 'content-creation'],
    experience:
      'Demonstration profile showing how arts and media mentors describe their experience and guidance style for teenagers and young creators.',
    guidanceAreas: 'Beginner camera habits, photo essays, clear storytelling',
    availability: 'Sample: Bi-weekly Q&A',
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'demo-mentor-agri',
    ownerId: 'demo-mentor-owner-3',
    displayName: 'Lakshmi Nair (Demo Mentor Profile)',
    roleTitle: 'Agri-Science Educator · Sample Profile',
    expertise: 'Soil health, sustainable growing, and youth research logs',
    categories: ['agriculture-and-farming', 'science-and-research'],
    experience:
      'Demonstration profile representing mentors supporting field experiments, greenhouse literacy, and science fair planning.',
    guidanceAreas: 'School experiments, hydroponic starters, research documentation',
    availability: 'Sample: 1 session / month',
    status: 'approved',
    isDemo: true,
  },
];

export const DISCOVERY_ACTIVITIES: { id: string; label: string; tags: string[] }[] = [
  { id: 'coding', label: 'Writing code or building apps', tags: ['software-development', 'artificial-intelligence'] },
  { id: 'tinkering', label: 'Taking apart gadgets & circuits', tags: ['electronics', 'science-and-research'] },
  { id: 'camera', label: 'Shooting photos or short videos', tags: ['photography', 'film-making', 'content-creation'] },
  { id: 'sketching', label: 'Drawing, painting, or designing', tags: ['drawing-and-painting', 'innovation-and-creative-thinking'] },
  { id: 'music_move', label: 'Playing music or practicing dance', tags: ['music', 'dance'] },
  { id: 'plants', label: 'Growing plants or exploring nature', tags: ['agriculture-and-farming', 'science-and-research'] },
  { id: 'ideas', label: 'Organizing teams or pitching ideas', tags: ['entrepreneurship', 'innovation-and-creative-thinking'] },
  { id: 'athletics', label: 'Training, sports, and teamwork', tags: ['sports'] },
];

export const DISCOVERY_SUBJECTS: { id: string; label: string; tags: string[] }[] = [
  { id: 'math', label: 'Mathematics & logic', tags: ['software-development', 'artificial-intelligence', 'science-and-research'] },
  { id: 'physics', label: 'Physics & engineering', tags: ['electronics', 'science-and-research', 'sports'] },
  { id: 'biology', label: 'Biology & ecology', tags: ['agriculture-and-farming', 'science-and-research'] },
  { id: 'arts', label: 'Visual arts & media', tags: ['drawing-and-painting', 'photography', 'film-making'] },
  { id: 'music_lit', label: 'Music & storytelling', tags: ['music', 'dance', 'content-creation'] },
  { id: 'econ', label: 'Economics & leadership', tags: ['entrepreneurship', 'content-creation', 'innovation-and-creative-thinking'] },
];

export const DISCOVERY_SKILLS: { id: string; label: string; tags: string[] }[] = [
  { id: 'python', label: 'Programming & automation', tags: ['software-development', 'artificial-intelligence'] },
  { id: 'storytelling', label: 'Storytelling & public speaking', tags: ['content-creation', 'film-making', 'entrepreneurship'] },
  { id: 'hardware', label: 'Hands-on building & prototyping', tags: ['electronics', 'innovation-and-creative-thinking'] },
  { id: 'visual', label: 'Visual composition & editing', tags: ['photography', 'drawing-and-painting', 'film-making'] },
  { id: 'research', label: 'Research & clear analysis', tags: ['science-and-research', 'artificial-intelligence', 'agriculture-and-farming'] },
  { id: 'discipline', label: 'Physical rhythm & coaching', tags: ['dance', 'sports', 'music'] },
];

export const WORK_STYLE_MAP: Record<WorkStyle, { label: string; description: string; tags: string[] }> = {
  creating: { label: 'Creating', description: 'Imagining original stories, art, videos, or sounds', tags: ['photography', 'film-making', 'drawing-and-painting', 'content-creation'] },
  building: { label: 'Building', description: 'Constructing working tools, code, circuits, or farms', tags: ['software-development', 'electronics', 'agriculture-and-farming'] },
  researching: { label: 'Researching', description: 'Observing carefully, testing ideas, and finding truth', tags: ['science-and-research', 'artificial-intelligence', 'agriculture-and-farming'] },
  performing: { label: 'Performing', description: 'Sharing energy, rhythm, craft, and presence live', tags: ['music', 'dance', 'sports'] },
  solving: { label: 'Solving problems', description: 'Untangling challenges and organizing thoughtful solutions', tags: ['entrepreneurship', 'innovation-and-creative-thinking', 'software-development'] },
};

export const WORK_ENV_MAP: Record<WorkEnvironment, { label: string; tags: string[] }> = {
  studio: { label: 'Creative studio', tags: ['photography', 'film-making', 'drawing-and-painting', 'music', 'dance'] },
  lab: { label: 'Lab or workbench', tags: ['electronics', 'science-and-research', 'artificial-intelligence'] },
  outdoors: { label: 'Outdoors & field', tags: ['agriculture-and-farming', 'sports', 'photography'] },
  software: { label: 'Digital workspace', tags: ['software-development', 'artificial-intelligence', 'content-creation'] },
  community: { label: 'Team & community space', tags: ['entrepreneurship', 'innovation-and-creative-thinking', 'sports', 'music'] },
};

export function computeRuleBasedRecommendations(input: {
  activities: string[];
  subjects: string[];
  workStyle: WorkStyle;
  desiredSkills: string[];
  workEnvironment: WorkEnvironment;
}): {
  recommendedCategories: string[];
  recommendedPaths: string[];
  explanation: { slug: string; score: number; name: string }[];
} {
  const scores: Record<string, number> = {};
  const bump = (tags: string[], weight: number) => {
    for (const slug of tags) {
      scores[slug] = (scores[slug] || 0) + weight;
    }
  };

  for (const actId of input.activities) {
    const found = DISCOVERY_ACTIVITIES.find((a) => a.id === actId);
    if (found) bump(found.tags, 3);
  }
  for (const subId of input.subjects) {
    const found = DISCOVERY_SUBJECTS.find((s) => s.id === subId);
    if (found) bump(found.tags, 2);
  }
  for (const skId of input.desiredSkills) {
    const found = DISCOVERY_SKILLS.find((s) => s.id === skId);
    if (found) bump(found.tags, 2);
  }
  bump(WORK_STYLE_MAP[input.workStyle].tags, 3);
  bump(WORK_ENV_MAP[input.workEnvironment].tags, 2);

  const ranked = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([slug, score]) => ({
      slug,
      score,
      name: INTEREST_CATEGORIES.find((c) => c.slug === slug)?.name || slug,
    }));

  const fallbackSlugs = ranked.length > 0 ? ranked.map((r) => r.slug) : ['software-development', 'photography', 'entrepreneurship'];

  const pathSet = new Set<string>();
  for (const slug of fallbackSlugs) {
    const cat = INTEREST_CATEGORIES.find((c) => c.slug === slug);
    if (cat?.relatedPathSlug) pathSet.add(cat.relatedPathSlug);
  }
  if (pathSet.size < 2) {
    pathSet.add('python-developer');
    pathSet.add('entrepreneur');
  }

  return {
    recommendedCategories: fallbackSlugs,
    recommendedPaths: Array.from(pathSet).slice(0, 4),
    explanation: ranked,
  };
}

export function getCategoryBySlug(slug: string): InterestCategory | undefined {
  return INTEREST_CATEGORIES.find((c) => c.slug === slug);
}

export function getPathBySlug(slug: string): LearningPath | undefined {
  return LEARNING_PATHS.find((p) => p.slug === slug);
}

export function getTotalLessons(path: LearningPath): number {
  return path.stages.reduce((acc, s) => acc + s.lessons.length, 0);
}
