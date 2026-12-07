export type FounderProfile = {
  id: string;
  name: string;
  domainTag: string;
  role: string;
  title: string;
  bio: string;
  topicsTaught: string[];
  keyStats: { value: string; label: string }[];
  previousWork: string[];
  highlights: string[];
  portfolioUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
};

export const FOUNDERS: FounderProfile[] = [
  {
    id: "poorvik",
    name: "Poorvik K.G.",
    domainTag: "LeetCode Guardian · National CP Winner · DSA Lead",
    role: "Co-Founder & Algorithmic Lead",
    title: "National-Level CP Winner · LeetCode Guardian (Global Rank 2,000) · 4,000+ Problems Solved",
    bio: "National-level competitive programming competition winner and dedicated problem solver with a strong foundation in Data Structures and Algorithms, having solved over 4,000 problems. A LeetCode Guardian with a global ranking of 2,000 and Institute Rank 1 on GeeksforGeeks, he is also passionate about Backend Development and System Design. Beyond his technical pursuits, he has demonstrated strong leadership and community-building abilities through his roles as President of the Nucleus Club and Campus Representative. Having guided over 1,000 students in Data Structures and Algorithms, he is passionate about sharing knowledge, mentoring aspiring developers, and making quality technical education more accessible.",
    topicsTaught: [
      "Advanced Data Structures & Algorithms (Trees, Graphs, DP)",
      "Competitive Programming & Global Contest Strategy",
      "Online Assessment (OA) Speed & Edge Case Handling",
      "Backend Architecture & Database Query Optimization",
    ],
    keyStats: [
      { value: "4,000+", label: "Problems Solved" },
      { value: "National", label: "CP Winner" },
      { value: "Top 2,000", label: "LeetCode Rank" },
      { value: "1,000+", label: "Students Guided" },
    ],
    highlights: [
      "Winner of national-level Competitive Programming (CP) competition",
      "LeetCode Guardian badge (Top 0.1% worldwide) & GFG Institute Rank 1",
      "Solved 4,000+ algorithmic problems across LeetCode, GFG & Codeforces",
      "Guided 1,000+ students from basic arrays to advanced graph theory",
    ],
    previousWork: [
      "President & Technical Lead at Nucleus Club, spearheading campus-wide coding cohorts",
      "Designed and delivered structured DSA bootcamps for over 1,000 collegiate students",
      "Consistent LeetCode Guardian rating in weekly global algorithmic contests",
      "Built resilient backend microservices and database schemas for campus platforms",
    ],
    githubUrl: "https://github.com/poorvikkg",
    linkedinUrl: "https://linkedin.com/in/poorvikkg",
  },
  {
    id: "prajwal",
    name: "Prajwal Gaonkar",
    domainTag: "National Hackathon Winner · AI/ML & Systems Lead",
    role: "Co-Founder & Systems Architecture Lead",
    title: "National-Level Hackathon Winner · Open-Source Contributor · Former Nucleus Technical Lead",
    bio: "Prajwal Gaonkar is a national-level hackathon winner, open-source contributor, and former Technical Lead at Nucleus, with a strong foundation in DSA, system design, software development, and AI/ML. He has mentored 200+ students, helping them strengthen their technical fundamentals, develop problem-solving abilities, and explore emerging technologies. With hands-on experience building and scaling systems, he brings both practical technical knowledge and a passion for simplifying complex concepts and making technology accessible to students.",
    topicsTaught: [
      "High-Throughput System Design (LLD & HLD, Caching, Sharding)",
      "Applied AI & Machine Learning (RAG, Vector DBs, LLM Inference)",
      "Scalable Software Architecture & Microservices Communications",
      "Distributed Systems Reliability & CAP Theorem Trade-Offs",
    ],
    keyStats: [
      { value: "National", label: "Hackathon Winner" },
      { value: "200+", label: "Students Mentored" },
      { value: "Tech Lead", label: "Nucleus Club" },
      { value: "Open Source", label: "Systems Builder" },
    ],
    highlights: [
      "Winner at national-level hackathons building production-ready systems",
      "Former Technical Lead at Nucleus directing platform architecture",
      "Deep expertise in AI/ML pipelines, vector embeddings, and LLM systems",
      "Verified open-source contributor with portfolio at prajwalgaonkar.in",
    ],
    previousWork: [
      "Architected and deployed high-traffic software platforms as Nucleus Technical Lead",
      "Authored open-source libraries and developer tools for the engineering community",
      "Conducted specialized System Design and AI/ML bootcamps for engineering cohorts",
      "Mentored 200+ students from zero baseline to advanced software engineering competence",
    ],
    portfolioUrl: "https://prajwalgaonkar.in",
    githubUrl: "https://github.com/prajwalgaonkar",
    linkedinUrl: "https://linkedin.com/in/prajwalgaonkar",
  },
  {
    id: "rakshith",
    name: "Rakshith D souza",
    domainTag: "National Hackathon Winner · Linux & Full-Stack Lead",
    role: "Co-Founder & Full-Stack Systems Lead",
    title: "National-Level Hackathon Winner · Systems Engineer · Former Nucleus Development Lead",
    bio: "Rakshith D souza is a national-level hackathon winner and software engineer with deep expertise in Data Structures and Algorithms, full-stack development, and system design. As former Development Lead at Nucleus Club, he directed technical initiatives, architected and delivered software platforms, and built a collaborative engineering culture that mentored 100+ aspiring developers. His experience spans backend engineering, 3D graphics, and game development, and he brings a systems-level perspective shaped by a long-standing focus on Linux and operating systems. Having competed and won across 10+ hackathons while contributing to open source, he is committed to solving real-world problems with well-engineered solutions.",
    topicsTaught: [
      "Full-Stack Web Engineering & Resilient API Design",
      "Linux Operating System Internals, Concurrency & Syscalls",
      "Low-Level Systems Architecture & Memory Optimization",
      "3D Graphics Engines & Rapid 24-Hour Hackathon Delivery",
    ],
    keyStats: [
      { value: "National", label: "Hackathon Winner" },
      { value: "10+", label: "Hackathons" },
      { value: "100+", label: "Devs Mentored" },
      { value: "Linux & OS", label: "Systems Depth" },
    ],
    highlights: [
      "Winner at national-level hackathons across 10+ major competitions",
      "Former Development Lead at Nucleus Club delivering core platforms",
      "Deep systems expertise in Linux, operating system internals & 3D graphics",
      "Mentored 100+ junior developers in production engineering and Git workflows",
    ],
    previousWork: [
      "Directed software platform initiatives and engineering culture at Nucleus Club",
      "Built full-stack production platforms, real-time backend systems, and 3D graphics engines",
      "Competed and placed in 10+ major collegiate and national hackathons",
      "Guided 100+ junior developers in Linux tooling, clean Git practices, and full-stack deployment",
    ],
    githubUrl: "https://github.com/rakshithdsouza",
    linkedinUrl: "https://linkedin.com/in/rakshithdsouza",
  },
];

export const TRIAL_PROCESS = {
  headline: "How the 2-Day Free Campus Trial Works",
  subtitle:
    "We visit your campus and teach for 2 days 100% free of charge. Review the impact, then decide on full-time training.",
  steps: [
    {
      step: 1,
      title: "Pick Any Topic",
      desc: "Choose DSA, High-Throughput System Design, Full-Stack Systems, or Applied AI/ML based on your students' semester requirements.",
    },
    {
      step: 2,
      title: "2 Days Live on Campus",
      desc: "Our mentors conduct 16 hours of live coding directly in your college computer labs. Empty IDE buffers, zero slides, 100% practical coding.",
    },
    {
      step: 3,
      title: "Review & Decide",
      desc: "Evaluate student attendance, engagement, and diagnostic test results. If your faculty and students love the outcomes, discuss full-time training.",
    },
  ],
};
