import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  RefreshCw,
  AlertCircle,
  Layers,
  Sparkles,
  Database,
} from 'lucide-react';
import ProjectCard from './ProjectCard.jsx';
import ProjectModal from './ProjectModal.jsx';
import { getProjects, seedDatabase } from '../services/api.js';

const Projects = ({ onOpenAddModal, addToast, externalSelectedCategory }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(externalSelectedCategory || 'All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [dataSource, setDataSource] = useState('');

  const categories = ['All', 'Web', 'AI', 'Full Stack', 'Mobile', 'Other'];

  const fetchProjectData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getProjects();
      if (res.success && Array.isArray(res.data)) {
        setProjects(res.data);
        if (res.dataSource) setDataSource(res.dataSource);
      } else {
        setProjects([]);
      }
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Could not connect to backend REST API. Please verify the Express server is running on port 5001.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
  }, []);

  const handleResetSeed = async () => {
    try {
      setLoading(true);
      const res = await seedDatabase();
      if (res.success) {
        setProjects(res.data);
        addToast({
          type: 'success',
          title: 'Database Synchronized',
          message: 'Projects restored to verified Thiranex Groups sample showcase.',
        });
      }
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Reset Failed',
        message: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter & Search Logic
  const filteredProjects = projects.filter((proj) => {
    const matchesCategory =
      activeCategory === 'All' ||
      (proj.category && proj.category.toLowerCase() === activeCategory.toLowerCase());

    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      proj.title?.toLowerCase().includes(term) ||
      proj.description?.toLowerCase().includes(term) ||
      proj.tagline?.toLowerCase().includes(term) ||
      proj.techStack?.some((t) => t.toLowerCase().includes(term));

    return matchesCategory && matchesSearch;
  });

  return (
    <section
      id="projects"
      style={{
        padding: '6rem 0',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge section-tag">
            <span>PROJECTS & PROTOTYPES</span>
          </div>
          <h2>
            Featured Work &{' '}
            <span className="gradient-text">Software Prototypes</span>
          </h2>
          <p>
            Dynamically loaded from the MongoDB backend database. Explore full-stack applications, AI integrations, and innovative system prototypes.
          </p>
        </div>

        {/* Action Bar: Category Filters, Search, and Add Project */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
            marginBottom: '2.5rem',
            padding: '1.25rem',
            borderRadius: '18px',
            backgroundColor: 'rgba(15, 23, 42, 0.65)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              alignItems: 'center',
            }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    backgroundColor: isActive ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                    color: isActive ? '#38bdf8' : '#94a3b8',
                    border: `1px solid ${isActive ? 'rgba(6, 182, 212, 0.5)' : 'rgba(255, 255, 255, 0.08)'}`,
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box & Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                minWidth: '220px',
              }}
            >
              <Search
                size={16}
                color="#64748b"
                style={{ position: 'absolute', left: '12px', pointerEvents: 'none' }}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search stack, title..."
                style={{
                  width: '100%',
                  padding: '0.5rem 1rem 0.5rem 2.25rem',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(6, 9, 19, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  fontSize: '0.85rem',
                }}
              />
            </div>

            {/* Refresh Button */}
            <button
              onClick={fetchProjectData}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#94a3b8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
              title="Refresh project list from API"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>

            {/* Add Project Button */}
            <button
              onClick={onOpenAddModal}
              className="btn btn-primary"
              style={{ padding: '0.5rem 1.1rem', fontSize: '0.85rem' }}
            >
              <Plus size={16} />
              <span>Add Project</span>
            </button>
          </div>
        </div>

        {/* Database Status Indicator Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.78rem',
            color: '#64748b',
            marginBottom: '2rem',
            padding: '0 0.5rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            <span>
              Connected Source: <strong style={{ color: '#cbd5e1' }}>{dataSource || 'REST API / MongoDB'}</strong>
            </span>
          </div>
          <div>
            Showing <strong style={{ color: '#38bdf8' }}>{filteredProjects.length}</strong> of{' '}
            {projects.length} projects
          </div>
        </div>

        {/* Loading Skeleton UI */}
        {loading && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem',
            }}
            className="projects-grid"
          >
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="glass-panel"
                style={{
                  height: '420px',
                  borderRadius: '20px',
                  backgroundColor: 'rgba(15, 23, 42, 0.4)',
                  animation: 'pulseGlow 2s infinite',
                }}
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div
            className="glass-panel"
            style={{
              padding: '3rem',
              textAlign: 'center',
              borderRadius: '20px',
              border: '1px solid rgba(239, 68, 68, 0.3)',
            }}
          >
            <AlertCircle size={44} color="#ef4444" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.4rem', color: '#f8fafc', marginBottom: '0.5rem' }}>
              Failed to Load Projects
            </h3>
            <p style={{ color: '#94a3b8', maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
              {error}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button onClick={fetchProjectData} className="btn btn-primary">
                Try Reconnecting
              </button>
              <button onClick={handleResetSeed} className="btn btn-secondary">
                Reset Sample Data
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredProjects.length === 0 && (
          <div
            className="glass-panel"
            style={{
              padding: '4rem 2rem',
              textAlign: 'center',
              borderRadius: '20px',
            }}
          >
            <Layers size={48} color="#64748b" style={{ margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.35rem', color: '#f8fafc', marginBottom: '0.5rem' }}>
              No Projects Found
            </h3>
            <p style={{ color: '#94a3b8', maxWidth: '450px', margin: '0 auto 1.5rem auto' }}>
              No projects match the selected category &ldquo;{activeCategory}&rdquo; and search query &ldquo;{searchTerm}&rdquo;.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchTerm('');
                }}
                className="btn btn-secondary"
              >
                Clear Filters
              </button>
              <button onClick={onOpenAddModal} className="btn btn-primary">
                Create New Project
              </button>
            </div>
          </div>
        )}

        {/* Project Cards Grid */}
        {!loading && !error && filteredProjects.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '2rem',
            }}
            className="projects-grid"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project._id || project.id || project.title}
                project={project}
                onSelect={(p) => setSelectedProject(p)}
                addToast={addToast}
              />
            ))}
          </div>
        )}

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            addToast={addToast}
          />
        )}
      </div>

      <style>{`
        @media (max-width: 1080px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 680px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
