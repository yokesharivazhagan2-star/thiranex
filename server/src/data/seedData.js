import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from '../models/Project.js';
import Profile from '../models/Profile.js';
import ContactMessage from '../models/ContactMessage.js';

dotenv.config();

export const sampleProfile = {
  name: 'Yokesh A',
  title: 'Full Stack Developer',
  brand: 'Thiranex Groups',
  tagline: 'Building intelligent digital experiences from idea to production.',
  bio: 'Full Stack Developer creating intelligent, scalable, and meaningful digital experiences under Thiranex Groups. Focused on modern web ecosystems, AI integration, and robust software architecture.',
  mission: 'Learning, building, solving real-world problems, and engineering useful technology that makes a positive impact.',
  brandDescription: 'Thiranex Groups represents Yokesh A’s professional technology identity and the collection of digital products, experiments, and software solutions he builds.',
  interests: [
    'Full-Stack Web Development',
    'Modern Web Applications',
    'AI-Powered Solutions',
    'Software Engineering',
    'Building Useful Digital Products',
    'Learning New Technologies',
  ],
  email: 'YOUR_EMAIL_HERE',
  phone: 'YOUR_PHONE_HERE',
  location: 'YOUR_LOCATION_HERE',
  github: 'YOUR_GITHUB_HERE',
  linkedin: 'YOUR_LINKEDIN_HERE',
  resume: '#',
  profileImage: '',
  education: [
    {
      institution: 'INSTITUTION_NAME_HERE',
      degree: 'DEGREE_PROGRAM_HERE',
      department: 'DEPARTMENT_HERE',
      year: 'YEAR_HERE',
      location: 'LOCATION_HERE',
      description: 'Foundational computer science and software engineering coursework, problem solving, and hands-on system building.',
    },
  ],
  experience: [
    {
      role: 'Full Stack & AI Development',
      organization: 'Thiranex Groups (Personal Brand & Projects)',
      type: 'Project',
      period: 'Active',
      location: 'Self-Directed',
      description: 'Architecting and developing intelligent web applications, AI integrations, and prototype solutions focused on solving real-world challenges.',
      highlights: [
        'Designed FarmTrace AI prototype for invisible farmer identification & inclusion',
        'Built EcoQuest gamified environmental action platform with AI verification',
        'Engineered Dayflow modern HR and workplace management interface concept',
      ],
    },
    {
      role: 'Software Development & Exploration',
      organization: 'Continuous Learning & Open Source',
      type: 'Training',
      period: 'Ongoing',
      location: 'Remote',
      description: 'Actively mastering new technologies across frontend frameworks, backend microservices, database optimizations, and AI models.',
      highlights: [
        'Developing full-stack prototypes using React, Node.js, Express, and MongoDB',
        'Integrating AI APIs including Gemini Vision and intelligent verification pipelines',
        'Building responsive, accessible, and high-performance user interfaces',
      ],
    },
  ],
  skills: {
    frontend: [
      { name: 'HTML5', proficiency: 'Core', icon: 'Code' },
      { name: 'CSS3 / Vanilla CSS', proficiency: 'Core', icon: 'Palette' },
      { name: 'JavaScript (ES6+)', proficiency: 'Advanced', icon: 'FileCode' },
      { name: 'React.js', proficiency: 'Advanced', icon: 'Layers' },
      { name: 'Next.js', proficiency: 'Working Knowledge', icon: 'Globe' },
      { name: 'Tailwind CSS', proficiency: 'Proficient', icon: 'Layout' },
    ],
    backend: [
      { name: 'Node.js', proficiency: 'Advanced', icon: 'Server' },
      { name: 'Express.js', proficiency: 'Advanced', icon: 'Cpu' },
      { name: 'FastAPI', proficiency: 'Proficient', icon: 'Zap' },
    ],
    programming: [
      { name: 'Java', proficiency: 'Proficient', icon: 'Terminal' },
      { name: 'C', proficiency: 'Foundational', icon: 'Code2' },
      { name: 'C++', proficiency: 'Foundational', icon: 'Binary' },
      { name: 'Python', proficiency: 'Proficient', icon: 'FileCode2' },
      { name: 'JavaScript', proficiency: 'Advanced', icon: 'Braces' },
    ],
    database: [
      { name: 'MongoDB', proficiency: 'Advanced', icon: 'Database' },
      { name: 'PostgreSQL', proficiency: 'Proficient', icon: 'HardDrive' },
      { name: 'SQL', proficiency: 'Proficient', icon: 'Table' },
    ],
    aiMl: [
      { name: 'Gemini Vision', proficiency: 'Applied', icon: 'Eye' },
      { name: 'AI Pipelines', proficiency: 'Applied', icon: 'Workflow' },
      { name: 'Machine Learning Concepts', proficiency: 'Exploratory', icon: 'BrainCircuit' },
    ],
    tools: [
      { name: 'Git', proficiency: 'Proficient', icon: 'GitBranch' },
      { name: 'GitHub', proficiency: 'Proficient', icon: 'Github' },
      { name: 'VS Code', proficiency: 'Primary IDE', icon: 'Laptop' },
      { name: 'Docker', proficiency: 'Working Knowledge', icon: 'Box' },
    ],
  },
  services: [
    {
      title: 'Full-Stack Web Development',
      tagline: 'Modern Frontend & Backend Architectures',
      description: 'Engineering cohesive full-stack applications with robust React interfaces and scalable Node.js or Python backend APIs.',
      features: ['Single-Page Applications', 'RESTful API Engineering', 'MERN Stack Architecture', 'Clean Code Practices'],
      icon: 'Globe',
    },
    {
      title: 'Web Application Development',
      tagline: 'Scalable and Responsive Web Applications',
      description: 'Building fast, responsive, and cross-browser compatible web applications tailored for intuitive user experiences.',
      features: ['Responsive UI Systems', 'Component Modularization', 'Performance Optimization', 'Cross-Device Fluidity'],
      icon: 'Layers',
    },
    {
      title: 'AI-Powered Solutions',
      tagline: 'Intelligent Workflows & Vision Integrations',
      description: 'Integrating artificial intelligence APIs, vision recognition pipelines, and smart verification into web workflows.',
      features: ['Gemini Vision API Integration', 'Verification Pipelines', 'Intelligent Data Extraction', 'Smart Automation Workflows'],
      icon: 'BrainCircuit',
    },
    {
      title: 'UI/UX Implementation',
      tagline: 'Modern Interfaces & Interactive Experiences',
      description: 'Translating design concepts into pixel-perfect, accessible, and interactive user interfaces with smooth micro-interactions.',
      features: ['Design Token Architecture', 'Cyber / Tech Aesthetics', 'WCAG Accessibility Standards', 'Micro-Interactions'],
      icon: 'Palette',
    },
    {
      title: 'Automation',
      tagline: 'Streamlining Repetitive Digital Tasks',
      description: 'Building custom scripts, background workers, and automated triggers to eliminate manual processes and enhance productivity.',
      features: ['Automated Data Processing', 'Webhook Ingestion', 'Background Job Queues', 'Process Optimization'],
      icon: 'Zap',
    },
    {
      title: 'Software Solutions',
      tagline: 'Custom Concepts & Working Prototypes',
      description: 'Transforming novel ideas into testable, modular prototypes and software architectures ready for feedback and scaling.',
      features: ['Rapid Prototyping', 'Database Modeling', 'API Documentation', 'Proof-of-Concept Development'],
      icon: 'Cpu',
    },
  ],
  socialLinks: {
    github: 'YOUR_GITHUB_HERE',
    linkedin: 'YOUR_LINKEDIN_HERE',
    email: 'YOUR_EMAIL_HERE',
  },
};

export const sampleProjects = [
  {
    title: 'FarmTrace AI',
    tagline: 'Invisible Farmer Identification & Inclusion System',
    description: 'A prototype system engineered to help identify and support farmers who may not have traditional land ownership records, facilitating seamless access to relevant schemes, services, and community benefits.',
    category: 'AI',
    projectType: 'Prototype / Hackathon Project',
    techStack: ['FastAPI', 'Python', 'PostgreSQL', 'React', 'AI Verification Pipeline', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'YOUR_GITHUB_HERE',
    liveDemoUrl: '',
    liveUrl: '',
    featured: true,
    keyHighlights: [
      'Identity & land inclusion verification pipeline',
      'FastAPI asynchronous backend with PostgreSQL',
      'Empowering unrecorded agricultural contributors',
    ],
    architectureNotes: 'Engineered with a verification pipeline connecting mobile/web interfaces with asynchronous Python microservices and geospatial data models.',
  },
  {
    title: 'EcoQuest',
    tagline: 'Gamified Environmental Action & AI Verification',
    description: 'An interactive sustainability and environmental gamification application that verifies eco-friendly activities through AI image recognition, rewards community engagement, and visualizes impact on maps.',
    category: 'Full Stack',
    projectType: 'Project / Prototype',
    techStack: ['React', 'FastAPI', 'PostgreSQL', 'Gemini Vision AI', 'Leaflet Maps', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'YOUR_GITHUB_HERE',
    liveDemoUrl: '',
    liveUrl: '',
    featured: true,
    keyHighlights: [
      'AI-powered environmental action verification',
      'Interactive geo-mapping of sustainability tasks',
      'Gamification mechanics with badges and leaderboards',
    ],
    architectureNotes: 'Combines React frontend with FastAPI REST services, AI image verification for completed tasks, and relational persistence in PostgreSQL.',
  },
  {
    title: 'Dayflow',
    tagline: 'Intelligent HR & Workplace Management System',
    description: 'A modern, unified HR and workforce management prototype featuring intuitive employee records, attendance intelligence, leave workflows, automated payroll structure calculation, and an interactive admin dashboard.',
    category: 'Web',
    projectType: 'Project / Prototype',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Chart.js', 'CSS Modules'],
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
    githubUrl: 'YOUR_GITHUB_HERE',
    liveDemoUrl: '',
    liveUrl: '',
    featured: true,
    keyHighlights: [
      'Centralized employee directory & profile administration',
      'Automated attendance tracking and leave management',
      'Insightful metrics visualizer for administrative overview',
    ],
    architectureNotes: 'Built on the MERN stack with RESTful APIs, role-based workflows, and modular UI components for administrative efficiency.',
  },
];

export const sampleContactMessages = [
  {
    name: 'Sample Inquirer',
    email: 'inquiry.sample@example.com',
    subject: 'Full Stack Project Collaboration',
    message: 'Hello Yokesh, I came across Thiranex Groups and your work on FarmTrace AI and Dayflow. I would like to discuss a collaborative project.',
  },
];

export const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/thiranex_db';
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB.');

    // Seed Profile
    await Profile.deleteMany({});
    const createdProfile = await Profile.create(sampleProfile);
    console.log(`Successfully seeded Profile for ${createdProfile.name} (${createdProfile.brand}).`);

    // Seed Projects
    await Project.deleteMany({});
    const createdProjects = await Project.insertMany(sampleProjects);
    console.log(`Successfully seeded ${createdProjects.length} Thiranex Groups projects.`);

    // Seed Contact Messages
    await ContactMessage.deleteMany({});
    const createdMessages = await ContactMessage.insertMany(sampleContactMessages);
    console.log(`Successfully seeded ${createdMessages.length} sample contact messages.`);

    console.log('Database seeding completed successfully!');
    if (process.argv[1] && (process.argv[1].endsWith('seedData.js') || process.argv[1].endsWith('seed.js'))) {
      process.exit(0);
    }
    return { profile: createdProfile, projects: createdProjects, messages: createdMessages };
  } catch (error) {
    console.error('Error seeding database:', error.message);
    if (process.argv[1] && (process.argv[1].endsWith('seedData.js') || process.argv[1].endsWith('seed.js'))) {
      process.exit(1);
    }
    throw error;
  }
};

if (process.argv[1] && (process.argv[1].endsWith('seedData.js') || process.argv[1].endsWith('seed.js'))) {
  seedDatabase();
}
