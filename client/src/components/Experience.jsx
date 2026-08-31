import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles, Layers, Code } from 'lucide-react';

const Experience = ({ profile }) => {
  const defaultExperience = [
    {
      role: 'Full Stack & AI Development',
      organization: 'Thiranex Groups (Personal Brand & Projects)',
      type: 'Project',
      period: 'Active',
      location: 'Self-Directed',
      description:
        'Architecting and developing intelligent web applications, AI integrations, and prototype solutions focused on solving real-world challenges.',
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
      description:
        'Actively mastering new technologies across frontend frameworks, backend microservices, database optimizations, and AI models.',
      highlights: [
        'Developing full-stack prototypes using React, Node.js, Express, and MongoDB',
        'Integrating AI APIs including Gemini Vision and intelligent verification pipelines',
        'Building responsive, accessible, and high-performance user interfaces',
      ],
    },
  ];

  const experienceList =
    profile?.experience && profile.experience.length > 0
      ? profile.experience
      : defaultExperience;

  const getTypeColor = (type) => {
    switch (type) {
      case 'Project':
        return '#06b6d4';
      case 'Internship':
        return '#10b981';
      case 'Work Experience':
        return '#3b82f6';
      case 'Hackathon Experience':
        return '#ec4899';
      case 'Freelance':
        return '#f59e0b';
      default:
        return '#8b5cf6';
    }
  };

  return (
    <section
      id="experience"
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
            <span>JOURNEY & MILESTONES</span>
          </div>
          <h2>
            Building &bull; Learning &bull;{' '}
            <span className="gradient-text">Experimenting &bull; Creating</span>
          </h2>
          <p>
            An authentic track record of hands-on project development, hackathon concepts, technical exploration, and software engineering.
          </p>
        </div>

        {/* Experience Timeline */}
        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {experienceList.map((item, idx) => {
              const accent = getTypeColor(item.type);
              return (
                <div
                  key={idx}
                  className="glass-panel"
                  style={{
                    padding: '2.25rem',
                    borderRadius: '20px',
                    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(10, 16, 31, 0.9) 100%)',
                    border: `1px solid ${accent}30`,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Subtle top glow */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '-30px',
                      left: '20%',
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      backgroundColor: `${accent}15`,
                      filter: 'blur(35px)',
                    }}
                  />

                  {/* Header Row */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <h3 style={{ fontSize: '1.35rem', color: '#f8fafc' }}>
                          {item.role}
                        </h3>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: '9999px',
                            backgroundColor: `${accent}15`,
                            color: accent,
                            border: `1px solid ${accent}35`,
                          }}
                        >
                          {item.type}
                        </span>
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 600, color: '#38bdf8' }}>
                        {item.organization}
                      </div>
                    </div>

                    {/* Period Badge */}
                    {item.period && (
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '4px 12px',
                          borderRadius: '9999px',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: '#cbd5e1',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        <Calendar size={13} color="#06b6d4" />
                        <span>{item.period}</span>
                      </div>
                    )}
                  </div>

                  {/* Location if provided */}
                  {item.location && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.84rem',
                        color: '#94a3b8',
                        marginBottom: '1rem',
                      }}
                    >
                      <MapPin size={14} color="#8b5cf6" />
                      <span>{item.location}</span>
                    </div>
                  )}

                  {/* Description */}
                  {item.description && (
                    <p style={{ fontSize: '0.94rem', color: '#cbd5e1', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                      {item.description}
                    </p>
                  )}

                  {/* Highlights Bullet List */}
                  {item.highlights && item.highlights.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                      }}
                    >
                      {item.highlights.map((h, hIdx) => (
                        <div key={hIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                          <CheckCircle2
                            size={16}
                            color={accent}
                            style={{ flexShrink: 0, marginTop: '3px' }}
                          />
                          <span style={{ fontSize: '0.88rem', color: '#94a3b8' }}>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
