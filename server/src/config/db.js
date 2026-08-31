import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Profile from '../models/Profile.js';
import { sampleProjects, sampleProfile } from '../data/seedData.js';

let isMongoConnected = false;

// In-memory store fallback if MongoDB is not running locally
export const memoryStore = {
  profile: { ...sampleProfile, _id: 'mem_profile_default', createdAt: new Date().toISOString() },
  projects: [...sampleProjects.map((p, idx) => ({ ...p, _id: `mem_proj_${idx + 1}`, createdAt: new Date().toISOString() }))],
  messages: [],
};

export const getDbStatus = () => ({
  isMongoConnected,
  provider: isMongoConnected ? 'MongoDB' : 'In-Memory Fallback (Dev / Preview Mode)',
  projectCount: isMongoConnected ? null : memoryStore.projects.length,
});

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/thiranex_db';
  try {
    mongoose.set('strictQuery', false);
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500, // Quick timeout for seamless dev fallback
    });

    isMongoConnected = true;
    console.log(`[Thiranex Server] MongoDB Connected: ${conn.connection.host}`);

    // Auto-seed profile if collection is empty
    const profileCount = await Profile.countDocuments();
    if (profileCount === 0) {
      console.log('[Thiranex Server] Profile collection empty. Auto-seeding initial profile...');
      await Profile.create(sampleProfile);
      console.log('[Thiranex Server] Auto-seeded profile successfully.');
    }

    // Auto-seed initial projects if collection is empty
    const count = await Project.countDocuments();
    if (count === 0) {
      console.log('[Thiranex Server] Projects collection empty. Auto-seeding initial projects...');
      await Project.insertMany(sampleProjects);
      console.log('[Thiranex Server] Auto-seeded projects successfully.');
    }
  } catch (error) {
    isMongoConnected = false;
    console.warn(`[Thiranex Server] MongoDB not connected (${error.message}).`);
    console.log('[Thiranex Server] Seamlessly utilizing In-Memory storage fallback for local development & preview.');
  }
};

export default connectDB;
