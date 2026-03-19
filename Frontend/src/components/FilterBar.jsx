import { motion } from 'framer-motion';

const tabs = ['All', 'todo', 'in-progress', 'done'];

const tabLabels = {
  'All': 'All',
  'todo': 'To Do',
  'in-progress': 'In Progress',
  'done': 'Done',
};

export default function FilterBar({ activeTab, onTabChange }) {
  return (
    <div style={{
      display: 'flex',
      gap: '4px',
      background: 'var(--surface)',
      borderRadius: '8px',
      padding: '4px',
      border: '1px solid var(--border)',
      width: 'fit-content',
    }}>
      {tabs.map((tab) => (
        <motion.button
          key={tab}
          onClick={() => onTabChange(tab)}
          whileTap={{ scale: 0.95 }}
          style={{
            position: 'relative',
            padding: '8px 18px',
            borderRadius: '4px',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: '13px',
            color: activeTab === tab ? '#000' : 'var(--text-muted)',
            zIndex: 1,
            transition: 'color 0.2s ease',
          }}
        >
          {activeTab === tab && (
            <motion.div
              layoutId="filter-pill"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'var(--accent)',
                borderRadius: '4px',
                zIndex: 0,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            />
          )}
          <span style={{ position: 'relative', zIndex: 1 }}>
            {tabLabels[tab]}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
