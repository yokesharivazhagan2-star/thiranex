import mongoose from 'mongoose';
import Project from '../models/Project.js';
import { memoryStore, getDbStatus } from '../config/db.js';
import { sampleProjects } from '../data/seedData.js';

// @desc    Get all projects (with search and category filter)
// @route   GET /api/projects
// @access  Public
export const getProjects = async (req, res) => {
  try {
    const { category, search, featured } = req.query;
    const dbStatus = getDbStatus();

    if (dbStatus.isMongoConnected) {
      let query = {};
      if (category && category !== 'All') {
        query.category = category;
      }
      if (featured === 'true') {
        query.featured = true;
      }
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { tagline: { $regex: search, $options: 'i' } },
          { techStack: { $in: [new RegExp(search, 'i')] } },
        ];
      }

      const projects = await Project.find(query).sort({ featured: -1, createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: projects.length,
        data: projects,
        dataSource: 'MongoDB',
      });
    }

    // In-memory fallback
    let filtered = [...memoryStore.projects];
    if (category && category !== 'All') {
      filtered = filtered.filter((p) => p.category?.toLowerCase() === category.toLowerCase());
    }
    if (featured === 'true') {
      filtered = filtered.filter((p) => p.featured === true);
    }
    if (search) {
      const term = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title?.toLowerCase().includes(term) ||
          p.description?.toLowerCase().includes(term) ||
          p.tagline?.toLowerCase().includes(term) ||
          p.techStack?.some((tech) => tech.toLowerCase().includes(term))
      );
    }

    return res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered,
      dataSource: 'In-Memory Store (Dev Mode)',
    });
  } catch (error) {
    console.error('Error in getProjects:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve projects',
      error: error.message,
    });
  }
};

// @desc    Get single project by ID
// @route   GET /api/projects/:id
// @access  Public
export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const dbStatus = getDbStatus();

    if (dbStatus.isMongoConnected) {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ success: false, message: 'Invalid project ID format' });
      }
      const project = await Project.findById(id);
      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found' });
      }
      return res.status(200).json({ success: true, data: project });
    }

    const project = memoryStore.projects.find((p) => p._id === id || p.title.toLowerCase().replace(/\s+/g, '-') === id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found in store' });
    }
    return res.status(200).json({ success: true, data: project });
  } catch (error) {
    console.error('Error in getProjectById:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve project',
      error: error.message,
    });
  }
};

// @desc    Create a new project
// @route   POST /api/projects
// @access  Public (Configurable / Admin)
export const createProject = async (req, res) => {
  try {
    const {
      title,
      tagline,
      description,
      category,
      projectType,
      techStack,
      image,
      githubUrl,
      liveDemoUrl,
      liveUrl,
      featured,
      keyHighlights,
      architectureNotes,
    } = req.body;

    if (!title || !description || !category || !techStack) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, description, category, and techStack.',
      });
    }

    const parsedTechStack = Array.isArray(techStack)
      ? techStack
      : typeof techStack === 'string'
      ? techStack.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    if (parsedTechStack.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one tech stack item is required',
      });
    }

    const projectPayload = {
      title: title.trim(),
      tagline: tagline ? tagline.trim() : '',
      description: description.trim(),
      category: ['Web', 'AI', 'Full Stack', 'Mobile', 'Other'].includes(category) ? category : 'Full Stack',
      projectType: projectType || 'Project',
      techStack: parsedTechStack,
      image: image || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      githubUrl: githubUrl || 'YOUR_GITHUB_HERE',
      liveDemoUrl: liveDemoUrl || liveUrl || '',
      liveUrl: liveDemoUrl || liveUrl || '',
      featured: Boolean(featured),
      keyHighlights: Array.isArray(keyHighlights) ? keyHighlights : [],
      architectureNotes: architectureNotes || '',
    };

    const dbStatus = getDbStatus();

    if (dbStatus.isMongoConnected) {
      const newProject = await Project.create(projectPayload);
      return res.status(201).json({
        success: true,
        message: 'Project created successfully in MongoDB',
        data: newProject,
      });
    }

    // In-memory create
    const memProject = {
      ...projectPayload,
      _id: `mem_proj_${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    memoryStore.projects.unshift(memProject);

    return res.status(201).json({
      success: true,
      message: 'Project added to In-Memory store (Dev Mode)',
      data: memProject,
    });
  } catch (error) {
    console.error('Error in createProject:', error);
    return res.status(400).json({
      success: false,
      message: 'Failed to create project',
      error: error.message,
    });
  }
};

// @desc    Re-seed initial projects (Dev Utility)
// @route   POST /api/projects/seed
// @access  Public
export const resetSeedProjects = async (req, res) => {
  try {
    const dbStatus = getDbStatus();
    if (dbStatus.isMongoConnected) {
      await Project.deleteMany({});
      const created = await Project.insertMany(sampleProjects);
      return res.status(200).json({
        success: true,
        message: `Successfully re-seeded ${created.length} projects in MongoDB.`,
        data: created,
      });
    }

    memoryStore.projects = sampleProjects.map((p, idx) => ({
      ...p,
      _id: `mem_proj_${idx + 1}`,
      createdAt: new Date().toISOString(),
    }));

    return res.status(200).json({
      success: true,
      message: `Reset in-memory projects store to default ${memoryStore.projects.length} sample items.`,
      data: memoryStore.projects,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
