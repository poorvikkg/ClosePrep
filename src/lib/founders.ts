export type FounderProfile = {
  id: string;
  name: string;
  role: string;
  title: string;
  bio: string;
  topicsTaught: string[];
  keyStats: { value: string; label: string }[];
  previousWork: string[];
  portfolioUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
};

export const FOUNDERS: FounderProfile[] = [
  {
    id: "poorvik",
    name: "Poorvik K.G.",
    role: "Co-Founder & Competitive Programming Lead",
    title: "LeetCode Guardian · 4,000+ Problems Solved · Former Nucleus Club President",
    bio: "Dedicated problem solver and technology enthusiast with a strong foundation in Data Structures and Algorithms, having solved over 4,000 problems. A LeetCode Guardian with a global ranking of 2,000 and Institute Rank 1 on GeeksforGeeks. Passionate about Backend Development and System Design. Beyond his technical pursuits, he has demonstrated strong leadership and community-building abilities through his roles as President of the Nucleus Club and Campus Representative. Having guided over 1,000 students in Data Structures and Algorithms, he is passionate about sharing knowledge, mentoring aspiring developers, and making quality technical education more accessible.",
    topicsTaught: [
      "Advanced Data Structures & Algorithms",
      "Competitive Programming & Codeforces Drills",
      "Online Assessment (OA) Speed Strategy",
      "Backend Architecture & Database Foundations",
    ],
    keyStats: [
      { value: "4,000+", label: "Problems Solved" },
      { value: "Top 2,000", label: "LeetCode Global Rank" },
      { value: "Rank 1", label: "GeeksforGeeks Institute" },
      { value: "1,000+", label: "Students Guided" },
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
    role: "Co-Founder & Systems Architecture Lead",
    title: "Open-Source Contributor · Systems Scaler · Former Nucleus Tech Lead",
    bio: "Prajwal Gaonkar is an open-source contributor and former Technical Lead at Nucleus, with a strong foundation in DSA, system design, software development, and AI/ML. He has mentored 200+ students, helping them strengthen their technical fundamentals, develop problem-solving abilities, and explore emerging technologies. With hands-on experience building and scaling systems, he brings both practical technical knowledge and a passion for simplifying complex concepts and making technology accessible to students.",
    topicsTaught: [
      "High-Scale System Design (LLD & HLD)",
      "Applied Machine Learning & AI Systems",
      "Scalable Software Development & Clean Architecture",
      "Algorithmic Problem Solving & System Trade-Offs",
    ],
    keyStats: [
      { value: "200+", label: "Students Mentored" },
      { value: "Former Tech Lead", label: "Nucleus Club" },
      { value: "Open Source", label: "Active Contributor" },
      { value: "Systems & AI", label: "Core Specialization" },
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
    role: "Co-Founder & Full-Stack Systems Lead",
    title: "Systems Engineer · 10+ Hackathons · Former Nucleus Development Lead",
    bio: "Rakshith D souza is a software engineer with deep expertise in Data Structures and Algorithms, full-stack development, and system design. As former Development Lead at Nucleus Club, he directed technical initiatives, architected and delivered software platforms, and built a collaborative engineering culture that mentored 100+ aspiring developers. His experience spans backend engineering, 3D graphics, and game development, and he brings a systems-level perspective shaped by a long-standing focus on Linux and operating systems. A recognized participant in 10+ hackathons and an active open-source contributor, he is committed to solving real-world problems with well-engineered solutions and to sharing his knowledge with the developer community.",
    topicsTaught: [
      "Full-Stack Web Systems & Production Engineering",
      "Linux, Operating Systems & Low-Level Internals",
      "Backend Architecture & Distributed Databases",
      "Rapid Hackathon MVP Prototyping & 3D Graphics",
    ],
    keyStats: [
      { value: "10+", label: "Hackathons Recognized" },
      { value: "100+", label: "Developers Mentored" },
      { value: "Former Dev Lead", label: "Nucleus Club" },
      { value: "Linux & OS", label: "Systems Perspective" },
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
  duration: "2 Days Free On-Campus Trial",
  tagline: "Teach for Free · Review the Impact · Hire Full-Time",
  description:
    "We visit your college campus and deliver a 2-day live technical training workshop at zero cost. You choose which topic we teach (flexible: DSA, Full-Stack, System Design, or AI/ML). After 2 days, review student feedback and diagnostic performance to decide if you want us for full-time placement training.",
  steps: [
    {
      step: "01",
      title: "Pick Any Topic",
      desc: "Completely flexible. Select DSA, Full-Stack Development, System Design, or AI/ML based on your students' immediate placement needs.",
    },
    {
      step: "02",
      title: "2-Day Free Campus Trial",
      desc: "We teach live in your computer labs on empty screens for 2 days. 100% free of charge, with zero institutional budget required.",
    },
    {
      step: "03",
      title: "Review & Hire Full-Time",
      desc: "Review student feedback, engagement, and benchmark problem-solving results. If your faculty and students love the outcomes, bring us for full-time training.",
    },
  ],
};
