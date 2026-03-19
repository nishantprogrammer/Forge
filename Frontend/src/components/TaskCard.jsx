import { useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';

export default function TaskCard({ task, onStatusChange, onDelete }) {
  const controls = useAnimationControls();
  const isPast = task.due_date && new Date(task.due_date) < new Date();

  const p = (task.priority || 'low').toUpperCase();
  const priorityColor =
    p === 'HIGH' ? '#EF4444' :
    p === 'MEDIUM' ? '#F59E0B' : '#64748B';

  const statusColor =
    task.status === 'done' ? 'var(--success)' :
    task.status === 'in-progress' ? 'var(--accent2)' : 'var(--text-muted)';

  const statusLabel =
    task.status === 'done' ? 'Done' :
    task.status === 'in-progress' ? 'In Progress' : 'To Do';

  useEffect(() => {
    if (isPast) {
      controls.start({ x: [-3, 3, -3, 3, 0], transition: { duration: 0.4 } });
    }
  }, [isPast, controls]);

  return (
    <motion.div
      layout
      animate={controls}
      whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '10px',
        padding: '20px',
        cursor: 'default',
      }}
    >
      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '10px',
      }}>
        {/* Priority pulse dot — CSS animation, not framer-motion */}
        <span
          className="pulse-dot"
          style={{
            width: 8, height: 8, borderRadius: '50%',
            background: priorityColor, display: 'inline-block', flexShrink: 0,
          }}
        />

        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '15px',
          color: 'var(--text-primary)',
          flex: 1,
        }}>
          {task.title}
        </span>

        {/* Priority badge */}
        <span style={{
          fontSize: '11px', fontWeight: 500,
          padding: '3px 10px', borderRadius: '20px',
          background: priorityColor + '22', color: priorityColor,
          textTransform: 'uppercase',
        }}>
          {task.priority || 'LOW'}
        </span>
      </div>

      {/* Description */}
      {task.description && (
        <p style={{
          fontSize: '13px', color: 'var(--text-muted)',
          marginBottom: '12px', lineHeight: 1.5,
        }}>
          {task.description}
        </p>
      )}

      {/* Footer row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
      }}>
        {/* Status badge */}
        <span
          style={{
            fontSize: '12px', fontWeight: 500,
            padding: '4px 12px', borderRadius: '20px',
            background: statusColor + '22', color: statusColor,
            cursor: 'pointer',
          }}
          onClick={() => {
            if (!onStatusChange) return;
            const next =
              task.status === 'todo' ? 'in-progress' :
              task.status === 'in-progress' ? 'done' : 'todo';
            onStatusChange(task.id, next);
          }}
        >
          {statusLabel}
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Due date */}
          {task.due_date && (
            <span style={{
              fontSize: '12px',
              color: isPast ? 'var(--danger)' : 'var(--text-muted)',
              fontWeight: isPast ? 600 : 400,
            }}>
              {isPast && '⚠ Overdue · '}
              {new Date(task.due_date).toLocaleDateString()}
            </span>
          )}

          {/* Delete button */}
          {onDelete && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(task.id)}
              style={{
                background: 'none', border: 'none',
                color: 'var(--text-muted)', cursor: 'pointer',
                fontSize: '14px', padding: '2px 6px',
                borderRadius: '4px',
              }}
            >
              ✕
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
