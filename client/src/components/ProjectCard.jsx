import React from 'react';
import { ExternalLink, Github, Sparkles, ArrowUpRight, Code, Tag } from 'lucide-react';

const ProjectCard = ({ project, onSelect, addToast }) => {
  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'AI':
        return '#ec4899';
      case 'Full Stack':
        return '#06b6d4';
      case 'Web':
        return '#3b82f6';
      case 'Mobile':
        return '#8b5cf6';
      default:
        return '#10b981';
    }
  };

  const accent = getCategoryColor(project.category);

  const handleGithubClick = (e) => {
    e.stopPropagation();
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

  const handleLiveDemoClick = (e) => {
    e.stopPropagation();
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
      className="glass-panel"
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.75) 0%, rgba(10, 16, 31, 0.9) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.borderColor = `${accent}60`;
        e.currentTarget.style.boxShadow = `0 20px 35px -10px rgba(0, 0, 0, 0.7), 0 0 25px ${accent}25`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
    >
      {/* Image Preview with Hover Zoom */}
      <div
        style={{
          position: 'relative',
          height: '210px',
          overflow: 'hidden',
          cursor: 'pointer',
        }}
        onClick={() => onSelect(project)}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onError={(e) => {
            e.currentTarget.src =
              'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80';
          }}
        />

        {/* Gradient Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(6, 9, 19, 0.2) 0%, rgba(6, 9, 19, 0.85) 100%)',
          }}
        />

        {/* Category Badge */}
        <div
          style={{
            position: 'absolute',
            top: '14px',
            left: '14px',
            padding: '4px 10px',
            borderRadius: '9999px',
            backgroundColor: 'rgba(6, 9, 19, 0.85)',
            backdropFilter: 'blur(8px)',
            fontSize: '0.72rem',
            fontWeight: 700,
            color: accent,
            border: `1px solid ${accent}40`,
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: accent }} />
          {project.category}
        </div>

        {/* Project Type Badge */}
        {project.projectType && (
          <div
            style={{
              position: 'absolute',
              top: '14px',
              right: '14px',
              padding: '4px 10px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(8px)',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: '#cbd5e1',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <Tag size={11} color="#38bdf8" />
            <span>{project.projectType}</span>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3
          style={{
            fontSize: '1.25rem',
            color: '#f8fafc',
            marginBottom: '0.35rem',
            cursor: 'pointer',
          }}
          onClick={() => onSelect(project)}
        >
          {project.title}
        </h3>

        {project.tagline && (
          <div
            style={{
              fontSize: '0.82rem',
              fontWeight: 600,
              color: '#38bdf8',
              marginBottom: '0.75rem',
            }}
          >
            {project.tagline}
          </div>
        )}

        <p
          style={{
            fontSize: '0.88rem',
            color: '#94a3b8',
            lineHeight: 1.55,
            marginBottom: '1.25rem',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            marginBottom: '1.5rem',
            marginTop: 'auto',
          }}
        >
          {project.techStack?.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.72rem',
                padding: '3px 8px',
                borderRadius: '6px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#cbd5e1',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              {tech}
            </span>
          ))}
          {project.techStack?.length > 4 && (
            <span
              style={{
                fontSize: '0.72rem',
                padding: '3px 8px',
                borderRadius: '6px',
                backgroundColor: 'rgba(6, 182, 212, 0.1)',
                color: '#38bdf8',
              }}
            >
              +{project.techStack.length - 4} more
            </span>
          )}
        </div>

        {/* Card Footer Links & Detail Button */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <button
            onClick={() => onSelect(project)}
            style={{
              background: 'none',
              border: 'none',
              color: '#38bdf8',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: 0,
            }}
          >
            <span>View Details</span>
            <ArrowUpRight size={15} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={handleGithubClick}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              title="GitHub Repository"
            >
              <Github size={15} />
            </button>

            {(project.liveDemoUrl || project.liveUrl) && (
              <button
                onClick={handleLiveDemoClick}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(6, 182, 212, 0.15)',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                  color: '#38bdf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                title="Live Demonstration"
              >
                <ExternalLink size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
