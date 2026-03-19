import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Zap, Sun, Moon, Github } from 'lucide-react';

export default function Navbar({ theme, toggleTheme }) {
  const { scrollY } = useScroll();
  const height = useTransform(scrollY, [0, 200], [72, 56]);

  return (
    <motion.nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        background: theme === 'light'
          ? 'rgba(238,242,255,0.8)'
          : 'rgba(7,11,18,0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Zap size={22} style={{ color: 'var(--accent)' }} />
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '20px',
          color: 'var(--text-primary)',
          letterSpacing: '-0.02em'
        }}>
          FORGE
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'var(--text-muted)', display: 'flex' }}
        >
          <Github size={20} />
        </a>

        <motion.button
          onClick={toggleTheme}
          whileTap={{ scale: 0.9 }}
          style={{
            background: 'none',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-primary)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <AnimatePresence mode="wait">
            {theme === 'dark' ? (
              <motion.div
                key="sun"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: 'flex' }}
              >
                <Sun size={18} />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{ display: 'flex' }}
              >
                <Moon size={18} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.nav>
  );
}
