import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      default: 'Yokesh A',
    },
    title: {
      type: String,
      required: true,
      default: 'Full Stack Developer',
    },
    brand: {
      type: String,
      required: true,
      default: 'Thiranex Groups',
    },
    tagline: {
      type: String,
      default: 'Building intelligent digital experiences from idea to production.',
    },
    bio: {
      type: String,
      default:
        'Passionate Full Stack Developer creating intelligent, scalable, and meaningful digital experiences under Thiranex Groups. Focused on modern web ecosystems, AI integration, and robust software architecture.',
    },
    mission: {
      type: String,
      default:
        'Continuously learning, building, solving real-world problems, and engineering useful technology that makes a positive impact.',
    },
    brandDescription: {
      type: String,
      default:
        'Thiranex Groups represents Yokesh A’s professional technology identity and the collection of digital products, experiments, and software solutions he builds.',
    },
    interests: {
      type: [String],
      default: [
        'Full-Stack Web Development',
        'Modern Web Applications',
        'AI-Powered Solutions',
        'Software Engineering',
        'Building Useful Digital Products',
        'Learning New Technologies',
      ],
    },
    email: {
      type: String,
      default: 'YOUR_EMAIL_HERE',
    },
    phone: {
      type: String,
      default: 'YOUR_PHONE_HERE',
    },
    location: {
      type: String,
      default: 'YOUR_LOCATION_HERE',
    },
    github: {
      type: String,
      default: 'YOUR_GITHUB_HERE',
    },
    linkedin: {
      type: String,
      default: 'YOUR_LINKEDIN_HERE',
    },
    resume: {
      type: String,
      default: '#',
    },
    profileImage: {
      type: String,
      default: '',
    },
    education: [
      {
        institution: { type: String, required: true },
        degree: { type: String, required: true },
        department: { type: String, default: '' },
        year: { type: String, required: true },
        location: { type: String, default: '' },
        description: { type: String, default: '' },
      },
    ],
    experience: [
      {
        role: { type: String, required: true },
        organization: { type: String, default: '' },
        type: {
          type: String,
          enum: ['Project', 'Internship', 'Work Experience', 'Freelance', 'Training', 'Hackathon Experience', 'Open Source'],
          default: 'Project',
        },
        period: { type: String, default: '' },
        location: { type: String, default: '' },
        description: { type: String, default: '' },
        highlights: { type: [String], default: [] },
      },
    ],
    skills: {
      frontend: [{ name: String, proficiency: String, icon: String }],
      backend: [{ name: String, proficiency: String, icon: String }],
      programming: [{ name: String, proficiency: String, icon: String }],
      database: [{ name: String, proficiency: String, icon: String }],
      aiMl: [{ name: String, proficiency: String, icon: String }],
      tools: [{ name: String, proficiency: String, icon: String }],
    },
    services: [
      {
        title: String,
        tagline: String,
        description: String,
        features: [String],
        icon: String,
      },
    ],
    socialLinks: {
      github: { type: String, default: 'YOUR_GITHUB_HERE' },
      linkedin: { type: String, default: 'YOUR_LINKEDIN_HERE' },
      email: { type: String, default: 'YOUR_EMAIL_HERE' },
    },
  },
  {
    timestamps: true,
  }
);

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
