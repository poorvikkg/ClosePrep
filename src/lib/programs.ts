export interface TrainingTopic {
  id: string;
  number: string;
  title: string;
  leadInstructor: string;
  instructorRole: string;
  summary: string;
  trialCoverage: string;
  fullTimeCoverage: string;
  keySkills: string[];
}

export const TRAINING_TOPICS: TrainingTopic[] = [
  {
    id: "dsa",
    number: "01",
    title: "Data Structures & Algorithms",
    leadInstructor: "Poorvik K.G.",
    instructorRole: "National CP Winner · LeetCode Guardian · 4,000+ Solved",
    summary:
      "Contest-grade algorithmic problem solving designed to clear product company Online Assessments (OAs) and technical screening rounds.",
    trialCoverage:
      "2-Day Trial: Core pattern recognition, array & two-pointer masterclass, recursion trees, and timed OA speed strategies.",
    fullTimeCoverage:
      "Full-Time: Advanced DP, graphs, segment trees, Codeforces rating acceleration, and company-specific OA simulations.",
    keySkills: ["Arrays & HashMaps", "Binary Search", "Dynamic Programming", "Graph Algorithms", "OA Speed Tactics"],
  },
  {
    id: "system-design",
    number: "02",
    title: "High-Scale System Design",
    leadInstructor: "Prajwal Gaonkar",
    instructorRole: "National Hackathon Winner · Former Tech Lead, Nucleus",
    summary:
      "Practical Low-Level Design (LLD) and High-Level Design (HLD) taught through real production architectures and trade-offs.",
    trialCoverage:
      "2-Day Trial: Clean OOP principles, design patterns (Factory, Strategy, Observer), and scaling a basic service with caching.",
    fullTimeCoverage:
      "Full-Time: Microservices, message queues (Kafka/RabbitMQ), database sharding, CAP theorem trade-offs, and distributed consensus.",
    keySkills: ["OOP Design Patterns", "SOLID Principles", "Distributed Caching", "Rate Limiting", "High-Load Schemas"],
  },
  {
    id: "full-stack",
    number: "03",
    title: "Full-Stack Software Engineering",
    leadInstructor: "Rakshith D souza",
    instructorRole: "National Hackathon Winner · Former Dev Lead, Nucleus",
    summary:
      "Building and shipping robust production web platforms, API architecture, relational databases, and clean Linux developer workflows.",
    trialCoverage:
      "2-Day Trial: Full-stack prototype from scratch — modern frontend, REST API, relational schema, and Git collaboration.",
    fullTimeCoverage:
      "Full-Time: Enterprise React & TypeScript, backend microservices, PostgreSQL indexing, Docker containers, and CI/CD pipelines.",
    keySkills: ["React / TypeScript", "Node.js / Express", "PostgreSQL", "Linux Tooling", "Docker & CI/CD"],
  },
  {
    id: "ai-ml",
    number: "04",
    title: "Applied AI & Machine Learning",
    leadInstructor: "Prajwal Gaonkar & Rakshith D souza",
    instructorRole: "Systems & ML Engineering Mentors",
    summary:
      "Demystifying machine learning and generative AI with hands-on pipelines, PyTorch models, and real-world engineering integration.",
    trialCoverage:
      "2-Day Trial: Practical data pipelines with Pandas, feature engineering, and deploying your first predictive model.",
    fullTimeCoverage:
      "Full-Time: Deep learning architectures, neural network training, vector search embeddings, and production AI application layers.",
    keySkills: ["PyTorch & NumPy", "Feature Engineering", "Predictive Modeling", "Vector Databases", "API Integrations"],
  },
];
