/**
 * Default Profile Data for Student Portfolio Software
 * Contains showcase information representing a highly accomplished CS student.
 * This is saved into localStorage on first load and managed dynamically by the admin dashboard.
 */

const DEFAULT_PROFILE_DATA = {
  profile: {
    name: "Alex Rivera",
    title: "AI Researcher & Full-Stack Developer",
    subtitle: "Senior Computer Science Student @ Stanford University",
    avatar: "assets/avatar.png",
    email: "alex.rivera@stanford.edu",
    phone: "+1 (555) 019-2834",
    location: "Stanford, CA",
    bio: "I am a passionate Computer Science senior specializing in Artificial Intelligence and modern Full-Stack Web Development. I love building intelligent applications that solve real-world problems and have a strong foundation in algorithm design, systems programming, and human-computer interaction.",
    bioShort: "Senior CS student at Stanford University building full-stack web applications and deep learning models.",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  },
  academics: {
    institution: "Stanford University",
    degree: "Bachelor of Science in Computer Science",
    duration: "2022 - 2026",
    overallCgpa: "3.91",
    maxCgpa: "4.00",
    semesters: [
      { semester: "Sem 1", gpa: 3.82, cgpa: 3.82 },
      { semester: "Sem 2", gpa: 3.88, cgpa: 3.85 },
      { semester: "Sem 3", gpa: 3.95, cgpa: 3.88 },
      { semester: "Sem 4", gpa: 3.90, cgpa: 3.89 },
      { semester: "Sem 5", gpa: 3.96, cgpa: 3.90 },
      { semester: "Sem 6", gpa: 3.98, cgpa: 3.91 },
      { semester: "Sem 7", gpa: 4.00, cgpa: 3.92 }
    ],
    courses: [
      "CS 106B: Programming Abstractions",
      "CS 107: Computer Organization & Systems",
      "CS 110: Principles of Computer Systems",
      "CS 221: Artificial Intelligence: Principles & Techniques",
      "CS 229: Machine Learning",
      "CS 142: Web Applications"
    ]
  },
  skills: [
    { name: "JavaScript / TypeScript", category: "Technical & Coding", score: 95 },
    { name: "Python (PyTorch / NumPy)", category: "Technical & Coding", score: 90 },
    { name: "HTML5 & CSS3 (Grid / Flex)", category: "Technical & Coding", score: 95 },
    { name: "Node.js & Express", category: "Technical & Coding", score: 85 },
    { name: "SQL & NoSQL Databases", category: "Technical & Coding", score: 88 },
    { name: "C++ / Systems Programming", category: "Technical & Coding", score: 80 },
    { name: "Git & GitHub Version Control", category: "Tools & Technologies", score: 95 },
    { name: "Docker & Containerization", category: "Tools & Technologies", score: 75 },
    { name: "Vercel / Netlify / AWS Cloud", category: "Tools & Technologies", score: 85 },
    { name: "Figma (UI/UX Design)", category: "Tools & Technologies", score: 80 },
    { name: "Technical Writing & Docs", category: "Soft Skills", score: 90 },
    { name: "Team Collaboration (Agile)", category: "Soft Skills", score: 95 },
    { name: "Problem Solving & Research", category: "Soft Skills", score: 95 }
  ],
  projects: [
    {
      id: "proj-1",
      title: "NeuroScan AI",
      category: "AI/ML",
      description: "An automated deep learning diagnostic application that detects neural anomalies in MRI scans with 98.4% validation accuracy.",
      longDescription: "Developed a convolutional neural network model using PyTorch to analyze brain MRI scans. Integrated the PyTorch model with an Express.js and Socket.io server to deliver real-time diagnoses and probability maps to a web-based client. Implemented premium glassmorphic UI dashboards for radiologists to overlay confidence heatmaps and filter scans by category.",
      tags: ["AI/ML", "PyTorch", "Node.js", "Websockets"],
      image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      id: "proj-2",
      title: "Synapse Notes",
      category: "Frontend",
      description: "A bidirectional, graph-based markdown note-taking app enabling visual mapping of knowledge connections.",
      longDescription: "Built a complex note-taking interface where nodes represent notes and edges represent bidirectional links. Using modern SVG and canvas layouts, created a physics-based visual network graph that renders in real-time. Features search, dark mode themes, auto-saving in indexedDB, and direct local markdown file import/export capabilities.",
      tags: ["Frontend", "Vanilla JS", "Canvas API", "IndexedDB", "Markdown"],
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      id: "proj-3",
      title: "Aether CMS & Static Gen",
      category: "Web Dev",
      description: "A lightweight, super-fast visual editor and static site generator designed for portfolios and student project blogs.",
      longDescription: "Designed an in-browser visual workspace that builds landing pages dynamically. Includes components for hero banners, layouts, grids, contact cards, and timelines. Outputs clean, semantic HTML/CSS in a single downloadable zip file, generating 100/100 Lighthouse performance scores.",
      tags: ["Web Dev", "Vanilla JS", "CSS Grid", "Export Tool"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com",
      demo: "https://demo.com"
    }
  ],
  achievements: [
    {
      id: "ach-1",
      title: "1st Place - TreeHacks 2025",
      issuer: "Stanford TreeHacks Hackathon",
      date: "Feb 2025",
      description: "Led a team of 4 to design and build 'EcoTrace', an AI-powered supply-chain sustainability scoring tool, winning the grand prize among 1,500+ participants."
    },
    {
      id: "ach-2",
      title: "President's Undergraduate Research Award",
      issuer: "Office of the President, Stanford University",
      date: "May 2024",
      description: "Awarded a $5,000 research grant to explore convolutional neural architectures for computer-aided disease diagnostics."
    },
    {
      id: "ach-3",
      title: "Dean's Honor List",
      issuer: "School of Engineering, Stanford University",
      date: "2022 - Present",
      description: "Maintained a cumulative GPA of 3.91/4.00, placing in the top 5% of the engineering class in all active semesters."
    }
  ],
  certifications: [
    {
      id: "cert-1",
      name: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services (AWS)",
      date: "Oct 2024",
      credentialId: "AWS-DEV-98432",
      link: "https://aws.amazon.com"
    },
    {
      id: "cert-2",
      name: "Deep Learning Specialization",
      issuer: "DeepLearning.AI / Coursera",
      date: "Aug 2024",
      credentialId: "DL-SPECIAL-4829",
      link: "https://coursera.org"
    },
    {
      id: "cert-3",
      name: "Advanced Web Development Bootcamp",
      issuer: "Meta / Coursera",
      date: "Jun 2023",
      credentialId: "META-WEB-8823",
      link: "https://coursera.org"
    }
  ],
  resume: {
    experience: [
      {
        id: "exp-1",
        role: "Software Engineer Intern",
        company: "Google",
        duration: "Jun 2025 - Sep 2025",
        description: "Collaborated with the Chrome DevTools team to optimize rendering of layout timelines. Developed a profiling extension that reduced memory usage overhead by 14%."
      },
      {
        id: "exp-2",
        role: "Undergraduate Teaching Assistant",
        company: "Stanford Computer Science Dept",
        duration: "Jan 2024 - Present",
        description: "Held weekly office hours, led lab sections, and graded assignments for CS 106B (Programming Abstractions) and CS 107 (Computer Organization & Systems)."
      }
    ],
    activities: [
      {
        id: "act-1",
        role: "Technical Lead",
        organization: "Stanford Web Development Club",
        duration: "Sep 2023 - Present",
        description: "Organized weekly workshops teaching modern HTML/CSS/JS, frontend state management, and cloud deployment. Spearheaded development of local community partner websites."
      }
    ]
  },
  customization: {
    theme: "teal", // teal, purple, crimson, emerald, obsidian
    glassmorphism: 80, // blur intensity percentage (0 - 100)
    font: "outfit", // inter, outfit, roboto, jetbrains
    accentColor: "#06b6d4" // exact hex color
  }
};
