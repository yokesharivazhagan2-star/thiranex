import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  Github,
  Linkedin,
  Copy,
  Check,
} from 'lucide-react';
import { submitContact } from '../services/api.js';

const Contact = ({ profile, addToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const emailDisplay = profile?.email || 'YOUR_EMAIL_HERE';
  const phoneDisplay = profile?.phone || 'YOUR_PHONE_HERE';
  const locationDisplay = profile?.location || 'YOUR_LOCATION_HERE';
  const githubDisplay = profile?.github || 'YOUR_GITHUB_HERE';
  const linkedinDisplay = profile?.linkedin || 'YOUR_LINKEDIN_HERE';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopy = (text, key) => {
    if (text.includes('YOUR_')) {
      if (addToast) {
        addToast({
          type: 'info',
          title: 'Configurable Placeholder',
          message: `${key} is currently a configurable placeholder. Update your verified detail in profile.`,
        });
      }
      return;
    }
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    if (addToast) {
      addToast({
        type: 'success',
        title: 'Copied to Clipboard',
        message: `${key} copied successfully.`,
      });
    }
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Please fill in all required fields (Name, Email, Subject, Message).',
      });
      return;
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formData.email.trim())) {
      addToast({
        type: 'error',
        title: 'Invalid Email',
        message: 'Please provide a valid email address.',
      });
      return;
    }

    if (formData.message.trim().length < 10) {
      addToast({
        type: 'error',
        title: 'Message Too Short',
        message: 'Please enter a message of at least 10 characters so I can understand your inquiry.',
      });
      return;
    }

    setLoading(true);

    try {
      const res = await submitContact(formData);
      if (res.success) {
        setSubmitted(true);
        addToast({
          type: 'success',
          title: 'Message Received',
          message: res.message || 'Thank you! Your message has been stored in MongoDB.',
        });
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      addToast({
        type: 'error',
        title: 'Submission Failed',
        message:
          err.response?.data?.message ||
          'Could not send message. Please verify backend connectivity.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: '6rem 0',
        position: 'relative',
        zIndex: 1,
        backgroundColor: 'rgba(6, 9, 19, 0.65)',
      }}
    >
      {/* Background ambient glow */}
      <div className="glow-orb glow-orb-cyan" style={{ bottom: '5%', left: '10%', opacity: 0.2 }} />
      <div className="glow-orb glow-orb-violet" style={{ top: '10%', right: '5%', opacity: 0.2 }} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <div className="section-header">
          <div className="badge section-tag">
            <span>GET IN TOUCH</span>
          </div>
          <h2>
            Let's Connect &{' '}
            <span className="gradient-text">Collaborate</span>
          </h2>
          <p>
            Have a project idea, software architecture inquiry, or looking to collaborate? Send a direct message stored securely in our database.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '0.85fr 1.15fr',
            gap: '3rem',
          }}
          className="contact-grid"
        >
          {/* Left Column: Direct Configurable Contact Information Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div
              className="glass-panel"
              style={{
                padding: '2.25rem',
                borderRadius: '20px',
                background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(10, 16, 31, 0.9) 100%)',
              }}
            >
              <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '0.6rem' }}>
                Contact Information
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                Reach out to Yokesh A directly or connect across developer platforms.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {/* Email Card */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(6, 182, 212, 0.15)',
                        border: '1px solid rgba(6, 182, 212, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={18} color="#06b6d4" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Email
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#f8fafc' }}>
                        {emailDisplay}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(emailDisplay, 'Email')}
                    style={{
                      background: 'none',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '6px',
                      padding: '5px 8px',
                      color: '#94a3b8',
                      cursor: 'pointer',
                    }}
                    title="Copy Email"
                  >
                    {copiedKey === 'Email' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Phone Card */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(139, 92, 246, 0.15)',
                        border: '1px solid rgba(139, 92, 246, 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={18} color="#8b5cf6" />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.74rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        Phone
                      </div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#f8fafc' }}>
                        {phoneDisplay}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(phoneDisplay, 'Phone')}
                    style={{
                      background: 'none',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '6px',
                      padding: '5px 8px',
                      color: '#94a3b8',
                      cursor: 'pointer',
                    }}
                    title="Copy Phone"
                  >
                    {copiedKey === 'Phone' ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  </button>
                </div>

                {/* Location Card */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(16, 185, 129, 0.15)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={18} color="#10b981" />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Location
                    </div>
                    <div style={{ fontSize: '0.92rem', color: '#f8fafc' }}>
                      {locationDisplay}
                    </div>
                  </div>
                </div>

                {/* GitHub & LinkedIn Links */}
                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <button
                    onClick={() => handleCopy(githubDisplay, 'GitHub URL')}
                    className="btn btn-secondary"
                    style={{ flex: 1, padding: '0.65rem', fontSize: '0.84rem' }}
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </button>
                  <button
                    onClick={() => handleCopy(linkedinDisplay, 'LinkedIn URL')}
                    className="btn btn-secondary"
                    style={{ flex: 1, padding: '0.65rem', fontSize: '0.84rem' }}
                  >
                    <Linkedin size={15} />
                    <span>LinkedIn</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Thiranex Groups Identity Tag */}
            <div
              className="glass-panel"
              style={{
                padding: '1.25rem 1.5rem',
                borderRadius: '16px',
                border: '1px solid rgba(6, 182, 212, 0.2)',
                background: 'rgba(15, 23, 42, 0.65)',
              }}
            >
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#f8fafc', marginBottom: '2px' }}>
                Thiranex Groups
              </div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', lineHeight: 1.5 }}>
                The professional technology brand and creative identity behind Yokesh A’s work.
              </div>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div
            className="glass-panel"
            style={{
              padding: '2.5rem',
              borderRadius: '24px',
              background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(10, 16, 31, 0.95) 100%)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 1.25rem auto',
                  }}
                >
                  <CheckCircle2 size={32} color="#10b981" />
                </div>
                <h3 style={{ fontSize: '1.5rem', color: '#ffffff', marginBottom: '0.5rem' }}>
                  Message Received!
                </h3>
                <p style={{ color: '#94a3b8', maxWidth: '400px', margin: '0 auto 1.75rem auto', lineHeight: 1.6 }}>
                  Thank you for reaching out. Your message has been saved to the MongoDB backend database and I will review it shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn btn-secondary"
                  style={{ padding: '0.7rem 1.4rem' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontSize: '1.35rem', color: '#ffffff', marginBottom: '0.2rem' }}>
                  Send a Message
                </h3>
                <p style={{ fontSize: '0.84rem', color: '#94a3b8', marginBottom: '0.25rem' }}>
                  Messages are sent to <code style={{ color: '#38bdf8' }}>POST /api/contact</code> and stored in MongoDB.
                </p>

                {/* Name & Email */}
                <div
                  style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}
                  className="contact-input-row"
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.8rem',
                        color: '#cbd5e1',
                        marginBottom: '0.35rem',
                        fontWeight: 600,
                      }}
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(6, 9, 19, 0.75)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#ffffff',
                        fontSize: '0.88rem',
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.8rem',
                        color: '#cbd5e1',
                        marginBottom: '0.35rem',
                        fontWeight: 600,
                      }}
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(6, 9, 19, 0.75)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#ffffff',
                        fontSize: '0.88rem',
                      }}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: '#cbd5e1',
                      marginBottom: '0.35rem',
                      fontWeight: 600,
                    }}
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Collaboration / Question"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(6, 9, 19, 0.75)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '0.88rem',
                    }}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: '#cbd5e1',
                      marginBottom: '0.35rem',
                      fontWeight: 600,
                    }}
                  >
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Describe your project, ideas, or message in detail..."
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(6, 9, 19, 0.75)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '0.88rem',
                      resize: 'vertical',
                    }}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-glow"
                  style={{
                    padding: '0.85rem 1.8rem',
                    fontSize: '0.94rem',
                    marginTop: '0.5rem',
                    width: '100%',
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      <span>Submitting Message to API...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 600px) {
          .contact-input-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
