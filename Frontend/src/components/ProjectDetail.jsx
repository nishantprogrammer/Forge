import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus } from 'lucide-react';
import FilterBar from './FilterBar';
import TaskCard from './TaskCard';
import CreateModal from './CreateModal';
import useTasks from '../hooks/useTasks';

export default function ProjectDetail({ project, onBack, addToast }) {
  const { tasks, loading, filter, setFilter, createTask, updateTask, deleteTask } = useTasks(project.id);
  const [showCreate, setShowCreate] = useState(false);

  const handleCreateTask = async (data) => {
    await createTask(data);
    addToast({ message: 'Task created successfully!', type: 'success' });
    setShowCreate(false);
  };

  const handleStatusChange = async (taskId, newStatus) => {
    await updateTask(taskId, { status: newStatus });
    addToast({ message: `Task status updated to ${newStatus}`, type: 'info' });
  };

  const handleDeleteTask = async (taskId) => {
    await deleteTask(taskId);
    addToast({ message: 'Task deleted', type: 'error' });
  };

  return (
    <motion.div
      layoutId={`card-${project.id}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'var(--bg)',
        overflowY: 'auto',
        padding: '32px',
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Back button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            cursor: 'pointer',
            marginBottom: '24px',
            padding: '8px 0',
          }}
        >
          <ArrowLeft size={18} /> Back to projects
        </motion.button>

        {/* Project header */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 40px)',
            color: 'var(--text-primary)',
            marginBottom: '8px',
          }}>
            {project.name}
          </h1>
          {project.description && (
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '16px',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
            }}>
              {project.description}
            </p>
          )}
        </div>

        {/* Filter + Create */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <FilterBar activeTab={filter} onTabChange={setFilter} />
          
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
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            <Plus size={16} /> New Task
          </motion.button>
        </div>

        {/* Task list */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                style={{
                  background: 'linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%)',
                  backgroundSize: '200% 100%',
                  borderRadius: 10,
                  height: 100,
                }}
              />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
              {tasks.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '60px 20px',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-body)',
                }}>
                  <p style={{ fontSize: '18px', marginBottom: '8px' }}>No tasks yet</p>
                  <p style={{ fontSize: '14px' }}>Click "New Task" to create one</p>
                </div>
              ) : (
                tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDeleteTask}
                  />
                ))
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Create Task Modal */}
      {showCreate && (
        <CreateModal
          mode="task"
          onClose={() => setShowCreate(false)}
          onSubmit={handleCreateTask}
        />
      )}
    </motion.div>
  );
}
