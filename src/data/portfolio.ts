export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  url?: string;
  github?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: SkillCategory[];
  projects: Project[];
  social: SocialLink[];
  github: string;
}

export const portfolioData: PortfolioData = {
  name: "Andrew Berg",
  title: "Senior Software Engineer",
  email: "bergandrew865@gmail.com",
  phone: "657 686 6750",
  summary:
    "Experienced senior software engineer with 10 years of expertise in utilizing cutting-edge technologies to drive business outcomes and enhance user experiences. Proficient in various programming languages and frameworks, with a specific focus on generative AI projects, operational efficiency, and team leadership.",
  experience: [
    {
      company: "Maya AI",
      role: "Lead Software Engineer",
      period: "2024.02 – Present",
      location: "Tampa, FL",
      description: [
        "Led the team to build Robotic Process Automation (RPA) system automating complex workflows, increasing contact rate to over 70% and conversion rate to 35%.",
        "Designed and implemented a workflow studio canvas to enable seamless management of workflows.",
        "Integrated MCP to enable real-time, context-aware interactions within the system.",
        "Built prompt engineering studio and engine to create, evaluate and manage custom prompts.",
        "Developed Infrastructure as Code (IaC) solutions using Terraform and AWS for scalable deployments.",
        "Integrated third-party services including Slack, Calendly, Typeform, and SMS services.",
        "Built ELK (Elasticsearch, Logstash, Kibana) dashboard for real-time system performance tracking.",
        "Led efforts to achieve SOC compliance, ensuring adherence to security standards.",
        "Provided mentorship and led code reviews to maintain high standards of code quality.",
      ],
    },
    {
      company: "Scale AI",
      role: "Senior Full Stack Developer",
      period: "2021.09 – 2024.02",
      location: "San Francisco, CA",
      description: [
        "Spearheaded the development of a Model Evaluation Platform for testing, comparing, and validating generative AI models at scale.",
        "Implemented Retrieval-Augmented Generation (RAG) workflows to enhance information retrieval and AI response accuracy.",
        "Integrated modern LLM frameworks including LangChain to orchestrate complex generative workflows.",
        "Developed a comprehensive system for model fine-tuning based on specific data sets.",
        "Integrated Stripe payment solutions for secure and seamless online transactions.",
        "Optimized database schemas and queries for high performance with large datasets essential for LLM training.",
        "Developed and deployed MLOps pipelines for automating model training, validation, and deployment.",
      ],
    },
    {
      company: "Presto",
      role: "Senior Software Engineer",
      period: "2019.02 – 2021.08",
      location: "San Carlos, CA",
      description: [
        "Spearheaded the design and implementation of RESTful APIs for AI-driven automation solutions within restaurant environments.",
        "Created a robust and scalable back-end architecture to support real-time order processing in drive-thru systems.",
        "Improved data pipelines to enhance data processing and scheduling for analytics and operational insights.",
        "Played a key role in database schema design using PostgreSQL with complex SQL queries.",
        "Built a comprehensive data processing and analytics module for efficient data transformation.",
        "Integrated Datadog and PagerDuty for system health tracking in mission-critical order processing.",
      ],
    },
    {
      company: "Walmart Global Tech",
      role: "Full Stack Developer",
      period: "2014.09 – 2018.12",
      location: "San Francisco, CA",
      description: [
        "Built web interfaces ensuring seamless user experiences across diverse devices.",
        "Enhanced site efficiency with React, Angular and Vue, achieving 30% improvement in page load times.",
        "Collaborated with UX/UI designers to convert design concepts into high-quality UI components.",
        "Adopted responsive design strategies using Tailwind CSS for scalable and maintainable interfaces.",
        "Integrated Laravel with SQL and NoSQL databases for efficient data management.",
      ],
    },
  ],
  education: [
    {
      institution: "National Taiwan University",
      degree: "Bachelor of Computer Science",
      period: "2010 – 2014",
    },
  ],
  skills: [
    {
      category: "Back End",
      items: [
        "Python", "Django", "Flask", "FastAPI", "Node.js", "NestJS",
        "GraphQL", "PostgreSQL", "MongoDB", "Redis", "Kafka",
        "Elasticsearch", "LangChain", "LangGraph",
      ],
    },
    {
      category: "Front End",
      items: [
        "React", "Next.js", "TypeScript", "Angular", "Vue", "Svelte",
        "Tailwind CSS", "Redux", "React Native",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform",
        "Jenkins", "CI/CD", "Git",
      ],
    },
    {
      category: "AI & ML",
      items: [
        "LLM Fine-tuning", "RAG", "MLOps", "FAISS", "LangSmith",
        "Prompt Engineering", "Model Evaluation",
      ],
    },
    {
      category: "Languages",
      items: [
        "TypeScript", "Python", "Go", "Rust", "Java", "C/C++", "Scala",
      ],
    },
  ],
  projects: [],
  social: [
    { platform: "GitHub", url: "https://github.com/andrewsort", icon: "FaGithub" },
    { platform: "LinkedIn", url: "https://www.linkedin.com/in/andrew-berg-b4b404273/", icon: "FaLinkedin" },
    { platform: "X", url: "https://x.com/abergknows", icon: "FaXTwitter" },
    { platform: "Codeforces", url: "https://codeforces.com/profile/hmm_dream_big", icon: "SiCodeforces" },
    { platform: "Calendar", url: "https://cal.com/andrew-berg", icon: "FaCalendarAlt" },
  ],
  github: "andrewsort",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },

  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
