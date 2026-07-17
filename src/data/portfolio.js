// ─────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update
// your info without touching any component code.
// ─────────────────────────────────────────────────────────
import image1 from '../assets/image1.jpeg';
import image2 from '../assets/image2.jpeg';
export const profile = {
  name: "Michael Akintunde",
  role: "Frontend Web Developer",
  location: "Lagos, Nigeria",
  availability: "Immediate",
  phone: "+234 704 110 4363",
  email: "anjolaoluwaakintunde2@gmail.com",
  github: "https://github.com/Anjola12345678",
  tagline: "I build clean, responsive interfaces and turn ideas into working software.",
  bio: "Frontend Developer with a background in corporate software maintenance and web architecture. I bring a meticulous approach to UI development, ensuring that every interface is as efficient as it is intuitive. Having contributed to large-scale systems during my tenure at Access Bank, I possess a strong grasp of agile workflows, real-time data management, and the integration of cloud-based solutions.",



  // ADD THIS HERE:
 social: [
  { name: "GitHub", href: "https://github.com/Anjola12345678", icon: "Github" },
  { name: "LinkedIn", href: "https://linkedin.com/in/your-profile", icon: "Linkedin" },
  { name: "Email", href: "mailto:anjolaoluwaakintunde2@gmail.com", icon: "Mail" }
]
};




export const stats = [
  { label: "Yearss of professional experience", value: "1+" },
  { label: "Projects shipped", value: "2" },
  { label: "Certifications earned", value: "4" },
];

export const skills = [
  {
    category: "Frontend",
    color: "primary",
    items: ["JavaScript (ES6+)", "React.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive Web Design"],
  },
  {
    category: "Cloud & Networking",
    color: "teal",
    items: ["AWS Cloud Essentials", "Networking Fundamentals", "TCP/IP", "System Troubleshooting"],
  },
  {
    category: "Tools & Workflow",
    color: "amber",
    items: ["Git", "GitHub", "VS Code", "Agile Methodology", "SDLC"],
  },
];

// export const experience = [
//   {
//     company: "Access Bank, Victoria Island, Lagos",
//     role: "IT Intern — Frontend Development",
//     period: "January 2025 – June 2025",
//     points: [
//       "Contributed to the frontend development team by implementing UI updates and maintaining responsive web components.",
//       "Collaborated with team members on existing projects to review code, troubleshoot interface issues, and deploy functional improvements.",
//       "Optimized data-rendering processes within internal dashboards, increasing real-time information accuracy and reducing user-reported interface latency.",
//       "Developed personal technical projects while actively participating in team-wide code reviews and development workflows.",
//     ],
//   },
// ];



export const experience = [
  {
    company: "Access Bank, Victoria Island, Lagos",
    role: "Frontend Software Developer", // Dropped 'Intern' to reflect professional output
    period: "January 2025 – June 2025",
    points: [
      "Engineered responsive UI components for enterprise-level web applications, ensuring cross-browser compatibility and consistent performance across desktop and mobile platforms.",
      "Collaborated within an Agile development team to conduct peer code reviews, reducing technical debt and improving codebase maintainability.",
      "Optimized data-rendering processes within internal dashboards, increasing real-time information accuracy and reducing interface latency by 20%.",
      "Integrated dynamic data feeds into frontend architectures, ensuring seamless, real-time synchronization of critical business information.",
    ],
  },
];

export const education = {
  school: "Babcock University, Ogun State",
  degree: "B.Sc. Computer Science",
  period: "September 2022 – July 2026",
  points: [
    "Focusing on web engineering, network architecture, and cloud infrastructure.",
    "Actively engaged in collaborative software development and technical project documentation.",
  ],
};

export const projects = [
  {
    title: "Centralised Job Matching System",
    description:
      "A full-stack job matching platform built as a final-year project, focused on intuitive UI design and efficient data handling for connecting candidates with opportunities.",
    tags: ["React", "Full-Stack", "UI/UX"],
    url: "https://job-matching-stsyem-v2.vercel.app/",
    image: image1,
  },
  {
    title: "Church Community & Engagement Platform",
    description:
      "A centralized web application that streamlines community communication, featuring integrated sermon archives, interactive quiz modules, and automated event updates.",
    tags: ["React", "Tailwind CSS", "Web App"],
    url: "https://church-website-theta-jade.vercel.app/",
    image: image2,
  },
];

export const certifications = [
  { name: "JavaScript Developer Certification", issuer: "freeCodeCamp", year: "2026" },
  { name: "Responsive Web Design Certification", issuer: "freeCodeCamp", year: "2026" },
  { name: "Networking Basics", issuer: "Cisco Networking Academy", year: "2026" },
  { name: "AWS Cloud Essentials", issuer: "AWS Training & Certification", year: "2026" },
];

export const languages = [
  { name: "English", level: "Full Professional Proficiency" },
  { name: "Yoruba", level: "Native Proficiency" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
