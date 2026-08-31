import React, { useEffect } from 'react';
import { X, ExternalLink, Github, Sparkles, Cpu, Check, Tag } from 'lucide-react';

const ProjectModal = ({ project, onClose, addToast }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const handleGithubClick = () => {
    if (!project.githubUrl || project.githubUrl.includes('YOUR_GITHUB')) {
      if (addToast) {
        addToast({
          type: 'info',
          title: 'GitHub Placeholder',
          message: 'Repository URL is configured as a placeholder. Add your verified repository link to view.',
        });
      }
    } else {
      window.open(project.githubUrl, '_blank', 'noreferrer');
    }
  };

  const handleLiveDemoClick = () => {
    const url = project.liveDemoUrl || project.liveUrl;
    if (!url || url.includes('YOUR_')) {
      if (addToast) {
        addToast({
          type: 'info',
          title: 'Live Demo',
          message: 'Live demo URL is not currently deployed for this prototype/project.',
        });
      }
    } else {
      window.open(url, '_blank', 'noreferrer');
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9990,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        backgroundColor: 'rgba(2, 6, 23, 0.88)',
        backdropFilter: 'blur(12px)',
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '820px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '24px',
          backgroundColor: '#0a101f',
          border: '1px solid rgba(6, 182, 212, 0.3)',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 40px rgba(6, 182, 212, 0.2)',
          position: 'relative',
          padding: 0,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            zIndex: 10,
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            backgroundColor: 'rgba(6, 9, 19, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={20} />
        </button>

        {/* Modal Banner Image */}
        <div style={{ position: 'relative', height: '260px', width: '100%', overflow: 'hidden' }}>
          <img
            src={project.image}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80';
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(6, 9, 19, 0.2) 0%, rgba(10, 16, 31, 0.95) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              left: '24px',
              right: '24px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(6, 182, 212, 0.2)',
                    color: '#38bdf8',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    border: '1px solid rgba(6, 182, 212, 0.4)',
                  }}
                >
                  {project.category}
                </div>
                {project.projectType && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      color: '#cbd5e1',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                    }}
                  >
                    <Tag size={11} color="#38bdf8" />
                    <span>{project.projectType}</span>
                  </div>
                )}
              </div>
              <h2 style={{ fontSize: '1.85rem', color: '#ffffff', lineHeight: 1.2 }}>
                {project.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '2rem 2rem 2.5rem 2rem' }}>
          {project.tagline && (
            <div style={{ fontSize: '1.05rem', fontWeight: 600, color: '#38bdf8', marginBottom: '1.25rem' }}>
              {project.tagline}
            </div>
          )}

          {/* Description Section */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h4
              style={{
                fontSize: '0.92rem',
                color: '#f8fafc',
                marginBottom: '0.6rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Project Overview
            </h4>
            <p style={{ color: '#cbd5e1', fontSize: '0.96rem', lineHeight: 1.7 }}>
              {project.description}
            </p>
          </div>

          {/* Key Highlights */}
          {project.keyHighlights && project.keyHighlights.length > 0 && (
            <div style={{ marginBottom: '1.75rem' }}>
              <h4
                style={{
                  fontSize: '0.92rem',
                  color: '#f8fafc',
                  marginBottom: '0.6rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Key Architecture & Capabilities
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {project.keyHighlights.map((hl, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <Check size={16} color="#06b6d4" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span style={{ fontSize: '0.9rem', color: '#94a3b8' }}>{hl}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Architecture Notes */}
          {project.architectureNotes && (
            <div
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.7)',
                padding: '1.25rem 1.5rem',
                borderRadius: '16px',
                border: '1px solid rgba(139, 92, 246, 0.25)',
                marginBottom: '2rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#c4b5fd',
                  marginBottom: '0.5rem',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                <Cpu size={18} />
                <span>Architecture & Engineering Notes</span>
              </div>
              <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {project.architectureNotes}
              </p>
            </div>
          )}

          {/* Complete Tech Stack Matrix */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h4
              style={{
                fontSize: '0.92rem',
                color: '#f8fafc',
                marginBottom: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Technology Stack
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.techStack?.map((tech, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(6, 182, 212, 0.1)',
                    border: '1px solid rgba(6, 182, 212, 0.25)',
                    color: '#e2e8f0',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                  }}
                >
                  <Check size={14} color="#06b6d4" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action CTAs in Modal */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button
                onClick={handleGithubClick}
                className="btn btn-secondary"
                style={{ padding: '0.75rem 1.4rem', fontSize: '0.9rem' }}
              >
                <Github size={16} />
                <span>Repository</span>
              </button>

              {(project.liveDemoUrl || project.liveUrl) && (
                <button
                  onClick={handleLiveDemoClick}
                  className="btn btn-primary"
                  style={{ padding: '0.75rem 1.4rem', fontSize: '0.9rem' }}
                >
                  <span>Live Demo</span>
                  <ExternalLink size={16} />
                </button>
              )}
            </div>

            <button
              onClick={onClose}
              style={{
                background: 'none',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#94a3b8',
                padding: '0.75rem 1.25rem',
                borderRadius: '10px',
                fontSize: '0.88rem',
                cursor: 'pointer',
              }}
            >
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
