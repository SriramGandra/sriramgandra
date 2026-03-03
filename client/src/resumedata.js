export const resumeFlow = {
  name: "SRIRAM GANDRA",
  title: "B.Tech CSE Student | Web Developer",
  summary:
    "Motivated 2nd year B.Tech Computer Science student with a strong foundation in web development and programming. Seeking internship opportunities to gain hands-on industry experience and contribute to real-world software projects.",
  steps: [
    {
      id: "education",
      label: "Education",
      description:
        "Bachelor of Technology (B.Tech) in Computer Science and Engineering at Anurag University, 2nd year undergraduate student with CGPA 8.7.",
      next: ["skills"]
    },
    {
      id: "skills",
      label: "Skills",
      description:
        "Programming: JavaScript, Python, Java, C. Web: HTML, CSS. Frameworks: React.js, Next.js. Backend & Databases: Node.js, MongoDB.",
      next: ["experience"]
    },
    {
      id: "experience",
      label: "Experience & Responsibilities",
      description:
        "PR Team Member – Web Development Club & IEEE Student Chapter. Class Representative – Computer Science and Engineering. Active Member – Computer Society of India (CSI).",
      next: ["projects"]
    },
    {
      id: "projects",
      label: "Projects",
      description:
        "Event Management Application, Campus to Corporate Application, Soil Fertility Device Software.",
      details: [
        "Event Management Application – Web-based platform for event creation and management with responsive UI and smooth navigation.",
        "Campus to Corporate Application – Application with machine learning for career guidance and structured learning paths.",
        "Soil Fertility Device Software – Software to analyze soil parameters and recommend fertilizers based on sensor data."
      ],
      next: ["achievements"]
    },
    {
      id: "achievements",
      label: "Achievements",
      description:
        "Hackathon winner. Selected in internal hackathon for Smart India Hackathon 2025 (SIH).",
      next: ["certifications"]
    },
    {
      id: "certifications",
      label: "Certifications",
      description:
        "AWS Solutions Architecture Job Simulation – Forage. Explore Generative AI – Microsoft Learn. Programming in Java (Elite-Silver, 86%) – NPTEL.",
      next: ["softSkills"]
    },
    {
      id: "softSkills",
      label: "Soft Skills",
      description:
        "Time management, public speaking, team player, fast learner.",
      next: ["contact"]
    },
    {
      id: "contact",
      label: "Next Step",
      description:
        "Open to internships and project collaboration opportunities in web development and software engineering."
    }
  ]
};

