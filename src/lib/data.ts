export const careerGoals = [
  { value: "frontend", label: "Frontend Development" },
  { value: "backend", label: "Backend Development" },
  { value: "datascience", label: "Data Science" },
  { value: "devops", label: "DevOps" },
  { value: "other", label: "Other" },
];

export const questions = [
  {
    id: "q1",
    text: "How would you rate your proficiency in JavaScript?",
    options: ["Beginner", "Intermediate", "Advanced", "Expert"],
  },
  {
    id: "q2",
    text: "Which of these concepts are you most familiar with?",
    options: ["REST APIs", "GraphQL", "WebSockets", "I'm new to these"],
  },
  {
    id: "q3",
    text: "Have you worked with cloud platforms like AWS, GCP, or Azure?",
    options: ["Yes, extensively", "A little", "Not at all"],
  },
  {
    id: "q4",
    text: "What is your experience with containerization technologies like Docker and Kubernetes?",
    options: ["Very experienced", "Some experience", "Beginner", "No experience"],
  },
  {
    id: "q5",
    text: "How comfortable are you with data structures and algorithms?",
    options: ["Very comfortable", "Somewhat comfortable", "Not very comfortable", "I need to learn the basics"],
  },
];

export type Roadmap = {
  title: string;
  skillLevel: string;
  track: string[];
  timeline: string;
  pace: string;
  pricing: {
    monthly: number;
    annually: number;
  };
  peerLearning: string;
};

export const roadmaps: Record<string, Roadmap> = {
  frontend: {
    title: "Frontend Development Roadmap",
    skillLevel: "Beginner to Advanced",
    track: ["HTML, CSS, & JavaScript", "React & Modern Frameworks", "Advanced CSS & Animations", "State Management", "Testing & Deployment"],
    timeline: "6-9 Months",
    pace: "10-15 hours/week",
    pricing: { monthly: 49, annually: 499 },
    peerLearning: "Join our vibrant frontend channel on Discord to collaborate on projects and get feedback from peers and mentors."
  },
  backend: {
    title: "Backend Development Roadmap",
    skillLevel: "Beginner to Advanced",
    track: ["Choose a Language (Node.js/Python/Go)", "Databases (SQL & NoSQL)", "API Design & Development", "Authentication & Security", "Microservices & Deployment"],
    timeline: "8-12 Months",
    pace: "10-15 hours/week",
    pricing: { monthly: 59, annually: 599 },
    peerLearning: "Connect with fellow backend developers in our community. Participate in hackathons and build robust applications together."
  },
  datascience: {
    title: "Data Science Roadmap",
    skillLevel: "Beginner to Advanced",
    track: ["Python for Data Science", "Statistics & Probability", "Machine Learning Algorithms", "Data Visualization & Storytelling", "Big Data Technologies"],
    timeline: "9-14 Months",
    pace: "12-18 hours/week",
    pricing: { monthly: 79, annually: 799 },
    peerLearning: "Our data science study groups are perfect for tackling complex problems. Share your findings and learn from others' analyses."
  },
  devops: {
    title: "DevOps Roadmap",
    skillLevel: "Beginner to Advanced",
    track: ["Linux & Scripting", "CI/CD Pipelines", "Infrastructure as Code (Terraform)", "Containerization (Docker & Kubernetes)", "Monitoring & Observability"],
    timeline: "7-10 Months",
    pace: "10-15 hours/week",
    pricing: { monthly: 69, annually: 699 },
    peerLearning: "The DevOps community is all about collaboration. Join our forums to discuss best practices for infrastructure and automation."
  },
  other: {
    title: "Customized Career Roadmap",
    skillLevel: "Varies",
    track: ["Foundational Skills Assessment", "Personalized Learning Path Creation", "Specialized Topic Modules", "Project-Based Learning", "Career Services"],
    timeline: "Custom",
    pace: "Flexible",
    pricing: { monthly: 99, annually: 999 },
    peerLearning: "Even with a custom path, you're not alone. We'll connect you with peers on similar journeys for support and collaboration."
  },
};
