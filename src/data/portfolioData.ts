export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: 'Web' | 'Enterprise' | 'Mobile' | 'Architecture';
  technologies: string[];
  description: string;
  responsibilities: string[];
  highlights: string[];
  systemFlow: string[];
  architectureSnippet?: string;
  githubUrl?: string;
  color: string;
  accent: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  category: 'Security' | 'AI & ML' | 'Development' | 'Cloud & Data' | 'Methodology';
  credentialBadge?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
  details?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  type: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

export interface VolunteerItem {
  title: string;
  organization: string;
  year: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Jisha J',
    formalName: 'Jisha J',
    title: 'MCA Student | Software Developer | Professional Candidate',
    subtitle: 'Open for Job Opportunities Across India',
    location: 'Bengaluru, Karnataka, India',
    email: 'jishajain1@gmail.com',
    linkedin: 'https://www.linkedin.com/in/jisha-j-3a51a827b',
    github: 'https://github.com/Jishaaaaa',
    portfolioUrl: 'https://jishaaaaa.github.io',
    relocation: 'Open to Pan-India Opportunities',
    status: '● OPEN FOR JOB OPPORTUNITIES',
    availabilityNotice: 'Actively exploring Full-Time Roles, Internships & Graduate Opportunities across Technical and Professional domains.',
    summary:
      'Motivated and adaptable MCA student with a strong foundation in Python, SQL, HTML/CSS and PHP. Possesses good problem-solving, communication, and teamwork skills with a willingness to learn and adapt to new technologies. Seeking an opportunity to contribute to organizational success while growing professionally in the IT industry.',
    languagesKnown: [
      { language: 'English', proficiency: 'Proficient' },
      { language: 'Tamil', proficiency: 'Intermediate' },
      { language: 'Kannada' },
      { language: 'Hindi' },
    ],
    softSkills: [
      'Strong Communication',
      'Team Collaboration',
      'Problem-Solving',
      'Adaptability',
      'Quick Learner',
      'Time Management',
    ],
  },

  careerDirection: {
    heading: "WHAT I'M LOOKING FOR",
    subheading: 'Open to Job Opportunities & Career Roles',
    intro:
      'Ready to contribute to dynamic teams with strong technical foundations, disciplined problem-solving, and cross-functional agility. Open to both technical software development opportunities and suitable professional / analytical / operational roles.',
    tracks: [
      {
        title: 'Technical & Software Development',
        badge: 'Engineering',
        description:
          'Software Developer, Python Web Developer, Database Associate, Application Developer, or Full Stack Trainee leveraging Python, Django, SQL, Java, and Kotlin foundations.',
        competencies: [
          'Python Web & Django Backend Services',
          'Relational SQL Schema & Database Management',
          'Object-Oriented Programming (Java — Intermediate)',
          'Native Android App Development with Kotlin',
        ],
      },
      {
        title: 'Professional, Analytical & Operational Roles',
        badge: 'Professional & Business',
        description:
          'Data/Business Analyst Trainee, Technical Coordinator, Project Associate, Agile Team Coordinator, or Operations Specialist utilizing analytical acumen and strong communication skills.',
        competencies: [
          'Data Analytics & Structured Excel Modeling',
          'Agile Sprint Coordination & Collaboration',
          'Technical Documentation, SRS & Workflow Planning',
          'Cross-Functional Team Communication & Execution',
        ],
      },
    ],
    keyStrengths: [
      {
        title: 'High Adaptability & Quick Learner',
        description:
          'Proven ability to rapidly absorb new technology stacks, workflows, and business domains with self-driven initiative.',
      },
      {
        title: 'Discipline & Team Collaboration',
        description:
          'Demonstrated leadership as SHELLS College Fest Coordinator and state-level athlete, bringing high energy and reliability.',
      },
      {
        title: 'Pan-India Relocation Flexibility',
        description:
          'Available to relocate pan-India or work in hybrid/remote configurations for the right career opportunity.',
      },
    ],
  },

  skills: {
    programming: [
      { name: 'Python', level: 'Core', icon: 'FileCode2', description: 'Web backends, algorithmic scripting, automation' },
      { name: 'Java', level: 'Intermediate', icon: 'Coffee', description: 'OOP fundamentals, Springboard certified path, robust logic' },
      { name: 'Kotlin', level: 'Applied', icon: 'Smartphone', description: 'Native Android application development' },
      { name: 'C', level: 'Foundational', icon: 'Code', description: 'Low-level programming & memory concepts' },
    ],
    webAndBackend: [
      { name: 'Django', level: 'Framework', icon: 'Layers', description: 'MVC architecture, ORM, secure authentication' },
      { name: 'PHP', level: 'Backend', icon: 'Server', description: 'Dynamic server-side scripting & SQL data binding' },
      { name: '.NET', level: 'Enterprise', icon: 'Cpu', description: 'Enterprise backend & management modules' },
      { name: 'HTML & CSS', level: 'Frontend', icon: 'Layout', description: 'Semantic markup, modern layout, responsiveness' },
    ],
    databaseAndData: [
      { name: 'SQL', level: 'Database', icon: 'Database', description: 'Relational schema design, queries, optimization' },
      { name: 'MongoDB', level: 'NoSQL', icon: 'HardDrive', description: 'Document stores, Java developer path certified' },
      { name: 'Data Analytics', level: 'Certified', icon: 'BarChart3', description: 'Data extraction, analysis, visual synthesis' },
      { name: 'DSA', level: 'Core Logic', icon: 'GitFork', description: 'Data Structures & Algorithms problem solving' },
    ],
    engineeringAndTools: [
      { name: 'Agile Methodology', level: 'Process', icon: 'Repeat', description: 'Sprint cycles, user stories, collaboration' },
      { name: 'Software Engineering', level: 'Architecture', icon: 'Workflow', description: 'System requirements, UML modeling, modular design' },
      { name: 'Git & GitHub', level: 'Version Control', icon: 'GitBranch', description: 'Repository management & collaborative coding' },
      { name: 'Microsoft Excel', level: 'Productivity', icon: 'FileSpreadsheet', description: 'Advanced formulas, data organization' },
      { name: 'Cloud Security', level: 'Certified', icon: 'ShieldCheck', description: 'Palo Alto fundamentals & secure practices' },
    ],
  },

  projects: <Project[]>[
    {
      id: 'movie-ticket-booking',
      number: '01',
      title: 'Movie Ticket Booking System',
      tagline: 'End-to-end cinema reservation web portal with Django & SQL',
      category: 'Web',
      technologies: ['Python', 'Django', 'HTML', 'CSS', 'SQL'],
      description:
        'A comprehensive web-based movie ticket booking application developed with Django. Implemented user registration, secure session authentication, dynamic movie catalog listings, interactive showtime selection, seat booking management, and robust SQL database persistence.',
      responsibilities: [
        'Architected Django MVC backend routes and relational SQL database models.',
        'Engineered dynamic movie catalog with real-time showtime scheduling.',
        'Implemented secure user registration, credential hashing, and session management.',
        'Designed interactive web interface for ticket reservation and seat allocation.',
      ],
      highlights: [
        'Secure user authentication & account portal',
        'Dynamic movie & theater schedule listings',
        'Interactive ticket booking & seat reservation engine',
        'Relational SQL storage for orders and movie inventories',
      ],
      systemFlow: [
        'User Registration & Login Authentication',
        'Browse Movie Showcase & Select Date/Showtime',
        'Interactive Seat Selection & Booking Confirmation',
        'Database Transaction Persistence in SQL Schema',
      ],
      architectureSnippet: `class MovieTicketBooking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    movie = models.ForeignKey(Movie, on_delete=models.CASCADE)
    showtime = models.DateTimeField()
    seat_numbers = models.CharField(max_length=100)
    booking_status = models.CharField(max_length=20, default='CONFIRMED')
    created_at = models.DateTimeField(auto_now_add=True)`,
      githubUrl: 'https://github.com/Jishaaaaa',
      color: 'from-blue-600/20 to-cyan-500/10',
      accent: '#38bdf8',
    },
    {
      id: 'food-management-system',
      number: '02',
      title: 'Food Management System',
      tagline: 'Enterprise inventory and customer order tracking system',
      category: 'Enterprise',
      technologies: ['.NET', 'PHP', 'SQL'],
      description:
        'Designed and developed a full-fledged food management system to manage food items and customer orders. Integrated a structured SQL database for efficient data storage and retrieval.',
      responsibilities: [
        'Designed normalized relational SQL database schema for items, categories, and customer orders.',
        'Developed backend services leveraging .NET and PHP for transactional workflows.',
        'Created intuitive interfaces for real-time inventory tracking and order logging.',
        'Optimized SQL queries for rapid order lookup and item availability updates.',
      ],
      highlights: [
        'Real-time food item inventory & stock tracking',
        'Customer order processing & invoice generation',
        'High-performance SQL schema for rapid querying',
        'Multi-role administrative & order management coordination',
      ],
      systemFlow: [
        'Catalog Management & Stock Level Ingestion',
        'Customer Order Generation & Cart Checkout',
        'SQL Transaction Processing & Availability Decrement',
        'Order Fulfillment Tracking & History Logs',
      ],
      architectureSnippet: `// Order Processing Logic (.NET / SQL)
public async Task<OrderResult> ProcessOrderAsync(OrderRequest order) {
    using var transaction = await _dbContext.Database.BeginTransactionAsync();
    // Validate inventory stock, update order status & commit
    await _dbContext.Orders.AddAsync(newOrder);
    await _dbContext.SaveChangesAsync();
    await transaction.CommitAsync();
    return OrderResult.Success(newOrder.Id);
}`,
      githubUrl: 'https://github.com/Jishaaaaa',
      color: 'from-amber-600/20 to-orange-500/10',
      accent: '#fb923c',
    },
    {
      id: 'book-app-kotlin',
      number: '03',
      title: 'Book App (Android)',
      tagline: 'Native Android mobile application for browsing & managing book catalog',
      category: 'Mobile',
      technologies: ['Kotlin', 'Android SDK', 'XML Layouts'],
      description:
        'Developed an Android-based Book App using Kotlin. Designed a simple, user-friendly interface for browsing, categorizing, and managing book information.',
      responsibilities: [
        'Engineered native Android UI with Kotlin following modern ergonomic mobile guidelines.',
        'Implemented search and category filter algorithms for swift catalog browsing.',
        'Built local persistence modules for saving reading lists and book metadata.',
        'Optimized UI rendering and lifecycle states across varied mobile screen densities.',
      ],
      highlights: [
        'Native Kotlin performance with minimal footprint',
        'Fluid Android UI with smooth touch gestures',
        'Comprehensive book metadata & reading list management',
        'Offline-capable local catalog storage',
      ],
      systemFlow: [
        'Mobile App Initialization & Catalog Cache Load',
        'Real-Time Title & Author Search Filtering',
        'Detailed Book View with Synopsis & Rating Info',
        'Personal Library / Bookmark State Storage',
      ],
      architectureSnippet: `data class Book(
    val id: String,
    val title: String,
    val author: String,
    val category: String,
    val isBookmarked: Boolean = false
)

class BookAdapter(private val books: List<Book>) : RecyclerView.Adapter<BookViewHolder>() {
    // Clean RecyclerView binding & view state handling
}`,
      githubUrl: 'https://github.com/Jishaaaaa',
      color: 'from-emerald-600/20 to-teal-500/10',
      accent: '#34d399',
    },
    {
      id: 'fast-food-system-design',
      number: '04',
      title: 'Fast Food Management System',
      tagline: 'Comprehensive software engineering architecture & system specification',
      category: 'Architecture',
      technologies: ['Software Engineering', 'UML Modeling', 'System Design', 'Workflow Analysis', 'SRS Documentation'],
      description:
        'Designed and documented a Fast Food Management System by applying software engineering principles. Prepared comprehensive system requirements, UML diagrams, and structured workflow documentation.',
      responsibilities: [
        'Formulated complete Software Requirement Specifications (SRS) with functional & non-functional bounds.',
        'Constructed detailed UML diagrams including Use Case, Class, Sequence, and Activity diagrams.',
        'Mapped restaurant order lifecycle workflows from point-of-sale to kitchen display system.',
        'Defined database entity-relationship models and architectural modularity boundaries.',
      ],
      highlights: [
        'Standardized UML diagrams mapping POS and kitchen operations',
        'Rigorous Software Requirement Specifications (SRS)',
        'Fault-tolerant workflow sequence models',
        'Data flow diagrams & modular component decoupling',
      ],
      systemFlow: [
        'Customer Point of Sale (POS) Order Ingestion',
        'Kitchen Display & Expediter Synchronization',
        'Inventory Depletion & Supply Reordering Triggers',
        'Managerial Analytics & Daily Transaction Auditing',
      ],
      architectureSnippet: `/* UML Sequence Specification */
Customer -> POS_Terminal: PlaceOrder(Items, Payment)
POS_Terminal -> Order_Controller: ValidateAndCreateOrder()
Order_Controller -> Database: PersistTransaction(OrderEntity)
Order_Controller -> Kitchen_Display: BroadcastNewOrder(OrderPayload)
Kitchen_Display --> Expediter: OrderPrepared()
Expediter --> Customer: DeliverOrder()`,
      githubUrl: 'https://github.com/Jishaaaaa',
      color: 'from-purple-600/20 to-indigo-500/10',
      accent: '#a855f7',
    },
  ],

  experience: [
    {
      company: 'IGRA Company',
      role: 'Python Web Developer Intern',
      duration: 'June 2024 – July 2024',
      type: 'Internship',
      location: 'Bengaluru, India',
      responsibilities: [
        'Developed interactive web pages using Python, HTML, and CSS.',
        'Designed and implemented web forms with form submission and user interaction features.',
        'Assisted in developing and testing front-end components to ensure functionality and usability.',
        'Collaborated with the development team to enhance webpage performance and user experience.',
        'Applied Python programming concepts to build and maintain dynamic web applications.',
      ],
      technologies: ['Python', 'HTML', 'CSS', 'Web Forms', 'Front-End Testing'],
    },
  ],

  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Kristu Jayanti (Deemed to be University)',
      year: '2025 – 2027',
      score: 'Pursuing',
      details: 'Postgraduate studies focusing on Advanced Software Engineering, Cloud Computing, Database Management, and Enterprise Application Architectures.',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Kristu Jayanti College, Autonomous',
      year: '2022 – 2025',
      score: '74%',
      details: 'Graduated with strong academic performance in Computer Applications, Object Oriented Programming, Data Structures, Web Development, and Database Systems.',
    },
    {
      degree: 'Class XII (PUC - Pre-University Course)',
      institution: 'CMR National PU College',
      year: '2021 – 2022',
      score: '76%',
      details: 'Senior secondary education with focus on science and computer foundations.',
    },
    {
      degree: 'Class X (SSLC - Secondary School)',
      institution: 'St. Joseph Convent Girls High School',
      year: '2019 – 2020',
      score: '83.68%',
      details: 'Completed secondary education with distinction in science and mathematics.',
    },
  ],

  certifications: [
    {
      id: 'cert-ehe',
      name: 'Ethical Hacking Essentials (EHE)',
      issuer: 'Cynexera',
      year: '2026',
      category: 'Security',
      credentialBadge: 'Cybersecurity',
    },
    {
      id: 'cert-agile',
      name: 'Introduction to Agile',
      issuer: 'Simplilearn',
      year: '2026',
      category: 'Methodology',
      credentialBadge: 'Agile & Scrum',
    },
    {
      id: 'cert-da',
      name: 'Data Analytics Certification',
      issuer: 'Professional Training',
      year: '2026',
      category: 'Cloud & Data',
      credentialBadge: 'Analytics',
    },
    {
      id: 'cert-ml',
      name: 'Introduction to Machine Learning',
      issuer: 'NPTEL',
      year: '2026',
      category: 'AI & ML',
      credentialBadge: 'Machine Learning',
    },
    {
      id: 'cert-cisco',
      name: 'Cisco Certified Support Technician Cybersecurity',
      issuer: 'Cisco',
      year: '2025',
      category: 'Security',
      credentialBadge: 'Cisco Certified',
    },
    {
      id: 'cert-excel',
      name: 'Microsoft Excel Masterclass',
      issuer: 'Udemy',
      year: '2025',
      category: 'Cloud & Data',
      credentialBadge: 'Data Management',
    },
    {
      id: 'cert-blockchain',
      name: 'Blockchain in Depth',
      issuer: 'Infosys Springboard',
      year: '2025',
      category: 'Development',
      credentialBadge: 'Blockchain',
    },
    {
      id: 'cert-java',
      name: 'Java Programming Fundamentals',
      issuer: 'Infosys Springboard',
      year: '2025',
      category: 'Development',
      credentialBadge: 'Java Core',
    },
    {
      id: 'cert-mongodb',
      name: 'MongoDB Certification - Java Developer Path',
      issuer: 'MongoDB University',
      year: '2024',
      category: 'Cloud & Data',
      credentialBadge: 'NoSQL Database',
    },
    {
      id: 'cert-python',
      name: 'The Joy of Computing Using Python',
      issuer: 'NPTEL',
      year: '2024',
      category: 'Development',
      credentialBadge: 'Python Programming',
    },
    {
      id: 'cert-paloalto',
      name: 'Cloud Security Fundamentals',
      issuer: 'Palo Alto Networks',
      year: '2024',
      category: 'Security',
      credentialBadge: 'Cloud Security',
    },
  ] as Certification[],

  leadershipAndVolunteering: [
    {
      title: 'Event Coordinator — SHELLS College Fest',
      organization: 'Kristu Jayanti College',
      year: '2025',
      description: 'Served as an active Coordinator for the prestigious SHELLS college event, spearheading cross-functional team coordination, schedule planning, student engagement, and successful execution of technical and cultural events.',
    },
    {
      title: 'Volunteer — Farmers Market Initiative',
      organization: 'Community Outreach Program',
      year: '2025',
      description: 'Volunteered to organize, manage local logistics, and coordinate community stall allocations for the Farmers Market initiative, promoting sustainable local commerce.',
    },
    {
      title: 'Department Activities Volunteer & Technical Events Team Member',
      organization: 'Department of Computer Science',
      year: '2022 – 2025',
      description: 'Actively organized coding contests, technical symposiums, peer review sessions, and departmental workshops as a trusted student team member.',
    },
  ] as VolunteerItem[],

  athletics: {
    title: 'Sports & Athletics Achievements',
    description: 'Won multiple prizes in Sports and Athletics at school, college-level, and state-level competitions.',
    traits: ['Discipline', 'Strategic Focus', 'Endurance', 'High Team Spirit'],
  },
};
