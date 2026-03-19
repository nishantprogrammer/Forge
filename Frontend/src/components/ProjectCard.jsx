import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function ProjectCard({ project, onClick }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);
  const springRotateX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const taskCount = project.taskCount ?? project.tasks?.length ?? 0;

  // Animated counter using spring
  const springCount = useSpring(0, { stiffness: 100, damping: 20 });
  springCount.set(taskCount);

  return (
    <motion.div
      layoutId={`card-${project.id}`}
      onClick={() => onClick(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        scale: 1.02,
        y: -4,
        boxShadow: '0 20px 60px var(--accent-glow)',
      }}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '0',
        cursor: 'pointer',
        perspective: 800,
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: 'preserve-3d',
        overflow: 'hidden',
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Accent bar */}
      <div style={{
        width: '100%', height: '3px',
        background: 'var(--accent)',
      }} />

      <div style={{ padding: '24px' }}>
        {/* Project name */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '18px',
          color: 'var(--text-primary)',
          marginBottom: '8px',
        }}>
          {project.name}
        </h3>

        {/* Description */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '14px',
          color: 'var(--text-muted)',
          marginBottom: '20px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: 1.5,
        }}>
          {project.description || 'No description provided.'}
        </p>

        {/* Bottom row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '13px',
        }}>
          <span style={{
            background: 'var(--accent-glow)',
            color: 'var(--accent)',
            padding: '4px 12px',
            borderRadius: '20px',
            fontWeight: 500,
          }}>
            <motion.span>{useTransform(springCount, (v) => Math.round(v))}</motion.span> tasks
          </span>
          <span style={{ color: 'var(--text-muted)' }}>
            {project.createdAt
              ? new Date(project.createdAt).toLocaleDateString()
              : 'Recently'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
