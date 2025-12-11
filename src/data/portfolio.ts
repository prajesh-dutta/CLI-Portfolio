export const portfolioData = {
    name: "Prajesh Dutta",
    username: "prajesh",
    title: "Backend Developer | Cloud Architect | Cybersecurity Specialist",

    about: {
        bio: `I am a B.Tech Computer Science student at VIT, passionate about building secure and scalable systems. With a strong foundation in backend development, cloud architecture, and cybersecurity, I bridge the gap between robust engineering and intelligent security.`,
        education: "Vellore Institute of Technology (VIT) - B.Tech CSE",
        location: "Vellore, India",
    },

    skills: {
        languages: ["Python", "Java", "JavaScript", "TypeScript", "C/C++", "SQL", "Shell Scripting"],
        frontend: ["React.js", "Vite", "Bootstrap", "Tailwind CSS", "ShadCN UI"],
        backend: ["Node.js", "Express.js", "Flask", "REST APIs", "WebSockets", "Microservices"],
        aiml: ["LangChain", "scikit-learn", "Random Forest", "Gradient Boosting", "FAISS", "RAG"],
        databases: ["MongoDB", "Redis", "PostgreSQL", "SQLite", "PL/SQL"],
        devops: ["Docker", "Git", "GitHub", "AWS", "Azure", "GCP", "Oracle Cloud", "Linux"],
        security: ["Burp Suite", "Wireshark", "Metasploit", "Nmap", "Maltego"],
    },

    experience: [
        {
            company: "Alchemyst AI",
            role: "Agentic Engineering Intern",
            period: "May 2025 – Jun 2025",
            location: "Bangalore, India (Remote)",
            description: [
                "Architected and deployed AlchEMAIList, an AI-powered email agent with Gmail OAuth",
                "Processed 1,000+ daily emails with 95% classification accuracy",
                "Engineered multi-agent workflow using Alchemyst LLM and Gemini fallback",
                "Achieved 99.9% uptime with intelligent email summarization and replies",
                "Developed responsive React dashboard with Vite, TailwindCSS, and ShadCN UI",
                "Reduced average task completion time by 40%",
            ],
        },
    ],

    projects: [
        {
            name: "TeleHub",
            description: "Cloud-Native Media Processing Platform",
            tech: ["React", "Node.js", "TypeScript", "Google Cloud", "Redis"],
            highlights: [
                "Launched cloud-native media platform supporting 5,000+ concurrent users",
                "Optimized media processing pipeline using FFmpeg and Redis caching",
                "Achieved sub-500ms media serving latency",
                "Reduced bandwidth costs by 40%",
            ],
            period: "May 2025 – Jun 2025",
        },
        {
            name: "SecureNet SOC Dashboard",
            description: "Automated Security Operations Center Dashboard",
            tech: ["React", "TypeScript", "Flask", "WebSockets", "PostgreSQL"],
            highlights: [
                "Developed automated IP reputation checking using VirusTotal & AbuseIPDB APIs",
                "Increased IP reputation scoring accuracy by 35%",
                "Decreased false positives by 20%",
                "Improved incident response time by 60% through optimized PostgreSQL queries",
            ],
            period: "Feb 2025 – Mar 2025",
        },
        {
            name: "ML-Powered Web Vulnerability Detective",
            description: "Burp Suite Extension for Automated Security Testing",
            tech: ["Python", "Burp Suite", "scikit-learn", "Flask"],
            highlights: [
                "Designed Burp Suite extension using ensemble ML models",
                "Achieved 95% detection accuracy for SQL Injection and XSS attacks",
                "Reduced false positives by 60%",
                "Automated URL analysis enabling focus on critical incidents",
            ],
            period: "Nov 2024 – Dec 2024",
        },
    ],

    certifications: [
        "AWS Certified Solutions Architect Associate",
        "Oracle Cloud Infrastructure Architect",
        "Microsoft Certified: Azure Developer Associate",
        "MongoDB Associate Developer",
        "Microsoft Certified: Azure AI Fundamentals",
    ],

    achievements: [
        "Oracle Raise Your Game Challenge: Global Rank 3 (Top 0.1%)",
        "CodeChef 4-Star Rating (1870 points)",
        "Solved 300+ problems on LeetCode & GeeksforGeeks",
    ],

    contact: {
        email: "prajeshdutta2004@gmail.com",
        linkedin: "linkedin.com/in/prajesh-dutta",
        github: "github.com/prajeshdutta",
        portfolio: "prajes.me",
    },

    social: {
        linkedin: "https://linkedin.com/in/prajesh-dutta",
        github: "https://github.com/prajeshdutta",
        email: "mailto:prajeshdutta2004@gmail.com",
    },
};

export type PortfolioData = typeof portfolioData;
