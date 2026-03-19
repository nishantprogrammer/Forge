import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, ChevronLeft, ChevronRight, Trash2, FolderOpen, Rocket } from 'lucide-react';
import ProjectCard from './ProjectCard';
import CreateModal from './CreateModal';
import useProjects from '../hooks/useProjects';

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200 } },
};

/* Feature highlights for empty state */
const features = [
  { icon: '📋', title: 'Manage Projects', desc: 'Organize work into structured projects' },
  { icon: '✅', title: 'Track Tasks', desc: 'Break down work with priorities & deadlines' },
  { icon: '📊', title: 'Monitor Progress', desc: 'Visual status tracking across your board' },
  { icon: '⚡', title: 'Ship Faster', desc: 'Focus on what matters, ship what counts' },
];

export default function ProjectsSection({ onSelect, addToast }) {
  const { projects, loading, page, totalPages, setPage, createProject, deleteProject } = useProjects();
  const [showCreate, setShowCreate] = useState(false);
  const [direction, setDirection] = useState(1);

  const handleCreate = async (data) => {
    await createProject(data);
    addToast({ message: 'Project created successfully!', type: 'success' });
    setShowCreate(false);
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    await deleteProject(id);
    addToast({ message: 'Project deleted', type: 'error' });
  };

  const goPage = (dir) => {
    setDirection(dir);
    setPage((prev) => prev + dir);
  };

  return (
    <section>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ type: 'spring', stiffness: 150, damping: 20 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '28px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(24px, 3.5vw, 36px)',
            color: 'var(--text-primary)',
          }}>
            Your Projects
          </h2>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: 'var(--text-muted)',
            marginTop: '4px',
          }}>
            {loading ? 'Loading...' : `${projects.length} project${projects.length !== 1 ? 's' : ''} total`}
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCreate(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: 'var(--accent)',
            color: '#000',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 20px',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '14px',
            cursor: 'pointer',
          }}
        >
          <Plus size={18} /> New Project
        </motion.button>
      </motion.div>

      {/* Loading state */}
      {loading ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px',
        }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <motion.div
              key={i}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
              style={{
                background: 'linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%)',
                backgroundSize: '200% 100%',
                borderRadius: 12,
                height: 160,
              }}
            />
          ))}
        </div>
      ) : (
        <>
          {/* Project grid OR empty state */}
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {projects.length === 0 ? (
                /* ═══ RICH EMPTY STATE ═══ */
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '20px',
                    padding: '48px 32px',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {/* Decorative gradient top bar */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
                    background: 'linear-gradient(90deg, var(--accent), var(--accent2), var(--success))',
                  }} />

                  {/* Background glow */}
                  <div style={{
                    position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)',
                    width: '400px', height: '400px', borderRadius: '50%',
                    background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
                    pointerEvents: 'none', opacity: 0.4,
                  }} />

                  {/* Icon */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                    style={{
                      width: '80px', height: '80px', borderRadius: '20px',
                      background: 'var(--accent-glow)', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 20px', position: 'relative',
                    }}
                  >
                    <FolderOpen size={36} style={{ color: 'var(--accent)' }} />
                  </motion.div>

                  <h3 style={{
                    fontFamily: 'var(--font-display)', fontWeight: 800,
                    fontSize: '24px', color: 'var(--text-primary)', marginBottom: '8px',
                    position: 'relative',
                  }}>
                    No projects yet
                  </h3>
                  <p style={{
                    fontFamily: 'var(--font-body)', fontSize: '15px',
                    color: 'var(--text-muted)', maxWidth: '400px',
                    margin: '0 auto 32px', lineHeight: 1.6, position: 'relative',
                  }}>
                    Create your first project to start managing tasks, tracking deadlines, and shipping faster.
                  </p>

                  {/* Feature cards */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '12px',
                    marginBottom: '32px',
                    position: 'relative',
                  }}>
                    {features.map((f, i) => (
                      <motion.div
                        key={f.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                        style={{
                          background: 'var(--surface2)',
                          borderRadius: '12px',
                          padding: '20px 16px',
                          textAlign: 'center',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <span style={{ fontSize: '28px', display: 'block', marginBottom: '8px' }}>
                          {f.icon}
                        </span>
                        <h4 style={{
                          fontFamily: 'var(--font-display)', fontWeight: 700,
                          fontSize: '14px', color: 'var(--text-primary)', marginBottom: '4px',
                        }}>
                          {f.title}
                        </h4>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                          {f.desc}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowCreate(true)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'var(--accent)',
                      color: '#000',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '14px 32px',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '16px',
                      cursor: 'pointer',
                      position: 'relative',
                      boxShadow: '0 0 30px var(--accent-glow)',
                    }}
                  >
                    <Rocket size={20} /> Create Your First Project
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="show"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '16px',
                  }}
                >
                  {projects.map((project) => (
                    <motion.div key={project.id} variants={itemVariants} style={{ position: 'relative' }}>
                      <ProjectCard project={project} onClick={onSelect} />
                      <motion.button
                        whileHover={{ scale: 1.15, color: '#EF4444' }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => handleDelete(e, project.id)}
                        style={{
                          position: 'absolute',
                          top: '16px',
                          right: '12px',
                          background: 'var(--surface2)',
                          border: '1px solid var(--border)',
                          borderRadius: '6px',
                          width: '32px',
                          height: '32px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          color: 'var(--text-muted)',
                          zIndex: 10,
                        }}
                      >
                        <Trash2 size={14} />
                      </motion.button>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              marginTop: '32px',
            }}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => goPage(-1)}
                disabled={page <= 1}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  width: '40px', height: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: page <= 1 ? 'not-allowed' : 'pointer',
                  color: page <= 1 ? 'var(--text-muted)' : 'var(--text-primary)',
                  opacity: page <= 1 ? 0.5 : 1,
                }}
              >
                <ChevronLeft size={18} />
              </motion.button>

              <span style={{
                fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)',
              }}>
                Page {page} of {totalPages}
              </span>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => goPage(1)}
                disabled={page >= totalPages}
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  width: '40px', height: '40px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: page >= totalPages ? 'not-allowed' : 'pointer',
                  color: page >= totalPages ? 'var(--text-muted)' : 'var(--text-primary)',
                  opacity: page >= totalPages ? 0.5 : 1,
                }}
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          )}
        </>
      )}

      {/* Create Project Modal */}
      {showCreate && (
        <CreateModal
          mode="project"
          onClose={() => setShowCreate(false)}
          onSubmit={handleCreate}
        />
      )}
    </section>
  );
}
