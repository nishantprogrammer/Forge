import { useRef, useMemo } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const subtitleText = "Your work. Weaponized.";
const subtitleChars = subtitleText.split('');

const mockTasks = [
  { title: 'Design System', priority: 'HIGH', progress: '70%' },
  { title: 'API Integration', priority: 'MEDIUM', progress: '40%' },
  { title: 'Ship v1.0', priority: 'LOW', progress: '10%' },
];

/* Pre-compute particle positions (pure CSS animation, no framer-motion) */
const particles = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  duration: `${Math.random() * 8 + 6}s`,
  delay: `${Math.random() * 4}s`,
}));

export default function ScrollStory({ onEnter }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  // Raw progress for Scene 1 — instant response, zero lag
  // Spring progress for Scenes 2-5 — smooth subtle transitions
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, mass: 0.3 });

  // ─── SCENE 1: Brand Slam (0% → 15%) — uses RAW scroll (instant, no spring lag) ───
  const s1TitleScale = useTransform(scrollYProgress, [0, 0.10], [3.5, 1]);
  const s1TitleOpacity = useTransform(scrollYProgress, [0, 0.04, 0.08, 0.16], [0, 1, 1, 0]);
  const s1SubtitleOpacity = useTransform(scrollYProgress, [0.05, 0.09, 0.14, 0.18], [0, 1, 1, 0]);
  const s1ChevronOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // ─── SCENE 2: Project Intro (15% → 35%) ───
  const s2Opacity = useTransform(smoothProgress, [0.14, 0.18, 0.30, 0.34], [0, 1, 1, 0]);
  const s2Text1X = useTransform(smoothProgress, [0.14, 0.22], [-60, 0]);
  const s2Text2X = useTransform(smoothProgress, [0.16, 0.24], [-60, 0]);
  const s2CardX = useTransform(smoothProgress, [0.16, 0.26], [100, 0]);

  // ─── SCENE 3: Tasks Cascade (35% → 55%) ───
  const s3Opacity = useTransform(smoothProgress, [0.33, 0.37, 0.50, 0.54], [0, 1, 1, 0]);
  const s3Text1X = useTransform(smoothProgress, [0.34, 0.42], [-60, 0]);
  const s3Text2X = useTransform(smoothProgress, [0.36, 0.44], [-60, 0]);

  // Task cards — hooks declared at top level (not inside map)
  const task0X = useTransform(smoothProgress, [0.36, 0.46], [120, 0]);
  const task1X = useTransform(smoothProgress, [0.38, 0.48], [120, 0]);
  const task2X = useTransform(smoothProgress, [0.40, 0.50], [120, 0]);
  const taskXValues = useMemo(() => [task0X, task1X, task2X], [task0X, task1X, task2X]);

  // ─── SCENE 4: Priority Impact (55% → 75%) ───
  const s4HighX = useTransform(smoothProgress, [0.57, 0.61], [-200, 0]);
  const s4HighOpacity = useTransform(smoothProgress, [0.57, 0.60, 0.74, 0.77], [0, 1, 1, 0]);
  const s4MedX = useTransform(smoothProgress, [0.62, 0.66], [200, 0]);
  const s4MedOpacity = useTransform(smoothProgress, [0.62, 0.65, 0.74, 0.77], [0, 1, 1, 0]);
  const s4LowX = useTransform(smoothProgress, [0.67, 0.71], [-200, 0]);
  const s4LowOpacity = useTransform(smoothProgress, [0.67, 0.70, 0.74, 0.77], [0, 1, 1, 0]);
  const s4TaglineOpacity = useTransform(smoothProgress, [0.70, 0.73, 0.75, 0.77], [0, 1, 1, 0]);

  const priorityData = useMemo(() => [
    { text: 'HIGH', color: '#EF4444', x: s4HighX, opacity: s4HighOpacity, top: '18%' },
    { text: 'MEDIUM', color: '#F59E0B', x: s4MedX, opacity: s4MedOpacity, top: '40%' },
    { text: 'LOW', color: '#64748B', x: s4LowX, opacity: s4LowOpacity, top: '62%' },
  ], [s4HighX, s4HighOpacity, s4MedX, s4MedOpacity, s4LowX, s4LowOpacity]);

  // ─── SCENE 5: CTA (77% → 100%) ───
  const s5TitleOpacity = useTransform(smoothProgress, [0.77, 0.83], [0, 1]);
  const s5ButtonOpacity = useTransform(smoothProgress, [0.80, 0.86], [0, 1]);
  const s5ButtonY = useTransform(smoothProgress, [0.80, 0.86], [30, 0]);
  const s5FadeOut = useTransform(smoothProgress, [0.93, 1.0], [1, 0]);

  // Magnetic button
  const btnX = useMotionValue(0);
  const btnY = useMotionValue(0);
  const springBtnX = useSpring(btnX, { stiffness: 200, damping: 15 });
  const springBtnY = useSpring(btnY, { stiffness: 200, damping: 15 });

  const handleBtnMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    btnX.set((e.clientX - rect.left - rect.width / 2) * 0.12);
    btnY.set((e.clientY - rect.top - rect.height / 2) * 0.12);
  };

  const handleBtnMouseLeave = () => {
    btnX.set(0);
    btnY.set(0);
  };

  const handleEnter = () => {
    if (containerRef.current) {
      const containerBottom = containerRef.current.offsetTop + containerRef.current.offsetHeight;
      window.scrollTo({ top: containerBottom, behavior: 'smooth' });
    }
    if (onEnter) onEnter();
  };

  return (
    <div ref={containerRef} style={{ height: '300vh', position: 'relative' }}>
      <motion.div
        className="scroll-scene"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          background: 'var(--bg)',
          opacity: s5FadeOut,
        }}
      >
        {/* ═══ AMBIENT BACKGROUND (all CSS, zero JS cost) ═══ */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.05,
            backgroundImage: `
              linear-gradient(var(--accent) 1px, transparent 1px),
              linear-gradient(90deg, var(--accent) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            pointerEvents: 'none',
          }}
        />

        {/* Radial glow — static, no animation */}
        <div
          style={{
            position: 'absolute',
            width: '700px',
            height: '700px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            opacity: 0.4,
          }}
        />

        {/* CSS-only particles (no framer-motion overhead) */}
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              '--duration': p.duration,
              '--delay': p.delay,
            }}
          />
        ))}

        {/* Corner accents */}
        <div style={{
          position: 'absolute', top: 40, left: 40,
          width: 60, height: 60,
          borderLeft: '2px solid var(--accent)',
          borderTop: '2px solid var(--accent)',
          opacity: 0.15, pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: 40, right: 40,
          width: 60, height: 60,
          borderRight: '2px solid var(--accent)',
          borderBottom: '2px solid var(--accent)',
          opacity: 0.15, pointerEvents: 'none',
        }} />

        {/* ═══ SCENE 1: Brand Slam ═══ */}
        <motion.div
          className="scroll-scene"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
          }}
        >
          <motion.h1
            style={{
              fontSize: 'clamp(80px, 15vw, 180px)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.03em',
              scale: s1TitleScale,
              opacity: s1TitleOpacity,
              textShadow: '0 0 80px var(--accent-glow)',
              willChange: 'transform, opacity',
            }}
          >
            FORGE
          </motion.h1>

          <motion.div
            style={{
              display: 'flex',
              gap: '2px',
              opacity: s1SubtitleOpacity,
              fontSize: 'clamp(16px, 3vw, 28px)',
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              color: 'var(--text-muted)',
              letterSpacing: '0.05em',
            }}
          >
            {subtitleChars.map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.025, duration: 0.3 }}
                style={{ display: 'inline-block', minWidth: char === ' ' ? '8px' : 'auto' }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            style={{
              opacity: s1SubtitleOpacity,
              width: '120px',
              height: '2px',
              background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
              marginTop: '8px',
            }}
          />

          <motion.div
            style={{
              position: 'absolute',
              bottom: '48px',
              opacity: s1ChevronOpacity,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Scroll to explore
            </span>
            <div className="bounce-chevron">
              <ChevronDown size={24} style={{ color: 'var(--accent)' }} />
            </div>
          </motion.div>
        </motion.div>

        {/* ═══ SCENE 2: Project Intro ═══ */}
        <motion.div
          className="scroll-scene"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 6%',
            gap: '40px',
            opacity: s2Opacity,
          }}
        >
          <div style={{ flex: 1, maxWidth: '500px' }}>
            <motion.div
              style={{
                width: '40px', height: '3px',
                background: 'var(--accent)',
                marginBottom: '20px',
                borderRadius: '2px',
                x: s2Text1X,
              }}
            />
            <motion.p
              style={{
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontFamily: 'var(--font-display)',
                fontWeight: 300,
                color: 'var(--text-primary)',
                lineHeight: 1.15,
                x: s2Text1X,
              }}
            >
              Every great build
            </motion.p>
            <motion.p
              style={{
                fontSize: 'clamp(28px, 4vw, 52px)',
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                lineHeight: 1.15,
                marginTop: '4px',
                x: s2Text2X,
              }}
            >
              starts with a project.
            </motion.p>
            <motion.p
              style={{
                fontSize: '15px',
                fontFamily: 'var(--font-body)',
                fontWeight: 400,
                color: 'var(--text-muted)',
                lineHeight: 1.6,
                marginTop: '20px',
                maxWidth: '380px',
                x: s2Text2X,
              }}
            >
              Organize your vision. Track progress with clarity. Forge products that matter.
            </motion.p>
          </div>

          <motion.div style={{ flex: 1, maxWidth: '400px', x: s2CardX, perspective: 800 }}>
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--accent)',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 0 60px var(--accent-glow), 0 20px 40px rgba(0,0,0,0.3)',
              }}
            >
              <div style={{
                width: '100%', height: '4px',
                background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
              }} />
              <div style={{ padding: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '10px',
                    background: 'var(--accent-glow)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: '18px',
                  }}>🚀</div>
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--text-primary)' }}>Apollo Mission</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Created today</p>
                  </div>
                </div>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.5 }}>
                  A next-gen product launch requiring cross-team coordination and iterative delivery.
                </p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {[
                    { label: 'Tasks', value: '12', color: 'var(--accent)' },
                    { label: 'Done', value: '5', color: 'var(--success)' },
                    { label: 'Overdue', value: '2', color: 'var(--danger)' },
                  ].map((stat) => (
                    <div key={stat.label} style={{
                      flex: 1, background: 'var(--surface2)', borderRadius: '10px',
                      padding: '12px', textAlign: 'center',
                    }}>
                      <div style={{ fontSize: '20px', fontWeight: 700, color: stat.color, fontFamily: 'var(--font-display)' }}>{stat.value}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ═══ SCENE 3: Tasks Cascade ═══ */}
        <motion.div
          className="scroll-scene"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 6%',
            gap: '40px',
            opacity: s3Opacity,
          }}
        >
          <div style={{ flex: 1, maxWidth: '380px' }}>
            <motion.div style={{
              width: '40px', height: '3px',
              background: 'var(--accent2)',
              marginBottom: '20px', borderRadius: '2px', x: s3Text1X,
            }} />
            <motion.p style={{
              fontSize: 'clamp(28px, 4vw, 52px)',
              fontFamily: 'var(--font-display)', fontWeight: 800,
              color: 'var(--text-primary)', lineHeight: 1.15, x: s3Text1X,
            }}>
              Break it down.
            </motion.p>
            <motion.p style={{
              fontSize: 'clamp(16px, 2vw, 24px)',
              fontFamily: 'var(--font-display)', fontWeight: 300,
              color: 'var(--text-muted)', lineHeight: 1.3, marginTop: '10px', x: s3Text2X,
            }}>
              Every task. Every deadline.
            </motion.p>
            <motion.p style={{
              fontSize: '15px', fontFamily: 'var(--font-body)', fontWeight: 400,
              color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '16px',
              maxWidth: '340px', x: s3Text2X,
            }}>
              Decompose work into actionable tasks with priorities, deadlines, and status tracking.
            </motion.p>
          </div>

          <div style={{ flex: 1, maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {mockTasks.map((task, i) => {
              const dotColor = task.priority === 'HIGH' ? '#EF4444' : task.priority === 'MEDIUM' ? '#F59E0B' : '#64748B';
              return (
                <motion.div
                  key={task.title}
                  className="scroll-scene"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    padding: '18px 20px',
                    x: taskXValues[i],
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <span
                      className="pulse-dot"
                      style={{
                        width: 8, height: 8, borderRadius: '50%',
                        background: dotColor, display: 'inline-block', flexShrink: 0,
                      }}
                    />
                    <span style={{
                      fontFamily: 'var(--font-display)', fontWeight: 700,
                      fontSize: '15px', color: 'var(--text-primary)', flex: 1,
                    }}>
                      {task.title}
                    </span>
                    <span style={{
                      fontSize: '11px', fontWeight: 500,
                      padding: '3px 10px', borderRadius: '20px',
                      background: dotColor + '22', color: dotColor, textTransform: 'uppercase',
                    }}>
                      {task.priority}
                    </span>
                  </div>
                  <div style={{
                    width: '100%', height: '4px',
                    background: 'var(--surface2)', borderRadius: '2px', overflow: 'hidden',
                  }}>
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: task.progress }}
                      transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.5 + i * 0.2 }}
                      style={{ height: '100%', background: dotColor, borderRadius: '2px' }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* ═══ SCENE 4: Priority Impact ═══ */}
        {priorityData.map((pw) => (
          <motion.div
            key={pw.text}
            className="scroll-scene"
            style={{
              position: 'absolute',
              fontSize: 'clamp(60px, 10vw, 130px)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              color: pw.color,
              x: pw.x,
              opacity: pw.opacity,
              letterSpacing: '-0.02em',
              textShadow: `0 0 60px ${pw.color}44`,
              top: pw.top,
              left: '50%',
              translateX: '-50%',
            }}
          >
            {pw.text}
          </motion.div>
        ))}

        <motion.p
          style={{
            position: 'absolute',
            bottom: '12%',
            fontSize: 'clamp(14px, 2vw, 22px)',
            fontFamily: 'var(--font-body)',
            fontWeight: 400,
            color: 'var(--text-muted)',
            opacity: s4TaglineOpacity,
            letterSpacing: '0.03em',
          }}
        >
          Know what matters. Ship what counts.
        </motion.p>

        {/* ═══ SCENE 5: CTA ═══ */}
        <motion.div
          className="scroll-scene"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '28px',
          }}
        >
          <motion.div
            style={{
              opacity: s5TitleOpacity,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div style={{
              width: '50px', height: '3px',
              background: 'var(--accent)', borderRadius: '2px',
            }} />
            <h2 style={{
              fontSize: 'clamp(36px, 6vw, 80px)',
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              textAlign: 'center',
              textShadow: '0 0 80px var(--accent-glow)',
            }}>
              Ready to forge?
            </h2>
            <p style={{
              fontSize: '16px', color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)', maxWidth: '400px',
              textAlign: 'center', lineHeight: 1.5,
            }}>
              Stop planning. Start building. Your projects deserve better than spreadsheets.
            </p>
          </motion.div>

          <motion.div
            style={{
              opacity: s5ButtonOpacity,
              y: s5ButtonY,
              position: 'relative',
            }}
            onMouseMove={handleBtnMouseMove}
            onMouseLeave={handleBtnMouseLeave}
          >
            <motion.div
              animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                inset: '-6px',
                border: '2px solid var(--accent)',
                borderRadius: '8px',
                pointerEvents: 'none',
                willChange: 'transform, opacity',
              }}
            />
            <motion.button
              style={{
                x: springBtnX,
                y: springBtnY,
                background: 'var(--accent)',
                color: '#000',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '18px',
                padding: '18px 48px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                zIndex: 1,
                boxShadow: '0 0 40px var(--accent-glow)',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleEnter}
            >
              Enter the Forge →
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
