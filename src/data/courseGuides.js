export function toCourseSlug(value = '') {
  return value
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const courseGuides = {
  australia: {
    nursing: {
      courseName: 'Nursing',
      countryName: 'Australia',
      sourceUrl: 'https://www.idp.com/india/study-in-australia/bachelors-of-nursing/',
      whyStudy: [
        'Australia is one of the most popular destinations for international students who want to build a successful career in healthcare.',
        'Australian universities provide globally recognized nursing education with internationally respected qualifications.',
        'Nursing programs include extensive clinical placements in hospitals and healthcare facilities.',
        'Nursing is one of the most in-demand professions in Australia, with strong job opportunities after graduation.',
        'Registered nurses can earn competitive salaries, from around AUD $65,000 to $100,000+ depending on specialization and experience.',
        'International students can work part-time while studying to gain experience and support living expenses.',
        'Nursing can align with skilled migration pathways after gaining relevant work experience.',
        'Australian nursing qualifications are respected globally, supporting international career mobility.',
      ],
      cheapestUniversities: [
        { name: 'Federation University Australia', tuition: '~27,600', location: 'Victoria', link: 'https://www.federation.edu.au/' },
        { name: 'University of Southern Queensland', tuition: '~28,800', location: 'Queensland', link: 'https://www.unisq.edu.au/' },
        { name: 'Charles Sturt University', tuition: '~29,200', location: 'NSW', link: 'https://www.csu.edu.au/' },
        { name: 'CQUniversity Australia', tuition: '~29,600', location: 'Queensland', link: 'https://www.cqu.edu.au/' },
        { name: 'Southern Cross University', tuition: '~28,000', location: 'NSW / QLD', link: 'https://www.scu.edu.au/' },
        { name: 'Charles Darwin University', tuition: '~26,000', location: 'Northern Territory', link: 'https://www.cdu.edu.au/' },
        { name: 'University of the Sunshine Coast', tuition: '~31,000', location: 'Queensland', link: 'https://www.usc.edu.au/' },
        { name: 'University of New England', tuition: '~30,400', location: 'NSW', link: 'https://www.une.edu.au/' },
        { name: 'Western Sydney University', tuition: '~34,000 (often scholarship available)', location: 'NSW', link: 'https://www.westernsydney.edu.au/' },
        { name: 'Central Queensland University', tuition: '~33,450', location: 'Queensland', link: 'https://www.cqu.edu.au/' },
        { name: 'James Cook University', tuition: '~34,960', location: 'Queensland', link: 'https://www.jcu.edu.au/' },
        { name: 'Flinders University', tuition: '~38,300', location: 'South Australia', link: 'https://www.flinders.edu.au/' },
        { name: 'Edith Cowan University', tuition: '~40,800', location: 'Western Australia', link: 'https://www.ecu.edu.au/' },
        { name: 'University of Tasmania', tuition: '~35,950', location: 'Tasmania', link: 'https://www.utas.edu.au/' },
        { name: 'Victoria University', tuition: '~30,000 - 32,000', location: 'Melbourne', link: 'https://www.vu.edu.au/' },
      ],
      budgetOptions: [
        'Federation University Australia',
        'Charles Darwin University',
        'University of Southern Queensland',
        'CQUniversity Australia',
        'Southern Cross University',
      ],
      programs: [
        {
          title: 'Bachelor of Nursing',
          duration: '3 years full-time',
          details: [
            'Prepares students to become Registered Nurses (RN) in Australia.',
            'Includes theory, clinical simulation, and hospital placements.',
          ],
        },
        {
          title: 'Master of Nursing / Master of Nursing Practice',
          duration: '1.5-2 years',
          details: [
            'Designed for students with a non-nursing bachelor degree (pre-registration) and for registered nurses seeking specialization.',
            'Graduates of accredited programs can apply for registration with AHPRA.',
          ],
        },
      ],
      tuition: [
        'Bachelor of Nursing: AUD 28,000 - 42,000 / year',
        'Master of Nursing: AUD 36,000 - 50,000 / year',
        'Example: Bachelor of Nursing at Adelaide University can be around AUD $46,700 per year.',
        'Scholarships of 20-30% are often available at many universities.',
      ],
      admission: {
        bachelor: [
          'Completion of Year 12 or equivalent',
          'Science subjects (Biology preferred)',
          'Minimum 60-70% academic score',
        ],
        master: [
          'Bachelor degree (science/health preferred)',
          'Minimum 60-70% GPA equivalent',
        ],
      },
      englishAndClinical: [
        'IELTS: Overall 7.0',
        'PTE Academic: 65-66 overall',
        'TOEFL iBT: around 94',
        'Many programs require strong band-level English scores for professional registration.',
        'Mandatory clinical placements: typically 800-1000 hours during the degree.',
        'Simulation labs and real hospital training are core parts of the program.',
      ],
      topUniversities: [
        'University of Sydney',
        'Monash University',
        'University of Queensland',
        'Deakin University',
        'Griffith University',
      ],
      careerPaths: [
        'Registered Nurse (RN)',
        'Clinical Nurse',
        'Community Health Nurse',
        'Mental Health Nurse',
        'Aged Care Nurse',
        'Emergency / ICU Nurse',
      ],
      employers: [
        'Hospitals',
        'Aged care facilities',
        'Community health centres',
        'Private clinics',
      ],
    },
    'social-work': {
      courseName: 'Social Work',
      countryName: 'Australia',
      sourceUrl: 'https://www.idp.com/india/study-in-australia/',
      whyStudy: [
        'Australia offers globally respected social work qualifications with strong professional standards.',
        'Programs combine academic learning with supervised field education in real community settings.',
        'Social workers are in demand across healthcare, child protection, schools, and mental health services.',
        'The profession provides meaningful career pathways focused on community impact and social justice.',
        'International students can gain practical skills through placements and applied case-based learning.',
        'Graduates can pursue registration and long-term career opportunities across Australian states and territories.',
      ],
      cheapestUniversities: [
        { name: 'Charles Sturt University', tuition: '~29,000', location: 'NSW', link: 'https://www.csu.edu.au/' },
        { name: 'Southern Cross University', tuition: '~29,000', location: 'NSW / QLD', link: 'https://www.scu.edu.au/' },
        { name: 'Federation University Australia', tuition: '~28,000', location: 'Victoria', link: 'https://www.federation.edu.au/' },
        { name: 'University of the Sunshine Coast', tuition: '~30,000', location: 'Queensland', link: 'https://www.usc.edu.au/' },
        { name: 'Western Sydney University', tuition: '~33,000', location: 'NSW', link: 'https://www.westernsydney.edu.au/' },
        { name: 'University of Tasmania', tuition: '~34,000', location: 'Tasmania', link: 'https://www.utas.edu.au/' },
        { name: 'Australian Catholic University', tuition: '~31,000', location: 'Multi-city', link: 'https://www.acu.edu.au/' },
      ],
      budgetOptions: [
        'Federation University Australia',
        'Charles Sturt University',
        'Southern Cross University',
        'University of the Sunshine Coast',
      ],
      programs: [
        {
          title: 'Bachelor of Social Work',
          duration: '4 years full-time',
          details: [
            'Focuses on counseling, case management, community practice, and policy knowledge.',
            'Includes mandatory supervised field placements in human services settings.',
          ],
        },
        {
          title: 'Master of Social Work (Qualifying)',
          duration: '2 years full-time',
          details: [
            'Designed for students with a non-social-work bachelor degree.',
            'Leads to professional qualification pathway for social work practice in Australia.',
          ],
        },
      ],
      tuition: [
        'Bachelor of Social Work: AUD 28,000 - 40,000 / year',
        'Master of Social Work (Qualifying): AUD 32,000 - 46,000 / year',
        'Scholarships of 15-30% may be available depending on university and intake.',
      ],
      admission: {
        bachelor: [
          'Completion of Year 12 or equivalent qualification',
          'Minimum 60-70% academic score (varies by university)',
          'Some universities may require statement of purpose or interview',
        ],
        master: [
          'Completed bachelor degree in any discipline',
          'Minimum GPA equivalent to university entry requirements',
          'Relevant experience can strengthen the application profile',
        ],
      },
      englishAndClinical: [
        'IELTS: Overall 7.0 (some universities require no band less than 7.0)',
        'PTE Academic: around 65+ overall',
        'TOEFL iBT: accepted by many universities with equivalent scores',
        'Mandatory field education placements are required for course completion.',
        'Placements are usually completed across different service contexts under supervision.',
      ],
      topUniversities: [
        'University of Melbourne',
        'Monash University',
        'University of Sydney',
        'University of Queensland',
        'Australian Catholic University',
      ],
      careerPaths: [
        'Clinical Social Worker',
        'Child Protection Officer',
        'Community Development Worker',
        'Mental Health Social Worker',
        'Hospital Social Worker',
        'School Social Worker',
      ],
      employers: [
        'Public hospitals and health networks',
        'Government family and child services',
        'Community and nonprofit organizations',
        'Schools and youth services',
      ],
    },
  },
  "new-zealand": {
     nursing: {
    courseName: 'Nursing',
    countryName: 'New Zealand',
    qualification: 'Bachelor of Nursing (Level 7)',
    whyStudy: [
      'Leads to registration as a Registered Nurse with the Nursing Council of New Zealand.',
      'Ongoing demand for nurses across hospitals, aged care, community health, and primary healthcare settings.',
      'Extensive clinical placements build hands-on, job-ready experience.',
    ],
    programs: [
      {
        title: 'Bachelor of Nursing',
        duration: '3 years full-time',
        details: [
          'Level 7 qualification with extensive clinical placements in hospitals and healthcare settings.',
          'Graduates are eligible to sit the Nursing Council registration examination and become a Registered Nurse in New Zealand.',
        ],
      },
    ],
    admission: [
      'Completion of Year 12 / HSC / A-Levels or equivalent',
      'Strong academic performance, particularly in science subjects',
      'English proficiency: IELTS Academic overall 6.5–7.0 (varies by institution); equivalent PTE or TOEFL scores may be accepted',
      'Health declaration and police clearance',
      'Some institutions may require an interview',
    ],
    tuition: [
      'Budget-friendly institutes: NZD 28,000 – 35,000/year',
      'Mid-range universities: NZD 35,000 – 45,000/year',
      'Premium universities: NZD 42,000 – 50,000+/year',
    ],
    tuitionExample: 'Bachelor of Nursing at the University of Auckland: approximately NZD 42,818/year for 2026.',
    livingCosts: [
      'Accommodation: NZD 10,000 – 18,000',
      'Food and transport: NZD 5,000 – 8,000',
      'Insurance and miscellaneous: NZD 2,000 – 4,000',
      'Realistic annual living budget: approximately NZD 20,000 – 25,000',
    ],
    topUniversities: [
      'University of Auckland',
      'University of Waikato',
      'Massey University',
      'Unitec',
      'Otago Polytechnic',
      'Southern Institute of Technology',
      'Wintec',
    ],
    careerPaths: [
      'Registered Nurse',
      'Aged Care Nurse',
      'Community Health Nurse',
      'Mental Health Nurse',
      'Primary Healthcare Nurse',
    ],
  },
 
  'early-childhood-education': {
    courseName: 'Early Childhood Education',
    countryName: 'New Zealand',
    qualification: 'Bachelor of Teaching (Early Childhood Education)',
    whyStudy: [
      'Strong demand for qualified teachers across childcare centres, kindergartens, and early learning services.',
      'Practical teaching placements throughout the degree in licensed ECE centres.',
      'Clear pathway to teacher registration in New Zealand.',
      'Recognized qualification with international value.',
    ],
    programs: [
      {
        title: 'Bachelor of Teaching (Early Childhood Education)',
        duration: '3 years full-time',
        details: [
          'NZQF Level 7 qualification.',
          'Includes a teaching practicum in licensed ECE centres and leads toward teacher registration in New Zealand.',
        ],
      },
    ],
    admission: [
      'Completion of Year 12 / HSC / A-Levels or equivalent',
      'English proficiency: often IELTS Academic 7.0 overall, with minimum band requirements set by teacher education providers',
      'Interview and suitability assessment',
      'Police clearance and character checks may be required',
    ],
    affordableInstitutions: [
      { name: 'Unitec Institute of Technology', tuition: '~NZD 25,377/year' },
      { name: 'UCOL (Universal College of Learning)', tuition: '~NZD 27,300/year' },
      { name: 'Wintec', tuition: 'Typically among the lower-cost university-level options' },
      { name: 'Education Centre New Zealand (ECNZ)', tuition: 'International fees apply; contact provider for current rates' },
    ],
    tuition: [
      'Tuition: NZD 25,000 – 35,000',
      'Living expenses: NZD 20,000 – 25,000',
      'Insurance & miscellaneous: NZD 2,000 – 4,000',
      'Estimated total: NZD 47,000 – 64,000/year',
    ],
    careerPaths: [
      'Early Childhood Teacher',
      'Kindergarten Teacher',
      'Preschool Teacher',
      'Learning Support Educator',
      'Centre Supervisor (with experience)',
    ],
  },
 
  engineering: {
    courseName: 'Engineering',
    countryName: 'New Zealand',
    whyStudy: [
      'New Zealand is known for civil, earthquake, environmental, mechanical, software engineering, and renewable energy research.',
      'Engineering degrees from New Zealand universities are internationally recognised and highly regarded by employers.',
    ],
    specialisations: [
      'Civil Engineering',
      'Mechanical Engineering',
      'Electrical & Electronic Engineering',
      'Software Engineering',
      'Mechatronics Engineering',
      'Environmental Engineering',
      'Chemical & Materials Engineering',
      'Structural Engineering',
      'Construction Engineering',
    ],
    topUniversities: [
      { name: 'University of Auckland', detail: 'Highest-ranked engineering school in NZ; strong industry links and research facilities. Bachelor of Engineering (Honours): approximately NZD 58,009/year for international students in 2026.' },
      { name: 'University of Canterbury', detail: 'Particularly strong in Civil, Structural, and Earthquake Engineering; often considered one of NZ\'s best value engineering schools.' },
      { name: 'Auckland University of Technology', detail: 'Practical, industry-focused programs with modern laboratories. Tuition commonly around NZD 48,000–49,000/year.' },
      { name: 'University of Waikato', detail: 'Good option for lower tuition costs; strong programs in software, mechanical, and electronic engineering.' },
      { name: 'Massey University', detail: 'Competitive tuition fees; strong practical and applied engineering focus.' },
    ],
    admission: [
      'Completion of HSC / A-Levels / Year 12 equivalent',
      'Strong Mathematics background',
      'Physics highly recommended or required for most engineering programs',
      'English proficiency: IELTS Academic 6.0–6.5 overall (varies by institution); equivalent PTE or TOEFL scores may be accepted',
    ],
    tuition: [
      'Budget-Friendly: NZD 30,000 – 40,000/year',
      'Mid-Range: NZD 40,000 – 50,000/year',
      'Premium: NZD 50,000 – 60,000+/year',
    ],
    tuitionNote: 'Engineering is generally one of the more expensive study areas because of laboratories, equipment, design projects, and accreditation requirements.',
    estimatedAnnualBudget: [
      'Tuition: NZD 30,000 – 60,000',
      'Living costs: NZD 20,000 – 25,000',
      'Insurance & miscellaneous: NZD 1,000 – 3,000',
      'Total estimated cost: NZD 51,000 – 88,000/year',
    ],
    careerPaths: [
      'Civil Engineer',
      'Mechanical Engineer',
      'Electrical Engineer',
      'Structural Engineer',
      'Software Engineer',
      'Project Engineer',
      'Construction Engineer',
      'Environmental Engineer',
    ],
  },
 
  'information-technology': {
    courseName: 'Information Technology',
    countryName: 'New Zealand',
    whyStudy: [
      'Diverse career opportunities in software development, cybersecurity, cloud computing, networking, data analytics, and AI.',
      'New Zealand institutions emphasize practical, industry-focused learning.',
    ],
    specialisations: [
      'Software Development',
      'Cybersecurity',
      'Data Science & Analytics',
      'Cloud Computing',
      'Network Engineering',
      'Artificial Intelligence & Machine Learning',
      'Database Administration',
      'IT Support & Infrastructure',
    ],
    topUniversities: [
      { name: 'University of Auckland', detail: 'Highest-ranked university in NZ; strong Computer Science and IT programs. Master\'s IT tuition approximately NZD 55,214/year for 2026.' },
      { name: 'Auckland University of Technology', detail: 'Highly practical, industry-oriented. Bachelor of Computer and Information Sciences tuition approximately NZD 42,622/year.' },
      { name: 'Massey University', detail: 'Well-regarded IT and Information Sciences programs with flexible study options. International tuition approximately NZD 45,580/year.' },
      { name: 'Otago Polytechnic', detail: 'Strong practical IT training with industry-based projects. International tuition approximately NZD 26,900/year.' },
      { name: 'Southern Institute of Technology', detail: 'Popular for lower tuition costs; offers Bachelor of Information Technology.' },
    ],
    tuition: [
      'Budget-Friendly: NZD 22,000 – 30,000/year',
      'Mid-Range: NZD 30,000 – 45,000/year',
      'Premium: NZD 45,000 – 55,000+/year',
    ],
    admission: [
      'Completion of HSC / A-Levels / Year 12 or equivalent',
      'Mathematics background preferred',
      'English proficiency: IELTS Academic 6.0–6.5 overall (varies by institution); equivalent PTE or TOEFL scores may be accepted',
    ],
    duration: [
      "Bachelor's Degree: 3 years full-time",
      "Master's Degree: 1 to 2 years depending on program and academic background",
    ],
    careerPaths: [
      'Software Developer',
      'Cybersecurity Analyst',
      'Data Analyst',
      'Systems Administrator',
      'Network Engineer',
      'Cloud Engineer',
      'Business Analyst',
      'IT Consultant',
    ],
  },
 
  'construction-management': {
    courseName: 'Construction Management',
    countryName: 'New Zealand',
    whyStudy: [
      'Prepares students to manage building projects, budgets, contracts, resources, health and safety, and construction teams.',
      "New Zealand's construction sector regularly requires professionals who can oversee residential, commercial, and infrastructure projects.",
    ],
    subjects: [
      'Construction Project Management',
      'Building Technology',
      'Quantity Surveying',
      'Contract Administration',
      'Construction Law',
      'Cost Estimation & Tendering',
      'Health & Safety Management',
      'Building Information Modelling (BIM)',
      'Resource Planning and Scheduling',
    ],
    topUniversities: [
      { name: 'Unitec Institute of Technology', detail: 'Bachelor of Construction (Construction Management), 3 years. International tuition approximately NZD 25,000–26,500/year. Accredited by the New Zealand Institute of Builders (NZIOB).' },
      { name: 'Auckland University of Technology', detail: 'Bachelor of Construction with Construction Management pathway, 3 years. International tuition approximately NZD 42,800–44,000/year.' },
      { name: 'Massey University', detail: 'Bachelor of Construction (Construction Management). International tuition approximately NZD 43,000/year.' },
      { name: 'Christchurch College of Construction', detail: 'Diploma pathway, 2 years. International tuition approximately NZD 21,900/year — a lower-cost entry option.' },
    ],
    tuition: [
      'Budget-Friendly: NZD 21,900 – 28,000/year',
      'Mid-Range: NZD 30,000 – 40,000/year',
      'Premium: NZD 42,000 – 52,000+/year',
    ],
    tuitionNote: "AUT's Master of Construction Management costs approximately NZD 52,300 for the one-year program.",
    admission: [
      'HSC / A-Levels / Year 12 or equivalent',
      'Mathematics is beneficial',
      'English proficiency: IELTS Academic 6.0 overall (usually no band below 5.5); equivalent PTE or TOEFL scores accepted by many institutions',
    ],
    careerPaths: [
      'Construction Manager',
      'Site Manager',
      'Project Coordinator',
      'Project Manager',
      'Contract Administrator',
      'Construction Planner',
      'Property Development Officer',
      'Quantity Surveyor (with appropriate specialization)',
    ],
  },
 
  'agriculture-and-agribusiness': {
    courseName: 'Agriculture & Agribusiness',
    countryName: 'New Zealand',
    whyStudy: [
      'New Zealand is one of the world\'s leading agricultural economies.',
      'The sector is a major contributor to exports and the economy, creating strong demand for skilled graduates.',
    ],
    fieldComparison: {
      agriculture: ['Crop Production', 'Animal Science', 'Dairy Farming', 'Soil Science', 'Agronomy', 'Agricultural Technology', 'Environmental Management'],
      agribusiness: ['Farm Management', 'Food Supply Chains', 'Agricultural Marketing', 'International Trade', 'Export Management', 'Agricultural Finance', 'Food Industry Management'],
      note: 'Students interested in science and farming systems usually choose Agriculture; those interested in management and business often choose Agribusiness.',
    },
    topUniversities: [
      { name: 'Massey University', detail: "New Zealand's most recognized university for agriculture and agribusiness. Offers Bachelor of Agribusiness, Bachelor of Agricultural Science, Master of Agribusiness. Bachelor of Agribusiness (2026): approximately NZD 38,080–42,300/year. Master of Agribusiness: approximately NZD 51,180 total annual tuition." },
      { name: 'University of Waikato', detail: 'Offers Agribusiness through its business programs with strong links to the food and fibre sector. Bachelor of Business (Agribusiness): approximately NZD 38,252/year.' },
      { name: 'Lincoln University', detail: "Specializes in agriculture, land management, horticulture, viticulture, and environmental sciences — often considered NZ's most agriculture-focused university." },
    ],
    admission: [
      "Bachelor's: HSC / A-Levels / Year 12 equivalent; IELTS Academic 6.0–6.5 overall (varies by institution); science background preferred for Agriculture programs",
      "Master's: relevant bachelor's degree; IELTS 6.5 overall (requirements vary); academic transcripts and supporting documents",
    ],
    tuition: [
      'Budget-Friendly: NZD 30,000 – 38,000/year',
      'Mid-Range: NZD 38,000 – 45,000/year',
      'Premium: NZD 45,000 – 52,000+/year',
    ],
    tuitionNote: "Typical bachelor's degrees in New Zealand cost approximately NZD 30,000–55,000/year depending on institution and subject.",
    careerPaths: [
      'Agribusiness Manager',
      'Farm Manager',
      'Agricultural Consultant',
      'Supply Chain Manager',
      'Food Export Specialist',
      'Agricultural Analyst',
      'Dairy Industry Manager',
      'Horticulture Manager',
      'Rural Banking Officer',
      'Agricultural Technology Specialist',
    ],
  },
 
  'business-analytics': {
    courseName: 'Business Analytics',
    countryName: 'New Zealand',
    whyStudy: [
      'Combines business knowledge with data analysis, statistics, visualization, and technology.',
      'Organizations increasingly rely on data to make decisions about marketing, finance, operations, customer behavior, and strategy.',
    ],
    skillsLearned: [
      'Analyze large datasets',
      'Create business intelligence reports',
      'Use data visualization tools',
      'Support strategic decision-making',
      'Apply predictive analytics and forecasting',
      'Work with tools such as Power BI, Tableau, Excel, Python, and R',
    ],
    topUniversities: [
      { name: 'University of Auckland', detail: 'Master of Business Analytics (MBusAn), 15 months, practice-focused curriculum with an industry-based capstone project.' },
      { name: 'University of Waikato', detail: 'Triple Crown accredited business school; training in Power BI, Tableau, Google BigQuery, and analytics tools.' },
      { name: 'Massey University', detail: 'Business Analytics at both undergraduate and postgraduate levels; strong focus on evidence-based decision-making.' },
      { name: 'University of Otago', detail: 'Hands-on postgraduate analytics training covering data wrangling, statistical analysis, machine learning fundamentals, R and Python.' },
    ],
    tuition: [
      'Budget-Friendly: NZD 30,000 – 38,000/year',
      'Mid-Range: NZD 38,000 – 48,000/year',
      'Premium: NZD 48,000 – 60,000+/year',
    ],
    tuitionExamples: [
      'University of Auckland Master of Business Analytics: approximately NZD 50,000+ for the programme.',
      'Yoobee Master of Business Informatics (Business Analytics): approximately NZD 37,000 tuition plus fees.',
    ],
    admission: [
      "Bachelor's: HSC / A-Levels / Year 12 equivalent; IELTS 6.0–6.5 overall (varies by institution); Mathematics background advantageous",
      "Master's: bachelor's degree in any discipline (many programs accept non-IT and non-business graduates); IELTS 6.5 overall, typically no band below 6.0",
    ],
    careerPaths: [
      'Business Analyst',
      'Data Analyst',
      'Business Intelligence Analyst',
      'Customer Insights Analyst',
      'Financial Analyst',
      'Marketing Analyst',
      'Data Strategy Consultant',
      'Supply Chain Analyst',
    ],
  },
 
  'data-science': {
    courseName: 'Data Science',
    countryName: 'New Zealand',
    whyStudy: [
      'Combines statistics, programming, machine learning, artificial intelligence, and business analytics to extract insights from data.',
      'Industry-focused programs prepare graduates for careers across technology, finance, healthcare, government, and research sectors.',
    ],
    skillsLearned: [
      'Python and R programming',
      'Machine Learning',
      'Artificial Intelligence',
      'Data Visualization',
      'Big Data Analytics',
      'Statistical Modelling',
      'Database Management',
      'Business Intelligence Tools',
    ],
    topUniversities: [
      { name: 'University of Auckland', detail: "New Zealand's highest-ranked university; strong focus on Computer Science and Statistics. Offers Master of Data Science (MDataSci)." },
      { name: 'University of Waikato', detail: 'Strong value-for-money option with endorsements in AI, Business Analytics, Health Analytics, Statistics, and GIS.' },
      { name: 'Massey University', detail: 'Strong undergraduate Data Science pathway combining computer science, AI, analytics, and statistics; flexible study options including online.' },
      { name: 'University of Canterbury', detail: 'Popular conversion master\'s program accepting students from various academic backgrounds.' },
      { name: 'University of Otago', detail: 'Combines computer science, information science, and statistics with a strong emphasis on data visualization and communication skills.' },
    ],
    tuition: [
      'Budget-Friendly: NZD 30,000 – 38,000/year',
      'Mid-Range: NZD 38,000 – 48,000/year',
      'Premium: NZD 48,000 – 60,000+/year',
    ],
    tuitionNote: "Master's programs at leading universities commonly fall within the NZD 45,000–55,000 range.",
    admission: [
      "Bachelor's: HSC / A-Levels / Year 12 equivalent; strong Mathematics background recommended; IELTS 6.0–6.5 overall (varies by institution)",
      "Master's: bachelor's degree in a relevant field; some conversion programs accept non-IT backgrounds; IELTS 6.5 overall typically required",
    ],
    careerPaths: [
      'Data Scientist',
      'Machine Learning Engineer',
      'Data Analyst',
      'AI Specialist',
      'Business Intelligence Analyst',
      'Data Engineer',
      'Quantitative Analyst',
      'Analytics Consultant',
      'Research Analyst',
    ],
  },
  },
  'south-korea': {
    engineering: {
      courseName: 'Engineering',
      countryName: 'South Korea',
      tuitionCurrency: 'KRW',
      englishHeading: 'Language Requirements & Lab Training',
      whyStudy: [
        'South Korea is a global leader in semiconductors, electronics, automotive, shipbuilding, and robotics engineering.',
        'Universities partner closely with Samsung, Hyundai, LG, SK Hynix, and POSCO for research, internships, and graduate hiring.',
        'National universities offer engineering degrees from around KRW 5–6 million per year — far below Western costs.',
        'KAIST and POSTECH waive tuition for most admitted international students and provide monthly stipends.',
        'Many graduate engineering programs are taught fully in English with funded research assistant positions.',
        'Engineering graduates are eligible for the D-10 job-seeker and E-7 professional work visas.',
      ],
      cheapestUniversities: [
        { name: 'Chonnam National University', tuition: '~4.8M – 5.5M', location: 'Gwangju', link: 'https://global.jnu.ac.kr' },
        { name: 'Chungnam National University', tuition: '~4.8M – 5.5M', location: 'Daejeon', link: 'https://plus.cnu.ac.kr/html/en/' },
        { name: 'Kyungpook National University', tuition: '~5M – 6M', location: 'Daegu', link: 'https://en.knu.ac.kr' },
        { name: 'Pusan National University', tuition: '~5M – 6M', location: 'Busan', link: 'https://www.pusan.ac.kr/eng/' },
        { name: 'Inha University', tuition: '~9M – 10M', location: 'Incheon', link: 'https://eng.inha.ac.kr' },
        { name: 'Ajou University', tuition: '~9M – 10M', location: 'Suwon', link: 'https://www.ajou.ac.kr/en/' },
        { name: 'Sejong University', tuition: '~9M – 10M', location: 'Seoul', link: 'https://en.sejong.ac.kr' },
        { name: 'Hanyang University', tuition: '~11M – 12.5M', location: 'Seoul', link: 'https://www.hanyang.ac.kr/web/eng' },
      ],
      budgetOptions: [
        'Chonnam National University',
        'Chungnam National University',
        'Kyungpook National University',
        'Pusan National University',
      ],
      programs: [
        {
          title: 'Bachelor of Engineering (B.E. / B.S.)',
          duration: '4 years full-time',
          details: [
            'Specialisations include Mechanical, Electrical & Electronic, Civil, Chemical, Materials, and Semiconductor Engineering.',
            'Many universities require TOPIK 3–4 for Korean-taught programs; English-taught tracks are available at top universities.',
          ],
        },
        {
          title: 'Master of Science in Engineering (M.S.)',
          duration: '2 years full-time',
          details: [
            'Research-based degrees with lab placements; most are taught in English.',
            'Professor-funded research assistantships often cover tuition and provide a monthly stipend.',
          ],
        },
      ],
      tuition: [
        'National universities: KRW 4.8M – 6M / year',
        'Private universities: KRW 9M – 12.5M / year',
        'KAIST / POSTECH: tuition usually waived for admitted international students',
        'Admission scholarships of 30–100% are common, renewable based on GPA.',
      ],
      admission: {
        bachelor: [
          'Completion of HSC / A-Levels / Year 12 or equivalent',
          'Strong Mathematics and Physics background',
          'Apostilled academic certificates and transcripts',
        ],
        master: [
          "Relevant bachelor's degree in engineering or science",
          'Minimum GPA around 3.0/4.0 (higher for top universities)',
          'Study plan, recommendation letters, and research interest statement',
        ],
      },
      englishAndClinical: [
        'English-taught programs: IELTS 5.5–6.5 or TOEFL iBT 71–80',
        'Korean-taught programs: TOPIK Level 3–4 (some universities admit with level 3 and require level 4 before graduation)',
        'Hands-on lab work, capstone design projects, and industry internships are core parts of the degree.',
        'Graduate students usually join a professor\'s research lab from the first semester.',
      ],
      topUniversities: [
        'KAIST',
        'Seoul National University',
        'POSTECH',
        'Yonsei University',
        'Korea University',
        'Sungkyunkwan University',
        'Hanyang University',
      ],
      careerPaths: [
        'Semiconductor Process Engineer',
        'Electrical & Electronics Engineer',
        'Mechanical / Automotive Engineer',
        'Robotics Engineer',
        'Materials Engineer',
        'R&D Researcher',
      ],
      employers: [
        'Samsung Electronics',
        'SK Hynix',
        'Hyundai Motor Group',
        'LG Electronics & LG Energy Solution',
        'POSCO',
      ],
    },
    'computer-science-and-it': {
      courseName: 'Computer Science & IT',
      countryName: 'South Korea',
      tuitionCurrency: 'KRW',
      englishHeading: 'Language Requirements & Practical Training',
      whyStudy: [
        'South Korea has one of the world\'s fastest internet infrastructures and a booming software, gaming, and AI industry.',
        'Universities run AI graduate schools funded by the Korean government with strong scholarship support.',
        'Major tech companies such as Naver, Kakao, Samsung SDS, and Coupang actively recruit IT graduates.',
        'English-taught CS programs are widely available, especially at graduate level.',
        'Tuition is affordable compared to Western countries, with generous freshman scholarships.',
      ],
      cheapestUniversities: [
        { name: 'Chungnam National University', tuition: '~4.8M – 5.5M', location: 'Daejeon', link: 'https://plus.cnu.ac.kr/html/en/' },
        { name: 'Pusan National University', tuition: '~5M – 6M', location: 'Busan', link: 'https://www.pusan.ac.kr/eng/' },
        { name: 'Kyungpook National University', tuition: '~5M – 6M', location: 'Daegu', link: 'https://en.knu.ac.kr' },
        { name: 'Sejong University', tuition: '~9M – 10M', location: 'Seoul', link: 'https://en.sejong.ac.kr' },
        { name: 'Ajou University', tuition: '~9M – 10M', location: 'Suwon', link: 'https://www.ajou.ac.kr/en/' },
        { name: 'Konkuk University', tuition: '~9.5M – 10M', location: 'Seoul', link: 'https://www.konkuk.ac.kr/eng/' },
        { name: 'Kyung Hee University', tuition: '~10M – 12M', location: 'Seoul / Suwon', link: 'https://www.khu.ac.kr/eng/' },
      ],
      budgetOptions: [
        'Chungnam National University',
        'Pusan National University',
        'Kyungpook National University',
        'Sejong University',
      ],
      programs: [
        {
          title: 'Bachelor of Computer Science / Software Engineering',
          duration: '4 years full-time',
          details: [
            'Covers programming, algorithms, operating systems, networks, databases, and software engineering.',
            'Electives in AI, cybersecurity, game development, and cloud computing.',
          ],
        },
        {
          title: 'Master in Computer Science / Artificial Intelligence',
          duration: '2 years full-time',
          details: [
            'Government-funded AI graduate schools at KAIST, Korea University, Yonsei, SKKU and others.',
            'Research assistantships commonly cover tuition and living costs.',
          ],
        },
      ],
      tuition: [
        'National universities: KRW 4.8M – 6M / year',
        'Private universities: KRW 9M – 12M / year',
        'Top AI graduate programs often fully funded through lab scholarships',
        'Freshman scholarships of 30–100% based on TOPIK / English scores and GPA.',
      ],
      admission: {
        bachelor: [
          'Completion of HSC / A-Levels / Year 12 or equivalent',
          'Mathematics background required',
          'Apostilled academic documents',
        ],
        master: [
          "Bachelor's degree in CS, IT, or a related field",
          'Programming experience and a clear research interest',
          'Study plan and two recommendation letters',
        ],
      },
      englishAndClinical: [
        'English-taught programs: IELTS 5.5–6.5 or TOEFL iBT 71–80',
        'Korean-taught programs: TOPIK Level 3–4',
        'Project-based coursework, hackathons, and industry internships.',
        'Graduate research in AI, computer vision, NLP, and systems.',
      ],
      topUniversities: [
        'KAIST',
        'Seoul National University',
        'Korea University',
        'Yonsei University',
        'Sungkyunkwan University',
        'POSTECH',
      ],
      careerPaths: [
        'Software Developer',
        'AI / Machine Learning Engineer',
        'Data Engineer',
        'Game Developer',
        'Cybersecurity Specialist',
        'Cloud Engineer',
      ],
      employers: [
        'Samsung SDS & Samsung Electronics',
        'Naver',
        'Kakao',
        'Coupang',
        'Krafton & NCSoft',
      ],
    },
    'business-administration': {
      courseName: 'Business Administration',
      countryName: 'South Korea',
      tuitionCurrency: 'KRW',
      englishHeading: 'Language Requirements & Practical Learning',
      whyStudy: [
        'Korean business schools are internationally accredited (AACSB / EQUIS) and increasingly global.',
        'Learn from one of the world\'s most successful export-driven economies and its global conglomerates.',
        'Many BBA and MBA programs are taught fully in English.',
        'Seoul is a regional hub for finance, trade, logistics, and consumer brands.',
      ],
      cheapestUniversities: [
        { name: 'Pusan National University', tuition: '~4.5M – 5M', location: 'Busan', link: 'https://www.pusan.ac.kr/eng/' },
        { name: 'Kyungpook National University', tuition: '~4.5M – 5M', location: 'Daegu', link: 'https://en.knu.ac.kr' },
        { name: 'Keimyung University', tuition: '~7M – 8M', location: 'Daegu', link: 'https://www.kmu.ac.kr/english/' },
        { name: 'Dongguk University', tuition: '~8M – 9M', location: 'Seoul', link: 'https://www.dongguk.edu/eng/' },
        { name: 'Konkuk University', tuition: '~8M – 9M', location: 'Seoul', link: 'https://www.konkuk.ac.kr/eng/' },
        { name: 'Kyung Hee University', tuition: '~8.5M – 9.5M', location: 'Seoul', link: 'https://www.khu.ac.kr/eng/' },
      ],
      budgetOptions: [
        'Pusan National University',
        'Kyungpook National University',
        'Keimyung University',
      ],
      programs: [
        {
          title: 'Bachelor of Business Administration (BBA)',
          duration: '4 years full-time',
          details: [
            'Core areas: management, marketing, finance, accounting, and international business.',
            'English-taught BBA tracks at Korea University, Yonsei, SKKU, Hanyang, and more.',
          ],
        },
        {
          title: 'Master of Business Administration (MBA)',
          duration: '1–2 years',
          details: [
            'Global MBA programs taught in English with exchange options worldwide.',
            'Work experience of 2+ years is usually preferred.',
          ],
        },
      ],
      tuition: [
        'National universities: KRW 4.5M – 5M / year',
        'Private universities: KRW 8M – 12M / year',
        'Global MBA programs: KRW 30M – 50M total',
        'Admission scholarships of 30–100% are widely available.',
      ],
      admission: {
        bachelor: [
          'Completion of HSC / A-Levels / Year 12 or equivalent',
          'Good overall academic results',
          'Personal statement and study plan',
        ],
        master: [
          "Bachelor's degree in any discipline",
          'Work experience (preferred for MBA)',
          'GMAT/GRE for some top programs',
        ],
      },
      englishAndClinical: [
        'English-taught programs: IELTS 6.0–6.5 or TOEFL iBT 80+',
        'Korean-taught programs: TOPIK Level 3–4',
        'Case studies, team projects, and corporate internships.',
        'Exchange semesters with partner universities abroad.',
      ],
      topUniversities: [
        'Seoul National University',
        'Korea University',
        'Yonsei University',
        'Sungkyunkwan University',
        'KAIST College of Business',
      ],
      careerPaths: [
        'Business Analyst',
        'Marketing Executive',
        'International Trade Specialist',
        'Financial Analyst',
        'Supply Chain Coordinator',
        'Management Consultant',
      ],
      employers: [
        'Samsung, Hyundai & LG Groups',
        'CJ Group & Lotte',
        'Korean trading & logistics companies',
        'Multinational firms in Seoul',
      ],
    },
    'korean-language': {
      courseName: 'Korean Language',
      countryName: 'South Korea',
      tuitionCurrency: 'KRW',
      englishHeading: 'Visa & Language Progression',
      whyStudy: [
        'A Korean language program on a D-4 visa is the most common entry route into Korean universities.',
        'Reaching TOPIK 3–4 unlocks Korean-taught degrees, larger scholarships, and better part-time jobs.',
        'Programs run in 10-week terms with four intakes per year — March, June, September, December.',
        'Many universities give language-program graduates priority admission into their degree programs.',
      ],
      cheapestUniversities: [
        { name: 'Chonnam National University', tuition: '~4.8M – 5.2M', location: 'Gwangju', link: 'https://global.jnu.ac.kr' },
        { name: 'Pusan National University', tuition: '~5M – 5.2M', location: 'Busan', link: 'https://www.pusan.ac.kr/eng/' },
        { name: 'Keimyung University', tuition: '~4.8M – 5.2M', location: 'Daegu', link: 'https://www.kmu.ac.kr/english/' },
        { name: 'Sejong University', tuition: '~6M – 6.8M', location: 'Seoul', link: 'https://en.sejong.ac.kr' },
        { name: 'Konkuk University', tuition: '~6.4M – 7M', location: 'Seoul', link: 'https://www.konkuk.ac.kr/eng/' },
        { name: 'Yonsei University (KLI)', tuition: '~7.2M – 8M', location: 'Seoul', link: 'https://www.yskli.com' },
      ],
      budgetOptions: [
        'Chonnam National University',
        'Pusan National University',
        'Keimyung University',
      ],
      programs: [
        {
          title: 'Regular Korean Language Program (D-4)',
          duration: '10 weeks per term; 6 levels (1 year = 4 terms)',
          details: [
            'Around 20 hours of classes per week covering speaking, listening, reading, and writing.',
            'Culture activities, field trips, and TOPIK preparation included.',
          ],
        },
        {
          title: 'Language + Degree Pathway',
          duration: '1 year language + 4 year degree',
          details: [
            'Complete language levels, achieve TOPIK 3–4, then progress into a bachelor\'s or master\'s degree.',
            'Change from D-4 to D-2 visa inside Korea after degree admission.',
          ],
        },
      ],
      tuition: [
        'Language program tuition: KRW 4.8M – 8M / year (4 terms)',
        'Application fee: KRW 50,000 – 100,000',
        'Dormitory: KRW 1M – 2M per term',
        'Budget-friendly regional universities cost noticeably less than Seoul.',
      ],
      admission: {
        bachelor: [
          'Completion of HSC / Year 12 or equivalent (minimum)',
          'No Korean language level required to start',
          'Bank statement of about USD 10,000 for D-4 visa',
        ],
        master: [
          "Bachelor's degree holders may join to prepare for Korean-taught master's programs",
          'Apostilled degree certificate and transcripts',
        ],
      },
      englishAndClinical: [
        'D-4 visa students can work part-time after six months, typically up to 10–20 hours/week depending on TOPIK and attendance.',
        'Minimum attendance (usually 70–80%) is required to extend the visa.',
        'TOPIK exams are held several times per year in Korea.',
        'Progression target: TOPIK 3 for most degrees, TOPIK 4+ for top universities and scholarships.',
      ],
      topUniversities: [
        'Yonsei University Korean Language Institute',
        'Korea University Korean Language Center',
        'Seoul National University Language Education Institute',
        'Sogang University Korean Language Education Center',
        'Kyung Hee University Institute of International Education',
      ],
      careerPaths: [
        'Progression to Korean bachelor\'s or master\'s degree',
        'Korean-English / Korean-Bangla Translator',
        'Tour & Hospitality Coordinator',
        'Korean company roles in home country',
        'K-content & media roles',
      ],
      employers: [
        'Korean universities (degree progression)',
        'Korean companies operating in Bangladesh & South Asia',
        'Tourism and hospitality firms',
      ],
    },
  },
  malaysia: {
    'business-management': {
      courseName: 'Business Management',
      countryName: 'Malaysia',
      tuitionCurrency: 'MYR',
      englishHeading: 'English Requirements & Practical Learning',
      whyStudy: [
        'Malaysia offers internationally recognised business degrees — including UK and Australian degrees — at a fraction of the cost.',
        'Kuala Lumpur is a regional hub for finance, Islamic banking, trade, and multinational headquarters.',
        'Many programs offer 2+1 transfer options to finish the degree in the UK or Australia.',
        'Multiple intakes per year (January, May, September) and fast admission decisions.',
        'Industry internships are built into most degree programs.',
      ],
      cheapestUniversities: [
        { name: 'Management & Science University', tuition: '~18,000 – 22,000', location: 'Shah Alam', link: 'https://www.msu.edu.my' },
        { name: 'SEGi University', tuition: '~22,000 – 28,000', location: 'Kota Damansara', link: 'https://www.segi.edu.my' },
        { name: 'Asia Pacific University (APU)', tuition: '~25,000 – 30,000', location: 'Kuala Lumpur', link: 'https://www.apu.edu.my' },
        { name: 'INTI International University', tuition: '~25,000 – 32,000', location: 'Nilai', link: 'https://newinti.edu.my' },
        { name: 'UCSI University', tuition: '~28,000 – 34,000', location: 'Kuala Lumpur', link: 'https://www.ucsiuniversity.edu.my' },
        { name: 'Sunway University', tuition: '~32,000 – 40,000', location: 'Selangor', link: 'https://sunwayuniversity.edu.my' },
        { name: "Taylor's University", tuition: '~35,000 – 42,000', location: 'Subang Jaya', link: 'https://university.taylors.edu.my' },
      ],
      budgetOptions: [
        'Management & Science University',
        'SEGi University',
        'Asia Pacific University (APU)',
        'INTI International University',
      ],
      programs: [
        {
          title: 'Bachelor of Business Management / BBA (Hons)',
          duration: '3 years full-time',
          details: [
            'Specialisations in marketing, finance, HR, international business, and entrepreneurship.',
            'Foundation year available for students after SSC/O-Levels.',
          ],
        },
        {
          title: 'Master of Business Administration (MBA)',
          duration: '1–2 years',
          details: [
            'Full-time and executive formats with flexible intakes.',
            'Some programs are delivered in partnership with UK universities.',
          ],
        },
      ],
      tuition: [
        'Bachelor: MYR 18,000 – 45,000 / year',
        'MBA: MYR 30,000 – 70,000 total',
        'Branch campuses (Monash, Nottingham): MYR 45,000 – 55,000 / year',
        'Merit scholarships of 10–100% are widely available.',
      ],
      admission: {
        bachelor: [
          'HSC / A-Levels / Year 12 (or Foundation completion)',
          'Minimum GPA requirement varies by university',
          'Mathematics pass at SSC/O-Level',
        ],
        master: [
          "Bachelor's degree in any discipline (CGPA 2.5+/4.0 typical)",
          'Work experience preferred for MBA',
        ],
      },
      englishAndClinical: [
        'IELTS 5.5–6.0 (bachelor) / 6.0–6.5 (master), or TOEFL / PTE / MUET equivalent',
        'University English placement test accepted at many private universities',
        'Industry internship of 8–24 weeks included in most degrees.',
        'Case studies, live business projects, and presentations.',
      ],
      topUniversities: [
        'Universiti Malaya',
        'Monash University Malaysia',
        'University of Nottingham Malaysia',
        'Sunway University',
        "Taylor's University",
      ],
      careerPaths: [
        'Business Development Executive',
        'Marketing Executive',
        'HR Executive',
        'Operations Manager',
        'Entrepreneur',
        'Management Trainee',
      ],
      employers: [
        'Multinational companies in Kuala Lumpur',
        'Banks & financial institutions',
        'FMCG and retail groups',
        'Logistics & e-commerce firms',
      ],
    },
    'computer-science-and-it': {
      courseName: 'Computer Science & IT',
      countryName: 'Malaysia',
      tuitionCurrency: 'MYR',
      englishHeading: 'English Requirements & Practical Training',
      whyStudy: [
        'Malaysia\'s digital economy is growing rapidly, with data centres and tech investment from Google, Microsoft, and AWS.',
        'Specialist tech universities such as APU and MMU offer industry-focused IT degrees.',
        'Programs include certifications (Cisco, AWS, Microsoft) alongside the degree.',
        'Affordable tuition with UK dual-award options at several universities.',
      ],
      cheapestUniversities: [
        { name: 'Universiti Teknologi Malaysia', tuition: '~16,000 – 22,000', location: 'Johor / KL', link: 'https://www.utm.my' },
        { name: 'Management & Science University', tuition: '~18,000 – 24,000', location: 'Shah Alam', link: 'https://www.msu.edu.my' },
        { name: 'Asia Pacific University (APU)', tuition: '~26,000 – 33,000', location: 'Kuala Lumpur', link: 'https://www.apu.edu.my' },
        { name: 'Multimedia University', tuition: '~25,000 – 32,000', location: 'Cyberjaya', link: 'https://www.mmu.edu.my' },
        { name: 'UCSI University', tuition: '~28,000 – 35,000', location: 'Kuala Lumpur', link: 'https://www.ucsiuniversity.edu.my' },
        { name: 'Sunway University', tuition: '~33,000 – 42,000', location: 'Selangor', link: 'https://sunwayuniversity.edu.my' },
      ],
      budgetOptions: [
        'Universiti Teknologi Malaysia',
        'Management & Science University',
        'Asia Pacific University (APU)',
        'Multimedia University',
      ],
      programs: [
        {
          title: 'Bachelor of Computer Science / Software Engineering (Hons)',
          duration: '3–4 years full-time',
          details: [
            'Specialisations in cybersecurity, data science, AI, cloud computing, and game development.',
            'APU degrees are dual-awarded with Staffordshire University (UK).',
          ],
        },
        {
          title: 'Master in Computer Science / Data Science / Cyber Security',
          duration: '1–2 years',
          details: [
            'Coursework and research options available.',
            'Strong industry partnerships for capstone projects.',
          ],
        },
      ],
      tuition: [
        'Public universities: MYR 16,000 – 25,000 / year',
        'Private tech universities: MYR 25,000 – 35,000 / year',
        'Branch campuses: MYR 45,000 – 55,000 / year',
        'Merit scholarships of 10–50% are common.',
      ],
      admission: {
        bachelor: [
          'HSC / A-Levels / Year 12 or Foundation in Computing',
          'Mathematics required',
        ],
        master: [
          "Bachelor's degree in IT / CS or related field (CGPA 2.75+/4.0 typical)",
          'Conversion programs available for non-IT graduates',
        ],
      },
      englishAndClinical: [
        'IELTS 5.5–6.0 (bachelor) / 6.0–6.5 (master), or TOEFL / PTE / MUET equivalent',
        'University English placement test accepted at many private universities',
        'Industry placement in the final year for most programs.',
        'Hands-on labs and professional certification preparation.',
      ],
      topUniversities: [
        'Universiti Malaya',
        'Universiti Teknologi Malaysia',
        'Monash University Malaysia',
        'Asia Pacific University (APU)',
        'Sunway University',
      ],
      careerPaths: [
        'Software Engineer',
        'Cybersecurity Analyst',
        'Data Analyst',
        'Cloud Engineer',
        'Network Administrator',
        'Game Developer',
      ],
      employers: [
        'Tech multinationals and data centre operators',
        'Banks and fintech companies',
        'Software houses & startups',
        'Telecommunications firms',
      ],
    },
    engineering: {
      courseName: 'Engineering',
      countryName: 'Malaysia',
      tuitionCurrency: 'MYR',
      englishHeading: 'English Requirements & Lab Training',
      whyStudy: [
        'Malaysian engineering degrees are accredited by the Engineering Accreditation Council (EAC), a full signatory of the Washington Accord.',
        'Washington Accord recognition means your degree is accepted in Australia, UK, USA, Canada and more.',
        'Strong oil & gas, electronics manufacturing, and infrastructure sectors.',
        'Study at Monash, Nottingham or Curtin Malaysia for the same degree as the home campus.',
      ],
      cheapestUniversities: [
        { name: 'Universiti Teknologi Malaysia', tuition: '~18,000 – 26,000', location: 'Johor', link: 'https://www.utm.my' },
        { name: 'Universiti Putra Malaysia', tuition: '~18,000 – 25,000', location: 'Serdang', link: 'https://www.upm.edu.my' },
        { name: 'Universiti Sains Malaysia', tuition: '~18,000 – 25,000', location: 'Penang', link: 'https://www.usm.my' },
        { name: 'SEGi University', tuition: '~28,000 – 35,000', location: 'Kota Damansara', link: 'https://www.segi.edu.my' },
        { name: 'UCSI University', tuition: '~32,000 – 40,000', location: 'Kuala Lumpur', link: 'https://www.ucsiuniversity.edu.my' },
        { name: 'Universiti Teknologi PETRONAS', tuition: '~32,000 – 40,000', location: 'Perak', link: 'https://www.utp.edu.my' },
        { name: 'Curtin University Malaysia', tuition: '~40,000 – 50,000', location: 'Miri, Sarawak', link: 'https://www.curtin.edu.my' },
      ],
      budgetOptions: [
        'Universiti Teknologi Malaysia',
        'Universiti Putra Malaysia',
        'Universiti Sains Malaysia',
      ],
      programs: [
        {
          title: 'Bachelor of Engineering (Hons)',
          duration: '4 years full-time',
          details: [
            'Mechanical, Electrical & Electronic, Civil, Chemical, Petroleum, and Mechatronics Engineering.',
            'EAC-accredited programs recognised under the Washington Accord.',
          ],
        },
        {
          title: 'Master of Engineering / M.Sc. Engineering',
          duration: '1–2 years',
          details: [
            'Coursework and research options, with research grants available at public universities.',
          ],
        },
      ],
      tuition: [
        'Public universities: MYR 18,000 – 26,000 / year',
        'Private universities: MYR 28,000 – 40,000 / year',
        'Branch campuses: MYR 45,000 – 60,000 / year',
        'Merit scholarships of 20–100% at private universities and branch campuses.',
      ],
      admission: {
        bachelor: [
          'HSC / A-Levels / Year 12 with Mathematics and Physics (or Foundation in Engineering)',
          'Minimum grades in Maths & Physics as set by the university',
        ],
        master: [
          "Bachelor's degree in engineering (CGPA 2.75+/4.0 typical)",
          'Research proposal for research-based programs',
        ],
      },
      englishAndClinical: [
        'IELTS 6.0 (bachelor) / 6.0–6.5 (master), or TOEFL / PTE / MUET equivalent',
        'Mandatory industrial training (typically 10–12 weeks).',
        'Final-year design and research projects.',
        'Laboratory-intensive curriculum.',
      ],
      topUniversities: [
        'Universiti Malaya',
        'Universiti Teknologi Malaysia',
        'Universiti Teknologi PETRONAS',
        'Monash University Malaysia',
        'University of Nottingham Malaysia',
      ],
      careerPaths: [
        'Mechanical Engineer',
        'Electrical & Electronics Engineer',
        'Civil / Structural Engineer',
        'Process / Chemical Engineer',
        'Petroleum Engineer',
        'Project Engineer',
      ],
      employers: [
        'PETRONAS and energy companies',
        'Semiconductor & electronics manufacturers (Penang)',
        'Construction & infrastructure firms',
        'Engineering consultancies',
      ],
    },
    'hospitality-and-tourism': {
      courseName: 'Hospitality & Tourism',
      countryName: 'Malaysia',
      tuitionCurrency: 'MYR',
      englishHeading: 'English Requirements & Industry Training',
      whyStudy: [
        'Malaysia is one of Asia\'s top tourism destinations with a large international hotel industry.',
        "Taylor's University is ranked among the world's top hospitality schools.",
        'Training hotels, restaurants, and kitchens on campus for real-world experience.',
        'Industry internships at international hotel chains are built into the degree.',
      ],
      cheapestUniversities: [
        { name: 'Management & Science University', tuition: '~18,000 – 22,000', location: 'Shah Alam', link: 'https://www.msu.edu.my' },
        { name: 'SEGi University', tuition: '~22,000 – 28,000', location: 'Kota Damansara', link: 'https://www.segi.edu.my' },
        { name: 'INTI International University', tuition: '~25,000 – 30,000', location: 'Nilai', link: 'https://newinti.edu.my' },
        { name: 'UCSI University', tuition: '~28,000 – 34,000', location: 'Kuala Lumpur', link: 'https://www.ucsiuniversity.edu.my' },
        { name: 'Sunway University', tuition: '~32,000 – 40,000', location: 'Selangor', link: 'https://sunwayuniversity.edu.my' },
        { name: "Taylor's University", tuition: '~38,000 – 45,000', location: 'Subang Jaya', link: 'https://university.taylors.edu.my' },
      ],
      budgetOptions: [
        'Management & Science University',
        'SEGi University',
        'INTI International University',
      ],
      programs: [
        {
          title: 'Bachelor of Hospitality / Tourism Management (Hons)',
          duration: '3 years full-time',
          details: [
            'Hotel operations, food & beverage, event management, and tourism marketing.',
            'Some programs are dual-awarded with French or UK partner institutions.',
          ],
        },
        {
          title: 'Diploma in Hospitality / Culinary Arts',
          duration: '2–2.5 years',
          details: [
            'Practical, career-focused entry route after SSC/O-Levels.',
            'Can progress into year 2 of a bachelor\'s degree.',
          ],
        },
      ],
      tuition: [
        'Diploma: MYR 15,000 – 25,000 / year',
        'Bachelor: MYR 18,000 – 45,000 / year',
        'Culinary programs may include extra kitchen and uniform fees.',
        'Merit scholarships of 10–50% widely available.',
      ],
      admission: {
        bachelor: [
          'HSC / A-Levels / Year 12 or relevant Diploma / Foundation',
          'Passion for service industries; interview at some universities',
        ],
        master: [
          "Bachelor's degree in hospitality, tourism, or business",
          'Industry experience is an advantage',
        ],
      },
      englishAndClinical: [
        'IELTS 5.0–6.0, or TOEFL / PTE / MUET equivalent',
        'Industry internship of 16–24 weeks at hotels, resorts or event companies.',
        'Training kitchens, mock hotel rooms, and campus restaurants.',
      ],
      topUniversities: [
        "Taylor's University",
        'Sunway University',
        'UCSI University',
        'Universiti Teknologi MARA (UiTM)',
      ],
      careerPaths: [
        'Hotel Operations Manager',
        'Front Office Manager',
        'Event Manager',
        'Food & Beverage Manager',
        'Tourism Officer',
        'Chef / Culinary Professional',
      ],
      employers: [
        'International hotel chains (Marriott, Hilton, Shangri-La)',
        'Resorts & cruise lines',
        'Airlines and travel agencies',
        'Event management companies',
      ],
    },
  },
}

export function getCourseGuide(country, course) {
  const countryData = courseGuides[country]
  if (!countryData) return null

  const foundKey = Object.keys(countryData).find((key) => toCourseSlug(key) === toCourseSlug(course))
  return foundKey ? countryData[foundKey] : null
}
