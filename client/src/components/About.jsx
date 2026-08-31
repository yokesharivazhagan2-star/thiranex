import React from 'react';
import {
  Target,
  Sparkles,
  Code2,
  Cpu,
  Layers,
  Compass,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Zap,
} from 'lucide-react';

const About = ({ profile }) => {
  const missionText =
    profile?.mission ||
    'Continuously learning, building, solving real-world problems, and engineering useful technology that makes a positive impact.';

  const brandExplanation =
    profile?.brandDescription ||
    'Thiranex Groups represents Yokesh A’s professional technology identity and the collection of digital products, experiments, and software solutions he builds.';

  const interestList = profile?.interests || [
    'Full-Stack Web Development',
    'Modern Web Applications',
    'AI-Powered Solutions',
    'Software Engineering',
    'Building Useful Digital Products',
    'Learning New Technologies',
  ];

  const pillars = [
    {
      title: 'Personal Mission',
      description: missionText,
      icon: Target,
      accent: '#06b6d4',
      tag: 'MISSION',
    },
    {
      title: 'Professional Brand',
      description: brandExplanation,
      icon: Boxes,
      accent: '#8b5cf6',
      tag: 'THIRANEX GROUPS',
    },
    {
      title: 'Engineering Philosophy',
      description:
        'Focusing on clean modular code, responsive interfaces, secure APIs, and integrating modern AI capabilities to solve meaningful challenges.',
      icon: Code2,
      accent: '#10b981',
      tag: 'PRINCIPLES',
    },
  ];

  return (
    <section
      id="about"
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
            <span>ABOUT ME & BRAND</span>
          </div>
          <h2>
            Building With Purpose &{' '}
            <span className="gradient-text">Continuous Exploration</span>
          </h2>
          <p>
            Yokesh A &bull; Full Stack Developer &bull; Creator of Thiranex Groups
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.75rem',
            marginBottom: '3.5rem',
          }}
          className="about-pillars-grid"
        >
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '20px',
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.75) 0%, rgba(10, 16, 31, 0.85) 100%)',
                }}
              >
                {/* Ambient blur */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-30px',
                    right: '-30px',
                    width: '100px',
                    height: '100px',
                    borderRadius: '50%',
                    backgroundColor: `${pillar.accent}20`,
                    filter: 'blur(30px)',
                  }}
                />

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.25rem',
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      backgroundColor: `${pillar.accent}15`,
                      border: `1px solid ${pillar.accent}35`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={24} color={pillar.accent} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: pillar.accent,
                      letterSpacing: '0.08em',
                      backgroundColor: `${pillar.accent}10`,
                      padding: '3px 8px',
                      borderRadius: '9999px',
                      border: `1px solid ${pillar.accent}25`,
                    }}
                  >
                    {pillar.tag}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: '1.25rem',
                    marginBottom: '0.75rem',
                    color: '#f8fafc',
                  }}
                >
                  {pillar.title}
                </h3>

                <p
                  style={{
                    color: '#94a3b8',
                    fontSize: '0.94rem',
                    lineHeight: 1.65,
                    flex: 1,
                  }}
                >
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Detailed Split Section: Core Focus & Interest Areas */}
        <div
          className="glass-panel"
          style={{
            padding: '2.75rem',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(20, 29, 51, 0.65) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              alignItems: 'center',
            }}
            className="about-split-grid"
          >
            <div>
              <div className="badge badge-violet" style={{ marginBottom: '1rem' }}>
                <span>AREAS OF PASSION</span>
              </div>
              <h3
                style={{
                  fontSize: '1.85rem',
                  lineHeight: 1.25,
                  marginBottom: '1.2rem',
                  color: '#ffffff',
                }}
              >
                Intelligent Architectures & Digital Problem Solving
              </h3>
              <p
                style={{
                  color: '#94a3b8',
                  fontSize: '0.96rem',
                  lineHeight: 1.7,
                  marginBottom: '1.5rem',
                }}
              >
                Under the brand <strong>Thiranex Groups</strong>, I focus on turning complex challenges into clean, accessible web applications and prototypes. Whether building inclusion systems for farmers with FarmTrace AI, gamified sustainability platforms like EcoQuest, or intuitive management tools like Dayflow, the priority is always real-world utility and software craftsmanship.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a
                  href="#contact"
                  className="btn btn-primary"
                  style={{ padding: '0.75rem 1.4rem', fontSize: '0.88rem' }}
                >
                  <span>Connect With Me</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Interest Chips Grid */}
            <div>
              <h4
                style={{
                  fontSize: '1rem',
                  color: '#e2e8f0',
                  marginBottom: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                Key Focus Disciplines
              </h4>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '1rem',
                }}
                className="about-interest-grid"
              >
                {interestList.map((interest, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: 'rgba(6, 9, 19, 0.65)',
                      padding: '1rem 1.15rem',
                      borderRadius: '14px',
                      border: '1px solid rgba(255, 255, 255, 0.07)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: idx % 2 === 0 ? '#06b6d4' : '#8b5cf6',
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#f1f5f9' }}>
                      {interest}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .about-pillars-grid {
            grid-template-columns: 1fr !important;
          }
          .about-split-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 640px) {
          .about-interest-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
