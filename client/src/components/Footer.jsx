import React from 'react';
import { Terminal, Github, Linkedin, ArrowUp, Mail, Code } from 'lucide-react';

const Footer = ({ profile }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = ['Home', 'About', 'Skills', 'Education', 'Experience', 'Projects', 'Services', 'Contact'];

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        backgroundColor: '#04060d',
        padding: '4.5rem 0 2.5rem 0',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div className="container">
        {/* Main Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.4fr 1fr 1fr',
            gap: '3rem',
            marginBottom: '3.5rem',
          }}
          className="footer-grid"
        >
          {/* Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 50%, #8b5cf6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Terminal size={20} color="#ffffff" strokeWidth={2.5} />
              </div>
              <div>
                <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>THIRANEX</span>
                <span style={{ fontSize: '0.72rem', marginLeft: '6px', color: '#38bdf8', fontWeight: 700 }}>
                  GROUPS
                </span>
              </div>
            </div>

            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#e2e8f0', marginBottom: '0.4rem' }}>
              Yokesh A &bull; Full Stack Developer
            </div>

            <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1.5rem', maxWidth: '340px' }}>
              Building intelligent, scalable and meaningful digital experiences under Thiranex Groups.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a
                href={profile?.github?.includes('YOUR_') ? '#contact' : profile?.github || '#contact'}
                target={profile?.github?.includes('YOUR_') ? '_self' : '_blank'}
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}
                title="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href={profile?.linkedin?.includes('YOUR_') ? '#contact' : profile?.linkedin || '#contact'}
                target={profile?.linkedin?.includes('YOUR_') ? '_self' : '_blank'}
                rel="noreferrer"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="#contact"
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#cbd5e1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                }}
                title="Direct Contact"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.25rem' }}>
              Navigation
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {navLinks.map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    style={{ fontSize: '0.86rem', color: '#94a3b8', transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => (e.target.style.color = '#38bdf8')}
                    onMouseLeave={(e) => (e.target.style.color = '#94a3b8')}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology & Stack */}
          <div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.25rem' }}>
              Technology Stack
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {['React.js & Next.js', 'Node.js & Express.js', 'FastAPI & Python', 'MongoDB & PostgreSQL', 'Gemini Vision & AI'].map(
                (item) => (
                  <li key={item}>
                    <span style={{ fontSize: '0.86rem', color: '#94a3b8' }}>
                      {item}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.82rem',
            color: '#64748b',
          }}
        >
          <div>
            &copy; 2026 Thiranex Groups. Built by Yokesh A.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span>Full Stack Developer</span>
            <span>Production Ready</span>

            <button
              onClick={scrollToTop}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                fontSize: '0.78rem',
                cursor: 'pointer',
              }}
            >
              <span>Back to top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
