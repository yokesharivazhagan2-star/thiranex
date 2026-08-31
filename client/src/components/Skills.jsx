import React, { useState } from 'react';
import {
  Code,
  Server,
  Terminal,
  Database,
  Eye,
  Wrench,
  Layers,
  FileCode,
  Palette,
  Layout,
  Globe,
  Zap,
  Cpu,
  Binary,
  Code2,
  HardDrive,
  Table,
  Workflow,
  BrainCircuit,
  GitBranch,
  Github,
  Laptop,
  Box,
} from 'lucide-react';

const iconMap = {
  Code: Code,
  Palette: Palette,
  FileCode: FileCode,
  Layers: Layers,
  Globe: Globe,
  Layout: Layout,
  Server: Server,
  Cpu: Cpu,
  Zap: Zap,
  Terminal: Terminal,
  Code2: Code2,
  Binary: Binary,
  FileCode2: FileCode,
  Braces: Code,
  Database: Database,
  HardDrive: HardDrive,
  Table: Table,
  Eye: Eye,
  Workflow: Workflow,
  BrainCircuit: BrainCircuit,
  GitBranch: GitBranch,
  Github: Github,
  Laptop: Laptop,
  Box: Box,
};

const Skills = ({ profile }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    { id: 'All', label: 'All Disciplines' },
    { id: 'Frontend', label: 'Frontend' },
    { id: 'Backend', label: 'Backend' },
    { id: 'Programming', label: 'Programming' },
    { id: 'Database', label: 'Database' },
    { id: 'AI / ML', label: 'AI / ML' },
    { id: 'Tools', label: 'Tools' },
  ];

  const defaultSkills = {
    frontend: [
      { name: 'HTML5', proficiency: 'Core', icon: 'Code' },
      { name: 'CSS3 / Vanilla CSS', proficiency: 'Core', icon: 'Palette' },
      { name: 'JavaScript (ES6+)', proficiency: 'Advanced', icon: 'FileCode' },
      { name: 'React.js', proficiency: 'Advanced', icon: 'Layers' },
      { name: 'Next.js', proficiency: 'Working Knowledge', icon: 'Globe' },
      { name: 'Tailwind CSS', proficiency: 'Proficient', icon: 'Layout' },
    ],
    backend: [
      { name: 'Node.js', proficiency: 'Advanced', icon: 'Server' },
      { name: 'Express.js', proficiency: 'Advanced', icon: 'Cpu' },
      { name: 'FastAPI', proficiency: 'Proficient', icon: 'Zap' },
    ],
    programming: [
      { name: 'Java', proficiency: 'Proficient', icon: 'Terminal' },
      { name: 'C', proficiency: 'Foundational', icon: 'Code2' },
      { name: 'C++', proficiency: 'Foundational', icon: 'Binary' },
      { name: 'Python', proficiency: 'Proficient', icon: 'FileCode' },
      { name: 'JavaScript', proficiency: 'Advanced', icon: 'Code' },
    ],
    database: [
      { name: 'MongoDB', proficiency: 'Advanced', icon: 'Database' },
      { name: 'PostgreSQL', proficiency: 'Proficient', icon: 'HardDrive' },
      { name: 'SQL', proficiency: 'Proficient', icon: 'Table' },
    ],
    aiMl: [
      { name: 'Gemini Vision', proficiency: 'Applied', icon: 'Eye' },
      { name: 'AI Pipelines', proficiency: 'Applied', icon: 'Workflow' },
      { name: 'Machine Learning Concepts', proficiency: 'Exploratory', icon: 'BrainCircuit' },
    ],
    tools: [
      { name: 'Git', proficiency: 'Proficient', icon: 'GitBranch' },
      { name: 'GitHub', proficiency: 'Proficient', icon: 'Github' },
      { name: 'VS Code', proficiency: 'Primary IDE', icon: 'Laptop' },
      { name: 'Docker', proficiency: 'Working Knowledge', icon: 'Box' },
    ],
  };

  const skillsData = profile?.skills || defaultSkills;

  const skillGroups = [
    {
      category: 'Frontend',
      title: 'Frontend Development',
      icon: Code,
      accent: '#06b6d4',
      description: 'Modern component-driven web interfaces, responsive layouts, and state management.',
      skills: skillsData.frontend || defaultSkills.frontend,
    },
    {
      category: 'Backend',
      title: 'Backend Engineering',
      icon: Server,
      accent: '#8b5cf6',
      description: 'RESTful API design, microservices, asynchronous execution, and server logic.',
      skills: skillsData.backend || defaultSkills.backend,
    },
    {
      category: 'Programming',
      title: 'Programming Languages',
      icon: Terminal,
      accent: '#3b82f6',
      description: 'Core object-oriented, functional, and scripting paradigms for problem solving.',
      skills: skillsData.programming || defaultSkills.programming,
    },
    {
      category: 'Database',
      title: 'Databases & Storage',
      icon: Database,
      accent: '#10b981',
      description: 'Document and relational data modeling, query optimization, and schema design.',
      skills: skillsData.database || defaultSkills.database,
    },
    {
      category: 'AI / ML',
      title: 'AI & Machine Learning',
      icon: BrainCircuit,
      accent: '#ec4899',
      description: 'Multimodal AI integration, vision pipelines, and intelligent verification logic.',
      skills: skillsData.aiMl || defaultSkills.aiMl,
    },
    {
      category: 'Tools',
      title: 'Tools & DevOps',
      icon: Wrench,
      accent: '#f59e0b',
      description: 'Version control, development environments, containerization, and workflows.',
      skills: skillsData.tools || defaultSkills.tools,
    },
  ];

  const filteredGroups =
    activeCategory === 'All'
      ? skillGroups
      : skillGroups.filter((g) => g.category === activeCategory);

  return (
    <section
      id="skills"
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
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2>
            Skills &{' '}
            <span className="gradient-text">Technology Stack</span>
          </h2>
          <p>
            Grouped technical capabilities across full-stack development, programming languages, databases, and AI systems.
          </p>
        </div>

        {/* Category Filters */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '3.5rem',
          }}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  padding: '0.5rem 1.15rem',
                  borderRadius: '9999px',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  backgroundColor: isActive ? 'rgba(6, 182, 212, 0.18)' : 'rgba(15, 23, 42, 0.6)',
                  color: isActive ? '#38bdf8' : '#94a3b8',
                  border: `1px solid ${isActive ? 'rgba(6, 182, 212, 0.5)' : 'rgba(255, 255, 255, 0.08)'}`,
                  boxShadow: isActive ? '0 0 15px rgba(6, 182, 212, 0.25)' : 'none',
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skill Groups Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.75rem',
          }}
          className="skills-grid"
        >
          {filteredGroups.map((group, idx) => {
            const Icon = group.icon;
            return (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '2rem',
                  borderRadius: '20px',
                  background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(10, 16, 31, 0.9) 100%)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '1rem' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: `${group.accent}15`,
                      border: `1px solid ${group.accent}30`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={22} color={group.accent} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', color: '#f8fafc' }}>{group.title}</h3>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        color: group.accent,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      {group.category}
                    </span>
                  </div>
                </div>

                <p style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                  {group.description}
                </p>

                {/* Skill Badges Matrix */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: 'auto' }}>
                  {group.skills?.map((skill, sIdx) => {
                    const SkillIcon = iconMap[skill.icon] || Code;
                    return (
                      <div
                        key={sIdx}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid rgba(255, 255, 255, 0.08)',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = `${group.accent}60`;
                          e.currentTarget.style.backgroundColor = `${group.accent}10`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                          e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                        }}
                      >
                        <SkillIcon size={14} color={group.accent} />
                        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f1f5f9' }}>
                          {skill.name}
                        </span>
                        {skill.proficiency && (
                          <span
                            style={{
                              fontSize: '0.65rem',
                              padding: '1px 6px',
                              borderRadius: '4px',
                              backgroundColor: 'rgba(255, 255, 255, 0.06)',
                              color: '#94a3b8',
                              marginLeft: '2px',
                            }}
                          >
                            {skill.proficiency}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .skills-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 680px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
