import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info } from 'lucide-react';

const icons = {
  success: <CheckCircle size={18} />,
  error: <AlertCircle size={18} />,
  info: <Info size={18} />,
};

const colors = {
  success: 'var(--success)',
  error: 'var(--danger)',
  info: 'var(--accent)',
};

export default function Toast({ toasts }) {
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 200 }}>
      <AnimatePresence>
        {toasts.map((toast, index) => (
          <motion.div
            key={toast.id}
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{
              position: 'fixed',
              bottom: 24 + index * 80,
              right: 24,
              zIndex: 200,
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '0',
              minWidth: '320px',
              maxWidth: '400px',
              overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px' }}>
              {/* Left color bar */}
              <div style={{
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: '4px',
                background: colors[toast.type] || colors.info,
              }} />

              {/* Icon */}
              <span style={{
                color: colors[toast.type] || colors.info,
                display: 'flex',
                marginLeft: '8px',
              }}>
                {icons[toast.type] || icons.info}
              </span>

              {/* Message */}
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                color: 'var(--text-primary)',
                fontWeight: 500,
              }}>
                {toast.message}
              </span>
            </div>

            {/* Progress bar */}
            <motion.div
              initial={{ width: '100%' }}
              animate={{ width: '0%' }}
              transition={{ duration: 3, ease: 'linear' }}
              style={{
                height: '3px',
                background: colors[toast.type] || colors.info,
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
