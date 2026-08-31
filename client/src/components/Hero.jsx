import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Sparkles,
  FileText,
  Terminal as TerminalIcon,
  Cpu,
  Layers,
  CheckCircle2,
  Code2,
  Send,
  Zap,
  Globe,
  Database,
} from 'lucide-react';

const Hero = ({ profile, onExploreProjectsClick, addToast }) => {
  const [activeTab, setActiveTab] = useState('terminal');
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState([
    { type: 'system', text: 'Initializing Thiranex Command Shell v2.4...' },
    { type: 'system', text: 'Identity verified: Yokesh A (Full Stack Developer)' },
    { type: 'info', text: 'Type "help", "skills", "projects", "brand", or "contact" for interactive exploration.' },
  ]);

  const words = [
    'Intelligent Web Applications',
    'AI-Powered Solutions',
    'Scalable Full-Stack Systems',
    'Meaningful Digital Experiences',
  ];
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [fadeState, setFadeState] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState(false);
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setFadeState(true);
      }, 350);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.trim().toLowerCase();
    if (!cleanCmd) return;

    const newLogs = [...terminalLogs, { type: 'user', text: `$ ${cmd}` }];

    if (cleanCmd === 'clear') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    }

    if (cleanCmd === 'help') {
      newLogs.push({
        type: 'output',
        text: 'Available Commands: \n  • skills    - List technical stack\n  • projects  - Explore key prototypes\n  • brand     - Understand Thiranex Groups\n  • contact   - Jump to contact section\n  • clear     - Clear terminal window',
      });
    } else if (cleanCmd === 'skills') {
      newLogs.push({
        type: 'output',
        text: 'Frontend: React, Next.js, Tailwind, HTML5, CSS3\nBackend: Node.js, Express.js, FastAPI\nLanguages: Java, Python, JavaScript, C, C++\nDatabases: MongoDB, PostgreSQL, SQL\nAI / ML: Gemini Vision, AI Pipelines',
      });
    } else if (cleanCmd === 'projects') {
      newLogs.push({
        type: 'output',
        text: 'Featured Prototypes:\n  1. FarmTrace AI (Invisible Farmer Inclusion)\n  2. EcoQuest (Gamified Environmental Verification)\n  3. Dayflow (Workplace & HR System)',
      });
    } else if (cleanCmd === 'brand') {
      newLogs.push({
        type: 'output',
        text: 'Thiranex Groups represents the professional technology brand and creative identity behind Yokesh A’s work.',
      });
    } else if (cleanCmd === 'contact') {
      newLogs.push({ type: 'output', text: 'Routing to contact section...' });
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      newLogs.push({
        type: 'error',
        text: `Command not recognized: "${cmd}". Type "help" for a list of commands.`,
      });
    }

    setTerminalLogs(newLogs);
    setTerminalInput('');
  };

  const handleResumeDownload = (e) => {
    e.preventDefault();
    if (!profile?.resume || profile?.resume === '#' || profile?.resume.includes('YOUR_')) {
      if (addToast) {
        addToast({
          type: 'info',
          title: 'Resume Link Placeholder',
          message: 'Resume download URL is configured as a placeholder. Add your verified resume file in profile settings or database.',
        });
      }
    } else {
      window.open(profile.resume, '_blank');
    }
  };

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '7.5rem',
        paddingBottom: '4.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Ambient Lighting Orbs */}
      <div className="glow-orb glow-orb-cyan" style={{ top: '8%', left: '5%', opacity: 0.25 }} />
      <div className="glow-orb glow-orb-violet" style={{ bottom: '10%', right: '5%', opacity: 0.3 }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '3.5rem',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left Column: Brand, Name, Tagline, CTAs */}
          <div>
            {/* Brand Header Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                backdropFilter: 'blur(10px)',
                marginBottom: '1.25rem',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  boxShadow: '0 0 10px #10b981',
                  animation: 'pulseGlow 2s infinite',
                }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#38bdf8', letterSpacing: '0.05em' }}>
                THIRANEX GROUPS &bull; PERSONAL BRAND
              </span>
            </div>

            {/* Developer Name */}
            <h1
              style={{
                fontSize: 'clamp(2.75rem, 5.2vw, 4.5rem)',
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: '-0.03em',
                marginBottom: '0.75rem',
              }}
            >
              <span style={{ color: '#ffffff' }}>Yokesh</span>{' '}
              <span className="gradient-text">A</span>
            </h1>

            {/* Professional Title & Subtitle */}
            <div
              style={{
                fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)',
                fontWeight: 700,
                color: '#38bdf8',
                marginBottom: '1rem',
                letterSpacing: '-0.01em',
              }}
            >
              Full Stack Developer
            </div>

            {/* Animated Dynamic Specialty */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '1.5rem',
                fontSize: '1.02rem',
                color: '#94a3b8',
                minHeight: '28px',
              }}
            >
              <span>Building</span>
              <span
                style={{
                  fontWeight: 700,
                  color: '#c084fc',
                  transition: 'opacity 0.35s ease, transform 0.35s ease',
                  opacity: fadeState ? 1 : 0,
                  transform: fadeState ? 'translateY(0)' : 'translateY(6px)',
                  display: 'inline-block',
                }}
              >
                {words[currentWordIndex]}
              </span>
            </div>

            {/* Core Authentic Statement */}
            <p
              style={{
                fontSize: '1.05rem',
                lineHeight: 1.7,
                color: '#94a3b8',
                maxWidth: '560px',
                marginBottom: '2.25rem',
              }}
            >
              {profile?.bio ||
                'Passionate Full Stack Developer creating intelligent, scalable, and meaningful digital experiences under Thiranex Groups. Focused on modern web ecosystems, AI integration, and robust software architecture.'}
            </p>

            {/* Hero CTA Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                alignItems: 'center',
              }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                  if (onExploreProjectsClick) onExploreProjectsClick();
                }}
                className="btn btn-primary btn-glow"
                style={{ padding: '0.85rem 1.6rem', fontSize: '0.94rem' }}
              >
                <span>View Projects</span>
                <ArrowRight size={17} />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-secondary"
                style={{ padding: '0.85rem 1.6rem', fontSize: '0.94rem' }}
              >
                <span>Contact Me</span>
                <Sparkles size={16} color="#38bdf8" />
              </a>

              <a
                href="#resume"
                onClick={handleResumeDownload}
                className="btn btn-secondary"
                style={{
                  padding: '0.85rem 1.4rem',
                  fontSize: '0.94rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                }}
                title="Download Resume"
              >
                <FileText size={16} color="#c084fc" />
                <span>Resume</span>
              </a>
            </div>

            {/* Value Highlights */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1.25rem',
                marginTop: '2.5rem',
                paddingTop: '1.75rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={17} color="#06b6d4" />
                <span style={{ fontSize: '0.84rem', color: '#cbd5e1', fontWeight: 500 }}>
                  Full-Stack Architecture
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={17} color="#10b981" />
                <span style={{ fontSize: '0.84rem', color: '#cbd5e1', fontWeight: 500 }}>
                  AI Pipelines & Vision
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={17} color="#8b5cf6" />
                <span style={{ fontSize: '0.84rem', color: '#cbd5e1', fontWeight: 500 }}>
                  Clean & Modular Code
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Tech Interactive Command Center */}
          <div style={{ position: 'relative' }} className="hero-visual-col">
            <div
              className="glass-panel"
              style={{
                borderRadius: '24px',
                background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.88) 0%, rgba(6, 9, 19, 0.96) 100%)',
                border: '1px solid rgba(6, 182, 212, 0.25)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.75), 0 0 35px rgba(6, 182, 212, 0.15)',
                overflow: 'hidden',
              }}
            >
              {/* Window Tab Controls */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '1rem 1.25rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  backgroundColor: 'rgba(2, 6, 23, 0.6)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
                  <span style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                  <span style={{ width: '11px', height: '11px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                </div>

                {/* Tab Switcher */}
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button
                    onClick={() => setActiveTab('terminal')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-mono)',
                      cursor: 'pointer',
                      border: 'none',
                      backgroundColor: activeTab === 'terminal' ? 'rgba(6, 182, 212, 0.2)' : 'transparent',
                      color: activeTab === 'terminal' ? '#38bdf8' : '#64748b',
                    }}
                  >
                    <TerminalIcon size={12} />
                    <span>terminal.sh</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('code')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.74rem',
                      fontFamily: 'var(--font-mono)',
                      cursor: 'pointer',
                      border: 'none',
                      backgroundColor: activeTab === 'code' ? 'rgba(139, 92, 246, 0.2)' : 'transparent',
                      color: activeTab === 'code' ? '#c4b5fd' : '#64748b',
                    }}
                  >
                    <Code2 size={12} />
                    <span>system.ts</span>
                  </button>
                </div>
              </div>

              {/* Tab 1: Interactive Terminal */}
              {activeTab === 'terminal' && (
                <div style={{ padding: '1.25rem' }}>
                  {/* Quick Command Chips */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      marginBottom: '1rem',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Quick commands:</span>
                    {['help', 'skills', 'projects', 'brand', 'clear'].map((cmd) => (
                      <button
                        key={cmd}
                        onClick={() => handleCommand(cmd)}
                        style={{
                          fontSize: '0.7rem',
                          fontFamily: 'var(--font-mono)',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(255, 255, 255, 0.06)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: '#94a3b8',
                          cursor: 'pointer',
                        }}
                      >
                        {cmd}
                      </button>
                    ))}
                  </div>

                  {/* Terminal Output Log Box */}
                  <div
                    style={{
                      height: '210px',
                      overflowY: 'auto',
                      backgroundColor: 'rgba(2, 6, 23, 0.85)',
                      padding: '1rem',
                      borderRadius: '10px',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.8rem',
                      lineHeight: 1.6,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '6px',
                      marginBottom: '1rem',
                    }}
                  >
                    {terminalLogs.map((log, idx) => (
                      <div
                        key={idx}
                        style={{
                          color:
                            log.type === 'user'
                              ? '#38bdf8'
                              : log.type === 'system'
                              ? '#34d399'
                              : log.type === 'error'
                              ? '#f87171'
                              : '#cbd5e1',
                          whiteSpace: 'pre-wrap',
                        }}
                      >
                        {log.text}
                      </div>
                    ))}
                  </div>

                  {/* Terminal Command Input Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleCommand(terminalInput);
                    }}
                    style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
                  >
                    <span style={{ color: '#06b6d4', fontFamily: 'var(--font-mono)', fontSize: '0.88rem' }}>$</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="Type a command (e.g. skills)..."
                      style={{
                        flex: 1,
                        padding: '0.55rem 0.85rem',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(2, 6, 23, 0.8)',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        color: '#f8fafc',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        padding: '0.55rem 0.85rem',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(6, 182, 212, 0.2)',
                        border: '1px solid rgba(6, 182, 212, 0.4)',
                        color: '#38bdf8',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Send size={14} />
                    </button>
                  </form>
                </div>
              )}

              {/* Tab 2: Architecture Code Fragment */}
              {activeTab === 'code' && (
                <div style={{ padding: '1.25rem' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.82rem',
                      lineHeight: 1.65,
                      color: '#94a3b8',
                      backgroundColor: 'rgba(2, 6, 23, 0.85)',
                      padding: '1.25rem',
                      borderRadius: '10px',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    <div><span style={{ color: '#ec4899' }}>interface</span> <span style={{ color: '#38bdf8' }}>DeveloperProfile</span> &#123;</div>
                    <div style={{ paddingLeft: '1.25rem' }}>name: <span style={{ color: '#fbbf24' }}>'Yokesh A'</span>;</div>
                    <div style={{ paddingLeft: '1.25rem' }}>brand: <span style={{ color: '#fbbf24' }}>'Thiranex Groups'</span>;</div>
                    <div style={{ paddingLeft: '1.25rem' }}>role: <span style={{ color: '#fbbf24' }}>'Full Stack Developer'</span>;</div>
                    <div style={{ paddingLeft: '1.25rem' }}>focus: [<span style={{ color: '#34d399' }}>'MERN'</span>, <span style={{ color: '#34d399' }}>'FastAPI'</span>, <span style={{ color: '#34d399' }}>'AI_Pipelines'</span>];</div>
                    <div style={{ paddingLeft: '1.25rem' }}>prototypes: [<span style={{ color: '#38bdf8' }}>'FarmTrace_AI'</span>, <span style={{ color: '#38bdf8' }}>'EcoQuest'</span>, <span style={{ color: '#38bdf8' }}>'Dayflow'</span>];</div>
                    <div>&#125;</div>
                    <div style={{ marginTop: '0.75rem' }}><span style={{ color: '#818cf8' }}>export const</span> deployIntelligentExperience = () =&gt; &#123;</div>
                    <div style={{ paddingLeft: '1.25rem' }}><span style={{ color: '#ec4899' }}>return</span> &#123; status: <span style={{ color: '#34d399' }}>'Ready for Production'</span> &#125;;</div>
                    <div>&#125;;</div>
                  </div>
                </div>
              )}

              {/* Status Footer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.75rem 1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  backgroundColor: 'rgba(15, 23, 42, 0.5)',
                  fontSize: '0.74rem',
                  color: '#64748b',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  <span>ENVIRONMENT: REST API ACTIVE</span>
                </div>
                <span>NODE.JS &bull; REACT &bull; MONGO</span>
              </div>
            </div>

            {/* Floating Highlight 1 */}
            <div
              className="glass-panel animate-float"
              style={{
                position: 'absolute',
                top: '-18px',
                right: '-18px',
                padding: '0.65rem 1rem',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'rgba(10, 16, 31, 0.92)',
                border: '1px solid rgba(139, 92, 246, 0.4)',
                boxShadow: '0 12px 25px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(139, 92, 246, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#c084fc',
                }}
              >
                <Zap size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Full Stack & AI</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc' }}>Intelligent Systems</div>
              </div>
            </div>

            {/* Floating Highlight 2 */}
            <div
              className="glass-panel animate-float"
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-18px',
                padding: '0.65rem 1rem',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'rgba(10, 16, 31, 0.92)',
                border: '1px solid rgba(6, 182, 212, 0.4)',
                boxShadow: '0 12px 25px rgba(0, 0, 0, 0.5)',
                animationDelay: '1.5s',
              }}
            >
              <div
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(6, 182, 212, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#38bdf8',
                }}
              >
                <Globe size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>Thiranex Brand</div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#f8fafc' }}>Creative Identity</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .hero-visual-col {
            margin-top: 1rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
