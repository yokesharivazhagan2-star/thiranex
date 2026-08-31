import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import BackgroundCanvas from './components/BackgroundCanvas.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';
import AddProjectModal from './components/AddProjectModal.jsx';
import Toast from './components/Toast.jsx';
import { getProfile } from './services/api.js';

function App() {
  const [theme, setTheme] = useState('dark');
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Sync theme attribute with document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Fetch dynamic profile on mount
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const res = await getProfile();
        if (res.success && res.data) {
          setProfile(res.data);
        }
      } catch (err) {
        console.warn('Could not load profile from API, using default client profile:', err);
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const addToast = ({ type = 'info', title = '', message = '' }) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, title, message }]);

    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleProjectCreated = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Interactive Cyber Particle Background */}
      <BackgroundCanvas />

      {/* Toast Notification Layer */}
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* Sticky Blur Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onAddProjectClick={() => setIsAddModalOpen(true)}
        profile={profile}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. High-Impact Hero Section with Interactive Terminal */}
        <Hero
          profile={profile}
          onExploreProjectsClick={() => {
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          addToast={addToast}
        />

        {/* 2. About Me & Thiranex Groups Brand */}
        <About profile={profile} />

        {/* 3. Skills & Technologies Stack */}
        <Skills profile={profile} />

        {/* 4. Education Timeline */}
        <Education profile={profile} />

        {/* 5. Experience & Journey Timeline */}
        <Experience profile={profile} />

        {/* 6. Dynamic Projects Showcase (REST API / MongoDB) */}
        <Projects
          key={refreshTrigger}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          addToast={addToast}
        />

        {/* 7. Services & Solutions */}
        <Services profile={profile} />

        {/* 8. Contact Section (Direct MongoDB Inquiries) */}
        <Contact profile={profile} addToast={addToast} />
      </main>

      {/* 9. Footer */}
      <Footer profile={profile} />

      {/* Floating Back To Top Button */}
      <BackToTop />

      {/* Interactive Modal to Create / Publish Projects */}
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onProjectCreated={handleProjectCreated}
        addToast={addToast}
      />
    </div>
  );
}

export default App;
