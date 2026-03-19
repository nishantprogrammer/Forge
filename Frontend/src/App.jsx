import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import ScrollStory from './components/ScrollStory';
import ProjectsSection from './components/ProjectsSection';
import ProjectDetail from './components/ProjectDetail';
import Toast from './components/Toast';

let toastId = 0;

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState('dark');
  const [toasts, setToasts] = useState([]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    if (next === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  const addToast = useCallback(({ message, type = 'info' }) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <ScrollStory />

      <main style={{ minHeight: '80vh', padding: '40px 24px 60px', maxWidth: '1100px', margin: '0 auto' }}>
        <AnimatePresence mode="wait">
          {selectedProject ? (
            <motion.div
              key={selectedProject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <ProjectDetail
                project={selectedProject}
                onBack={() => setSelectedProject(null)}
                addToast={addToast}
              />
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <ProjectsSection
                onSelect={setSelectedProject}
                addToast={addToast}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer style={{
        padding: '32px 24px',
        borderTop: '1px solid var(--border)',
        textAlign: 'center',
      }}>
        <div style={{
          width: '40px', height: '2px', margin: '0 auto 16px',
          background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
        }} />
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '13px',
          color: 'var(--text-muted)',
        }}>
          Built with <span style={{ color: 'var(--accent)' }}>⚡</span> FORGE — Cinematic Project Management
        </p>
      </footer>

      <Toast toasts={toasts} />
    </>
  );
}