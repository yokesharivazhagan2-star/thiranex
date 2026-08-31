import React from 'react';
import { GraduationCap, Calendar, MapPin, BookOpen, Award } from 'lucide-react';

const Education = ({ profile }) => {
  const defaultEducation = [
    {
      institution: 'INSTITUTION_NAME_HERE',
      degree: 'DEGREE_PROGRAM_HERE',
      department: 'DEPARTMENT_HERE',
      year: 'YEAR_HERE',
      location: 'LOCATION_HERE',
      description:
        'Foundational computer science, algorithms, software engineering principles, and hands-on laboratory project development.',
    },
  ];

  const educationList =
    profile?.education && profile.education.length > 0
      ? profile.education
      : defaultEducation;

  return (
    <section
      id="education"
      style={{
        padding: '6rem 0',
        position: 'relative',
        zIndex: 1,
        backgroundColor: 'rgba(6, 9, 19, 0.4)',
      }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge section-tag">
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2>
            Education &{' '}
            <span className="gradient-text">Academic Background</span>
          </h2>
          <p>
            Academic grounding in computer science principles, software architecture, and continuous learning.
          </p>
        </div>

        {/* Education Timeline */}
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
            {educationList.map((edu, idx) => (
              <div
                key={idx}
                className="glass-panel"
                style={{
                  padding: '2.25rem',
                  borderRadius: '20px',
                  background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(10, 16, 31, 0.9) 100%)',
                  border: '1px solid rgba(6, 182, 212, 0.25)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {/* Accent glow corner */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-25px',
                    right: '-25px',
                    width: '90px',
                    height: '90px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(6, 182, 212, 0.15)',
                    filter: 'blur(25px)',
                  }}
                />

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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(6, 182, 212, 0.15)',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#06b6d4',
                      }}
                    >
                      <GraduationCap size={24} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.3rem', color: '#f8fafc', marginBottom: '2px' }}>
                        {edu.degree}
                      </h3>
                      <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#38bdf8' }}>
                        {edu.institution}
                      </div>
                    </div>
                  </div>

                  {/* Year Tag */}
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 12px',
                      borderRadius: '9999px',
                      backgroundColor: 'rgba(6, 182, 212, 0.12)',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      color: '#38bdf8',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 600,
                    }}
                  >
                    <Calendar size={13} />
                    <span>{edu.year}</span>
                  </div>
                </div>

                {/* Metadata Row: Department & Location */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '1.25rem',
                    marginBottom: '1.25rem',
                    fontSize: '0.84rem',
                    color: '#94a3b8',
                  }}
                >
                  {edu.department && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <BookOpen size={14} color="#8b5cf6" />
                      <span>{edu.department}</span>
                    </div>
                  )}
                  {edu.location && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} color="#10b981" />
                      <span>{edu.location}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                {edu.description && (
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: '#cbd5e1',
                      lineHeight: 1.65,
                      borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                      paddingTop: '1rem',
                    }}
                  >
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
