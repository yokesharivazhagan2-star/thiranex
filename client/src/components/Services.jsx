import React from 'react';
import {
  Globe,
  Layers,
  BrainCircuit,
  Palette,
  Zap,
  Cpu,
  ArrowRight,
  Check,
} from 'lucide-react';

const iconComponents = {
  Globe: Globe,
  Layers: Layers,
  BrainCircuit: BrainCircuit,
  Palette: Palette,
  Zap: Zap,
  Cpu: Cpu,
};

const Services = ({ profile }) => {
  const defaultServices = [
    {
      title: 'Full-Stack Web Development',
      tagline: 'Modern Frontend & Backend Architectures',
      description:
        'Engineering cohesive full-stack web applications with responsive React interfaces and scalable Node.js or Python backend APIs.',
      color: '#06b6d4',
      icon: 'Globe',
      features: [
        'Single-Page Applications with React & Next.js',
        'RESTful & GraphQL API Engineering',
        'MERN & FastAPI Stack Architectures',
        'Clean, modular, and maintainable codebases',
      ],
    },
    {
      title: 'Web Application Development',
      tagline: 'Scalable and Responsive Web Applications',
      description:
        'Building fast, responsive, and cross-browser compatible web applications tailored for intuitive and fluid user experiences.',
      color: '#8b5cf6',
      icon: 'Layers',
      features: [
        'Responsive UI across desktop, tablet, and mobile',
        'State management & efficient rendering',
        'Performance optimization & sub-second load times',
        'Accessible, semantic HTML5 structure',
      ],
    },
    {
      title: 'AI-Powered Solutions',
      tagline: 'Intelligent Workflows & Vision Integrations',
      description:
        'Integrating artificial intelligence APIs, vision recognition pipelines, and smart verification into web workflows.',
      color: '#ec4899',
      icon: 'BrainCircuit',
      features: [
        'Gemini Vision API Integration',
        'Automated AI Verification Pipelines',
        'Intelligent Data Extraction & Processing',
        'Smart Automation & Workflow Augmentation',
      ],
    },
    {
      title: 'UI/UX Implementation',
      tagline: 'Modern Interfaces & Interactive Experiences',
      description:
        'Translating design concepts into pixel-perfect, accessible, and interactive user interfaces with smooth micro-interactions.',
      color: '#f59e0b',
      icon: 'Palette',
      features: [
        'Cyber / Modern Tech Design Systems',
        'Interactive micro-interactions & feedback',
        'WCAG Accessibility (a11y) standards',
        'Design token & component modularization',
      ],
    },
    {
      title: 'Automation',
      tagline: 'Streamlining Repetitive Digital Tasks',
      description:
        'Building custom scripts, background workers, and automated triggers to eliminate manual processes and enhance productivity.',
      color: '#10b981',
      icon: 'Zap',
      features: [
        'Automated data ingestion & validation',
        'Webhook integration & event triggers',
        'Background job processing',
        'Workflow optimization scripts',
      ],
    },
    {
      title: 'Software Solutions',
      tagline: 'Custom Concepts & Working Prototypes',
      description:
        'Transforming novel ideas into testable, modular prototypes and software architectures ready for feedback and scaling.',
      color: '#3b82f6',
      icon: 'Cpu',
      features: [
        'Rapid proof-of-concept development',
        'Relational & document database modeling',
        'API schema design & documentation',
        'Architectural feasibility & validation',
      ],
    },
  ];

  const servicesList =
    profile?.services && profile.services.length > 0
      ? profile.services.map((s, idx) => ({
          ...s,
          color: defaultServices[idx]?.color || '#06b6d4',
          icon: s.icon || defaultServices[idx]?.icon || 'Globe',
        }))
      : defaultServices;

  return (
    <section
      id="services"
      style={{
        padding: '6rem 0',
        position: 'relative',
        zIndex: 1,
        backgroundColor: 'rgba(6, 9, 19, 0.45)',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge section-tag">
            <span>CORE SERVICES</span>
          </div>
          <h2>
            Technical Capabilities &{' '}
            <span className="gradient-text">Software Solutions</span>
          </h2>
          <p>
            End-to-end full-stack capabilities, intelligent AI implementations, and modern interface development under Thiranex Groups.
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
          }}
          className="services-grid"
        >
          {servicesList.map((srv, idx) => {
            const Icon = iconComponents[srv.icon] || Globe;
            const color = srv.color || '#06b6d4';
            return (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '2.25rem',
                  borderRadius: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.75) 0%, rgba(10, 16, 31, 0.85) 100%)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Accent glow corner */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-30px',
                    right: '-30px',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    backgroundColor: `${color}18`,
                    filter: 'blur(30px)',
                  }}
                />

                {/* Service Icon */}
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    backgroundColor: `${color}15`,
                    border: `1px solid ${color}35`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem',
                  }}
                >
                  <Icon size={26} color={color} />
                </div>

                {/* Title & Tagline */}
                <h3 style={{ fontSize: '1.3rem', color: '#f8fafc', marginBottom: '0.35rem' }}>
                  {srv.title}
                </h3>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: color, marginBottom: '1rem' }}>
                  {srv.tagline}
                </div>

                {/* Description */}
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  {srv.description}
                </p>

                {/* Feature Checklist */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                    marginTop: 'auto',
                    marginBottom: '1.5rem',
                  }}
                >
                  {srv.features?.map((feat, fIdx) => (
                    <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <div
                        style={{
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          backgroundColor: `${color}20`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px',
                        }}
                      >
                        <Check size={11} color={color} strokeWidth={3} />
                      </div>
                      <span style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Inquire CTA */}
                <a
                  href="#contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                    color: color,
                    marginTop: '0.25rem',
                    transition: 'gap 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.gap = '10px')}
                  onMouseLeave={(e) => (e.currentTarget.style.gap = '6px')}
                >
                  <span>Discuss Project</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 680px) {
          .services-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
