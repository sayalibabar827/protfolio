/**
 * Centralized Portfolio Data
 * Update placeholder values in this file with your personal details, links,
 * project repositories, and certifications.
 */

export const navigationLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const personalInfo = {
  // Replace with your full name and initials
  name: 'Sayali Himmatrao Babar',
  brandMark: 'CSE.Dev',
  title: 'Computer Science & Engineering Student',
  subtitle: 'Aspiring Software Engineer & Full-Stack Web Developer',
  introduction:
    'Undergraduate Computer Science & Engineering student at Tatyasaheb Kore Institute of Engineering and Technology, Warananagar. Passionate about building reliable web applications, relational database systems, and mentoring peers in coding communities.',
  location: 'Warananagar, Maharashtra, India',
  availability: 'Open to Internships & Collaborations',
  // Replace with your actual headshot path (e.g. "/profile.jpg")
  profilePhoto: '/profile.jpeg',
  isPlaceholderPhoto: false,
  resumeFileName: 'CSE_Developer_Resume.pdf',
  social: {
    email: 'sayalibabar827@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sayali-babar-0606a62b',
    github: 'https://github.com/sayalibabar827',
  },
};

export const aboutData = {
  eyebrow: 'About Me',
  heading: 'Engineering Foundations & Curiosity',
  description:
    'Combining strong core Computer Science fundamentals with hands-on web application development.',
  paragraphs: [
    'I am currently pursuing a degree in Computer Science and Engineering at Tatyasaheb Kore Institute of Engineering and Technology, Warananagar. My coursework and self-driven projects focus on writing clean, maintainable code across object-oriented and web technologies.',
    'Beyond academic study, I actively contribute to student coding communities—serving as a Mentor at CodeByte Coding Club and a Member of LogiCode Coding Club—where I enjoy breaking down technical concepts and collaborating on practical problem-solving.',
    '[Career Goal Placeholder: Add your specific target engineering role, domain interest, or internship goal here.]',
  ],
  highlights: [
    {
      label: 'Academic Track',
      value: 'B.Tech CSE',
      detail: 'TKIET, Warananagar',
    },
    {
      label: 'Primary Focus',
      value: 'Full-Stack & Core CS',
      detail: 'React, Java, C++, MySQL',
    },
    {
      label: 'Community Roles',
      value: 'Mentor & Member',
      detail: 'CodeByte & LogiCode Clubs',
    },
  ],
};

export const skillsData = {
  eyebrow: 'Technical Skills',
  heading: 'Core Stack & Engineering Tools',
  description:
    'Technologies and tools I use to design, build, version, and persist software applications.',
  categories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      accent: 'from-purple-500/20 to-indigo-500/20',
      skills: [
        { name: 'Java', tag: 'OOP & Backend Logic' },
        { name: 'C', tag: 'Procedural & Systems' },
        { name: 'C++', tag: 'DSA & Problem Solving' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend & Web Development',
      accent: 'from-blue-500/20 to-cyan-500/20',
      skills: [
        { name: 'HTML', tag: 'Semantic Markup' },
        { name: 'CSS', tag: 'Responsive Layouts' },
        { name: 'JavaScript', tag: 'ES6+ & DOM' },
        { name: 'React', tag: 'Component UI' },
      ],
    },
    {
      id: 'database-tools',
      title: 'Database & Version Control',
      accent: 'from-cyan-500/20 to-teal-500/20',
      skills: [
        { name: 'MySQL', tag: 'Relational Schemas & Queries' },
        { name: 'Git', tag: 'Branching & History' },
        { name: 'GitHub', tag: 'Collaboration & Hosting' },
      ],
    },
  ],
};

export const projectsData = {
  eyebrow: 'Featured & Reusable Work',
  heading: 'Engineering Projects',
  description:
    'Highlighting full-stack architecture and modular project templates ready for live repository and demo links.',
  projects: [
    {
      id: 'job-platform',
      featured: true,
      isTemplate: false,
      category: 'Full-Stack Web Platform',
      title: 'Job Providers & Seekers Platform',
      summary:
        'A two-sided recruitment platform connecting job seekers and employers with structured role workflows, centralized administration, document handling, and relational data persistence.',
      techStack: ['React', 'JavaScript', 'HTML', 'CSS', 'MySQL'],
      features: [
        'Admin Panel for managing job listings, user roles, and platform moderation',
        'Resume Upload workflow enabling candidates to attach and submit profiles',
        'Real-time Notifications for application status updates and hiring activity',
        'MySQL integration for normalized storage of users, jobs, and applications',
      ],
      architectureNotes:
        'Built around separate workspaces for job seekers, job providers, and administrators, backed by relational MySQL tables for user accounts, job postings, uploaded resume metadata, and notification events.',
      // Add your real repository and deployment URLs when available
      githubUrl: '',
      demoUrl: '',
    },
   /* {
      id: 'project-placeholder-1',
      featured: false,
      isTemplate: true,
      category: 'Project Template Slot',
      title: '[Project Title Placeholder — Web App]',
      summary:
        'Placeholder card demonstrating the reusable ProjectCard layout. Replace this entry in src/data/portfolioData.js with your own web application project.',
      techStack: ['React', 'JavaScript', 'CSS', 'MySQL'],
      features: [
        '[Key Feature Placeholder 1: Core user workflow]',
        '[Key Feature Placeholder 2: Data persistence or API integration]',
        '[Key Feature Placeholder 3: Responsive UI & validation]',
      ],
      architectureNotes:
        'Update architectureNotes, techStack, githubUrl, and demoUrl inside src/data/portfolioData.js to populate this card with a completed project.',
      githubUrl: '',
      demoUrl: '',
    },
    {
      id: 'project-placeholder-2',
      featured: false,
      isTemplate: true,
      category: 'Project Template Slot',
      title: '[Project Title Placeholder — Core CS / CLI]',
      summary:
        'Placeholder card for a Java, C, or C++ software or academic project. Update src/data/portfolioData.js with your problem statement and implementation details.',
      techStack: ['Java', 'C++', 'Git', 'GitHub'],
      features: [
        '[Key Feature Placeholder 1: Algorithm or system design]',
        '[Key Feature Placeholder 2: Structured input/output handling]',
        '[Key Feature Placeholder 3: Modular source organization]',
      ],
      architectureNotes:
        'This slot uses the same reusable ProjectCard and ProjectModal components so adding new projects requires only editing data.',
      githubUrl: '',
      demoUrl: '',
    },*/
  ],
};

export const educationData = {
  eyebrow: 'Education',
  heading: 'Academic Background',
  description: 'Formal engineering education and foundational Computer Science coursework.',
  items: [
    {
      id: 'tkiet-cse',
      degree: 'Bachelor of Technology in Computer Science and Engineering',
      institution: 'Tatyasaheb Kore Institute of Engineering and Technology, Warananagar',
      shortName: 'TKIET, Warananagar',
      duration: '[Start Year – Expected Graduation Year]',
      grade: '[CGPA / Percentage Placeholder]',
      status: 'Pursuing',
      coursework: [
        'Data Structures & Algorithms',
        'Object-Oriented Programming',
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks',
        'Web Technologies',
      ],
    },
  ],
};

export const leadershipData = {
  eyebrow: 'Leadership & Activities',
  heading: 'Coding Clubs & Community',
  description:
    'Peer mentorship, collaborative learning, and active participation in campus technical clubs.',
  activities: [
    {
      id: 'codebyte',
      role: 'Mentor',
      organization: 'CodeByte Coding Club',
      period: '[Tenure / Year Placeholder]',
      badge: 'Mentorship',
      description:
        'Guiding fellow students in programming fundamentals, problem-solving approaches, and collaborative coding practices through club sessions.',
      highlights: [
        'Peer mentorship in programming logic and debugging',
        'Supporting club workshops and beginner coding tracks',
      ],
    },
    {
      id: 'logicode',
      role: 'Member',
      organization: 'LogiCode Coding Club',
      period: '[Tenure / Year Placeholder]',
      badge: 'Active Member',
      description:
        'Participating in logic-building exercises, algorithmic discussions, and peer coding activities to sharpen analytical thinking.',
      highlights: [
        'Collaborative problem-solving and logical reasoning sessions',
        'Engaging in peer code reviews and technical discussions',
      ],
    },
  ],
};

export const certificationsData = {
  eyebrow: 'Achievements & Certifications',
  heading: 'Credentials & Milestones',
  description:
    'Reusable credential cards ready to showcase verified certificates, competition placements, and technical milestones.',
  items: [
    /*{
      id: 'cert-placeholder-1',
      isPlaceholder: true,
      title: '[Certification Title Placeholder]',
      issuer: '[Issuing Organization Placeholder]',
      date: '[Month Year]',
      category: 'Technical Certification',
      summary:
        'Replace this placeholder in src/data/portfolioData.js with a verified course or technical certification you have completed.',
      credentialUrl: '',
    },*/
    {
      id: 'cert-placeholder-2',
      isPlaceholder: true,
      title: 'Warana Project Based Learning(PBL) Award 2025',
      issuer: 'Tatyasaheb Kore Institute of Engineering and Technology, Warananagar',
      date: 'Noveber 2025',
      category: 'Competition / Award',
      /*summary:
        'Use this reusable card to highlight coding contest ranks, hackathon participation, or academic recognition.',*/
      credentialUrl: '',
    },
    {
      id: 'cert-placeholder-3',
      isPlaceholder: true,
      title: 'AI NextGen 2026',
      issuer: 'LogiCode Coding Club(TKIET Warananagr)',
      date: '10 October 2026',
      category: 'Workshop',
      /*summary:
        'Add a credentialUrl in portfolioData.js to automatically display a live "Verify Credential" link on this card.',*/
      credentialUrl: '',
    },
  ],
};

export const contactData = {
  eyebrow: 'Contact',
  heading: "Let's Connect",
  description:
    'Reach out via email, LinkedIn, or GitHub, or compose a message below to open directly in your mail client.',
};
