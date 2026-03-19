import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader, CheckCircle } from 'lucide-react';

export default function CreateModal({ mode, onClose, onSubmit }) {
  const isTask = mode === 'task';

  const [formData, setFormData] = useState(
    isTask
      ? { title: '', description: '', status: 'todo', priority: 'medium', due_date: '' }
      : { name: '', description: '' }
  );

  const [submitState, setSubmitState] = useState('idle'); // idle | loading | success

  const update = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setSubmitState('loading');
    try {
      await onSubmit(formData);
      setSubmitState('success');
      setTimeout(() => {
        onClose();
      }, 800);
    } catch {
      setSubmitState('idle');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    background: 'var(--surface2)',
    border: '1px solid var(--border)',
    borderRadius: '8px',
    color: 'var(--text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    outline: 'none',
    transition: 'box-shadow 0.2s ease',
  };

  const inputFocusHandler = (e) => {
    e.target.style.boxShadow = '0 0 0 2px var(--accent)';
  };
  const inputBlurHandler = (e) => {
    e.target.style.boxShadow = 'none';
  };

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer',
    appearance: 'none',
    WebkitAppearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 12px center',
    paddingRight: '36px',
  };

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 150,
          background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Panel */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '32px',
            width: '100%',
            maxWidth: '480px',
            margin: '0 16px',
            position: 'relative',
          }}
        >
          {/* Close button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </motion.button>

          {/* Title */}
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '24px',
            color: 'var(--text-primary)',
            marginBottom: '24px',
          }}>
            {isTask ? 'Create Task' : 'Create Project'}
          </h3>

          {/* Form fields */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Title / Name */}
            <div>
              <label style={{
                display: 'block', fontSize: '12px', fontWeight: 500,
                color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                {isTask ? 'Task Title' : 'Project Name'}
              </label>
              <input
                type="text"
                value={isTask ? formData.title : formData.name}
                onChange={(e) => update(isTask ? 'title' : 'name', e.target.value)}
                onFocus={inputFocusHandler}
                onBlur={inputBlurHandler}
                placeholder={isTask ? 'e.g. Build landing page' : 'e.g. Apollo Mission'}
                style={inputStyle}
              />
            </div>

            {/* Description */}
            <div>
              <label style={{
                display: 'block', fontSize: '12px', fontWeight: 500,
                color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => update('description', e.target.value)}
                onFocus={inputFocusHandler}
                onBlur={inputBlurHandler}
                placeholder="Add a description..."
                rows={3}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '80px' }}
              />
            </div>

            {/* Task-specific fields */}
            {isTask && (
              <>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{
                      display: 'block', fontSize: '12px', fontWeight: 500,
                      color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}>
                      Status
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => update('status', e.target.value)}
                      onFocus={inputFocusHandler}
                      onBlur={inputBlurHandler}
                      style={selectStyle}
                    >
                      <option value="todo">To Do</option>
                      <option value="in-progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </div>

                  <div style={{ flex: 1 }}>
                    <label style={{
                      display: 'block', fontSize: '12px', fontWeight: 500,
                      color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}>
                      Priority
                    </label>
                    <select
                      value={formData.priority}
                      onChange={(e) => update('priority', e.target.value)}
                      onFocus={inputFocusHandler}
                      onBlur={inputBlurHandler}
                      style={selectStyle}
                    >
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block', fontSize: '12px', fontWeight: 500,
                    color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={formData.due_date}
                    onChange={(e) => update('due_date', e.target.value)}
                    onFocus={inputFocusHandler}
                    onBlur={inputBlurHandler}
                    style={inputStyle}
                  />
                </div>
              </>
            )}
          </div>

          {/* Submit button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={submitState === 'idle' ? handleSubmit : undefined}
            style={{
              marginTop: '24px',
              padding: '14px',
              borderRadius: '8px',
              border: 'none',
              cursor: submitState === 'idle' ? 'pointer' : 'default',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '15px',
              textAlign: 'center',
              background:
                submitState === 'success' ? 'var(--success)' : 'var(--accent)',
              color: '#000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <AnimatePresence mode="wait">
              {submitState === 'idle' && (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {isTask ? 'Create Task' : 'Create Project'}
                </motion.span>
              )}
              {submitState === 'loading' && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1, rotate: 360 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ rotate: { repeat: Infinity, duration: 1, ease: 'linear' } }}
                >
                  <Loader size={20} />
                </motion.div>
              )}
              {submitState === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <CheckCircle size={20} /> Created!
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
