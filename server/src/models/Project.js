import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [140, 'Title cannot exceed 140 characters'],
    },
    tagline: {
      type: String,
      trim: true,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Web', 'AI', 'Full Stack', 'Mobile', 'Other'],
      default: 'Full Stack',
    },
    projectType: {
      type: String,
      enum: ['Project', 'Prototype', 'Hackathon Project', 'Open Source', 'Case Study'],
      default: 'Project',
    },
    techStack: {
      type: [String],
      required: [true, 'At least one technology is required in techStack'],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: 'Project must include at least one tech stack item',
      },
    },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: 'YOUR_GITHUB_HERE',
    },
    liveDemoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    keyHighlights: {
      type: [String],
      default: [],
    },
    architectureNotes: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Middleware to sync liveUrl and liveDemoUrl
projectSchema.pre('save', function (next) {
  if (this.liveDemoUrl && !this.liveUrl) {
    this.liveUrl = this.liveDemoUrl;
  } else if (this.liveUrl && !this.liveDemoUrl) {
    this.liveDemoUrl = this.liveUrl;
  }
  next();
});

projectSchema.index({ category: 1, featured: -1, createdAt: -1 });

const Project = mongoose.model('Project', projectSchema);
export default Project;
