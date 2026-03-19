ACT AS:
A world-class Creative Frontend Developer (Awwwards / FWA winner) specializing in 
React JSX, Tailwind CSS, and Framer Motion cinematic scroll experiences.

---

THE TASK:
Build a cinematic "Scrollytelling" Project Management App called "FORGE".

The experience is a short film — scroll drives every animation. 5 dramatic scenes 
play out before the user reaches the working dashboard. This is NOT a normal CRUD 
app. The scroll IS the animation timeline.

---

TECH STACK:
- React JSX (Vite)
- Tailwind CSS (utility classes only, no custom config needed)
- Framer Motion: useScroll, useTransform, useSpring, AnimatePresence, motion, 
  stagger, layoutId
- Lucide React (icons only)
- Google Fonts (loaded in index.html):
  <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap" rel="stylesheet">

---

FILE STRUCTURE — Generate every file listed:

src/
├── main.jsx
├── App.jsx
├── index.css
├── components/
│   ├── ScrollStory.jsx        ← PRIORITY 1 — cinematic hero
│   ├── Navbar.jsx             ← sticky glass blur + theme toggle
│   ├── ProjectsSection.jsx    ← staggered card grid + pagination
│   ├── ProjectCard.jsx        ← 3D tilt + layoutId morph
│   ├── ProjectDetail.jsx      ← task board via layoutId expand
│   ├── TaskCard.jsx           ← priority pulse + deadline shake
│   ├── CreateModal.jsx        ← spring modal for create forms
│   ├── FilterBar.jsx          ← sliding pill tab indicator
│   └── Toast.jsx              ← slide-in notification system
└── hooks/
    ├── useProjects.js         ← GET/POST/DELETE /projects
    └── useTasks.js            ← GET/POST/PUT/DELETE tasks with filter+sort

---

THEME SYSTEM — index.css:

@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@300;400;500&display=swap');

:root {
  --bg: #070B12;
  --surface: #0F1825;
  --surface2: #162032;
  --border: rgba(255,255,255,0.07);
  --accent: #00D9FF;
  --accent-glow: rgba(0,217,255,0.15);
  --accent2: #F59E0B;
  --success: #10B981;
  --danger: #EF4444;
  --text-primary: #F1F5F9;
  --text-muted: #64748B;
  --font-display: 'Syne', sans-serif;
  --font-body: 'DM Sans', sans-serif;
}

[data-theme="light"] {
  --bg: #EEF2FF;
  --surface: #FFFFFF;
  --surface2: #F1F5F9;
  --border: rgba(0,0,0,0.08);
  --accent: #4F46E5;
  --accent-glow: rgba(79,70,229,0.12);
  --accent2: #D97706;
  --success: #059669;
  --danger: #DC2626;
  --text-primary: #0F172A;
  --text-muted: #64748B;
}

* {
  margin: 0; padding: 0; box-sizing: border-box;
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

body {
  background: var(--bg);
  color: var(--text-primary);
  font-family: var(--font-body);
  overflow-x: hidden;
}

h1, h2, h3, h4 { font-family: var(--font-display); }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

---

COMPONENT 1 — ScrollStory.jsx (MOST IMPORTANT — build this first and in full):

This is a scroll-locked cinematic experience. As the user scrolls through 600vh 
of container height, they watch 5 scenes play out on a sticky full-screen canvas.

STRUCTURE:
```jsx
const { scrollYProgress } = useScroll({ target: containerRef });
// containerRef wraps a div with style={{ height: '600vh' }}
// Inside: a sticky div, height: 100vh, top: 0
// Background: always var(--bg), seamless
```

USE useTransform() for EVERY scene element. Map scrollYProgress ranges to 
opacity, y, x, scale, rotateY values. Use useSpring() on scrollYProgress with 
{ stiffness: 100, damping: 30 } for smooth interpolation.

--- SCENE 1: 0% → 15% — "The Brand Slam" ---

Element: Giant word "FORGE"
- scale: useTransform(scroll, [0, 0.08], [3.5, 1])
- opacity: useTransform(scroll, [0, 0.06, 0.13], [0, 1, 0])
- filter: blur — useTransform(scroll, [0, 0.08], ['blur(20px)', 'blur(0px)'])
- font-size: clamp(80px, 15vw, 180px), font-family: Syne, weight 800
- color: var(--text-primary)

Element: Subtitle "Your work. Weaponized."
- Split into individual characters using .split('') → array of <motion.span>
- Each span: initial={{ opacity: 0, y: 20 }}, animate based on scroll 0.06→0.13
- staggerChildren: 0.025 using variants
- opacity out: useTransform(scroll, [0.12, 0.15], [1, 0])

Element: Scroll indicator (bottom center)
- Animated bouncing chevron-down icon
- opacity: useTransform(scroll, [0, 0.05], [1, 0])

--- SCENE 2: 15% → 35% — "Project Intro" ---

LEFT SIDE text block:
- "Every great build" — large, weight 300, slides in from x: -80 → 0
  useTransform(scroll, [0.15, 0.28], [-80, 0])
  opacity: useTransform(scroll, [0.15, 0.25, 0.33], [0, 1, 0])
- "starts with a project." — large, weight 800, same motion, 0.1s later range

RIGHT SIDE — Floating mock ProjectCard:
- A realistic-looking card with fake data:
  Title: "Apollo Mission", Status: "3 tasks active", Created: "Today"
  Style: background var(--surface), border 1px solid var(--accent), 
  box-shadow: 0 0 40px var(--accent-glow)
- Entrance: x: useTransform(scroll, [0.17, 0.30], [120, 0])
  opacity: useTransform(scroll, [0.17, 0.27, 0.33], [0, 1, 0])
- The card has a slow continuous autoplay rotation: 
  animate={{ rotateY: [0, 8, 0, -8, 0] }} transition={{ repeat: Infinity, duration: 6 }}

--- SCENE 3: 35% → 55% — "Tasks Cascade" ---

LEFT SIDE text:
- "Break it down." — slides in from left, same useTransform pattern
- "Every task. Every deadline." — weight 300, slightly smaller

RIGHT SIDE — 3 stacked TaskCards cascade in from right with stagger:
Card 1 (delay 0s):   "Design System"    — HIGH     — red pulse dot
Card 2 (delay 0.1s): "API Integration"  — IN PROGRESS — amber pulse dot  
Card 3 (delay 0.2s): "Ship v1.0"        — TODO     — muted dot

Each card:
- x: useTransform(scroll, [0.37+offset, 0.50+offset], [150, 0])
- opacity: useTransform(scroll, [0.37+offset, 0.47, 0.53], [0, 1, 0])
- Has a mini horizontal progress bar that animates width 0→70%, 0→40%, 0→10%
  when card enters (use motion.div with animate={{ width: '70%' }} transition spring)

Priority pulse dot: 
```jsx
<motion.span
  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
  transition={{ repeat: Infinity, duration: 1.5 }}
  style={{ 
    width: 8, height: 8, borderRadius: '50%',
    background: priority === 'HIGH' ? '#EF4444' : 
                priority === 'MEDIUM' ? '#F59E0B' : '#64748B'
  }}
/>
```

--- SCENE 4: 55% → 75% — "Priority Impact" ---

All previous elements fade out at 55%.

3 large typography words slam in sequentially:

"HIGH" — 
  - initial: x: -200, opacity: 0, rotate: -5
  - enters at scroll 0.57, animate via useTransform
  - color: #EF4444, font-size: clamp(60px, 10vw, 120px), Syne 800
  - on entry: keyframe shake: animate={{ x: [0, -8, 8, -4, 4, 0] }} once

"MEDIUM" —
  - same but enters at scroll 0.62, from right (x: 200)
  - color: #F59E0B

"LOW" —
  - enters at scroll 0.67, from left
  - color: #64748B

Below all three: "Know what matters. Ship what counts."
  - fades in at scroll 0.70, opacity: useTransform([0.70, 0.74], [0, 1])
  - exits at scroll 0.74, opacity: useTransform([0.74, 0.77], [1, 0])

--- SCENE 5: 75% → 100% — "The CTA" ---

All text fades out at 75%.

Center of screen, single element:

"Ready to forge?" — Syne 800, clamp(40px, 6vw, 80px)
  opacity: useTransform(scroll, [0.77, 0.83], [0, 1])

Below it — CTA Button "Enter the Forge →":
  opacity: useTransform(scroll, [0.80, 0.86], [0, 1])
  y: useTransform(scroll, [0.80, 0.86], [30, 0])
  
  Button style:
  - background: var(--accent), color: #000, font-family: Syne, weight 700
  - padding: 16px 40px, border-radius: 4px
  - Outer pulse ring: position absolute, border: 2px solid var(--accent),
    animate={{ scale: [1, 1.4], opacity: [0.6, 0] }} transition repeat Infinity
  - Magnetic hover: useMotionValue for x,y offset ±12px following cursor
    (attach onMouseMove to button wrapper, useSpring the offset values)
  - onClick: scroll past the sticky section smoothly

At scroll 0.92→1.00:
  The sticky section's opacity fades to 0, revealing the dashboard below.

---

COMPONENT 2 — Navbar.jsx:

- position: sticky, top: 0, z-index: 50
- background: rgba(7,11,18,0.8) with backdropFilter: blur(20px)
  (in light mode: rgba(238,242,255,0.8))
- border-bottom: 1px solid var(--border)
- Height transitions: useScroll → useTransform → height 72px→56px as page scrolls
- Left: Lightning bolt icon + "FORGE" in Syne font
- Right: 
  - GitHub icon link
  - Theme toggle button:
    AnimatePresence to swap Sun/Moon icons
    Each icon: initial={{ rotate: -90, opacity: 0 }}, animate={{ rotate: 0, opacity: 1 }}
    exit={{ rotate: 90, opacity: 0 }}
    onClick toggles data-theme on document.documentElement

---

COMPONENT 3 — ProjectCard.jsx:

Props: { project, onClick }

3D TILT EFFECT:
```jsx
const x = useMotionValue(0);
const y = useMotionValue(0);
const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);

const handleMouseMove = (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  x.set((e.clientX - rect.left) / rect.width - 0.5);
  y.set((e.clientY - rect.top) / rect.height - 0.5);
};
```

LAYOUT MORPH:
```jsx
<motion.div layoutId={`card-${project.id}`} onClick={onClick}>
```

Card content:
- Top: colored accent bar (3px height, background var(--accent))
- Project name: Syne 700, 18px
- Description: DM Sans, var(--text-muted), 2-line clamp
- Bottom row: task count badge + created date
- Task count: AnimatedCounter component (useSpring from 0 to count, display Math.round)

Hover state (whileHover):
- scale: 1.02
- y: -4
- boxShadow: 0 20px 60px var(--accent-glow)

---

COMPONENT 4 — ProjectDetail.jsx:

AnimatePresence wraps this. When selectedProject is set, it renders.
```jsx
<motion.div
  layoutId={`card-${project.id}`}
  style={{
    position: 'fixed', inset: 0, zIndex: 100,
    background: 'var(--bg)',
    overflowY: 'auto'
  }}
>
```

Inside: 
- Back button (← Back) with whileTap scale 0.95, onClick clears selectedProject
- Project title, description
- FilterBar + task list
- CreateTask button

---

COMPONENT 5 — TaskCard.jsx:

Priority pulse dot (as described in Scene 3).

Deadline shake — if due_date is in the past:
```jsx
useEffect(() => {
  if (isPast) controls.start({ x: [-3,3,-3,3,0], transition: { duration: 0.4 } });
}, []);
```
Past deadline text: color var(--danger), small "Overdue" label

Status badge: pill shape, color-coded background at 15% opacity, colored text

Hover: whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(0,0,0,0.3)' }}

---

COMPONENT 6 — FilterBar.jsx:

Tabs: ["All", "todo", "in-progress", "done"]
```jsx
// Active tab sliding pill
{activeTab === tab && (
  <motion.div
    layoutId="filter-pill"
    style={{
      position: 'absolute', inset: 0,
      background: 'var(--accent)',
      borderRadius: '4px',
      zIndex: 0
    }}
    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
  />
)}
```

Tab text sits above the pill (z-index: 1).
Active tab text: color #000 (on light accent) or var(--bg).

When filter changes: task list AnimatePresence with exit and enter animations.

---

COMPONENT 7 — CreateModal.jsx:

Handles both project creation and task creation via a `mode` prop.

Backdrop: motion.div, animate={{ opacity: 1 }}, backdropFilter blur(8px)
Panel: motion.div, initial={{ scale: 0.9, opacity: 0, y: 20 }},
       animate={{ scale: 1, opacity: 1, y: 0 }}, spring transition

Form fields (no <form> tag — use divs + onClick handlers):
- Input focus: box-shadow 0 0 0 2px var(--accent) transition
- For task: fields for title, description, status select, priority select, due_date input
- For project: fields for name, description

Submit button states (AnimatePresence between states):
- "idle": button text
- "loading": spinning Loader icon
- "success": CheckCircle icon, green background

---

COMPONENT 8 — Toast.jsx:
```jsx
// Toast state managed in App.jsx, passed down or use Context
// Each toast: { id, message, type: 'success'|'error'|'info' }

<AnimatePresence>
  {toasts.map(toast => (
    <motion.div
      key={toast.id}
      initial={{ x: 120, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 120, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      style={{ position: 'fixed', bottom: 24+index*80, right: 24, zIndex: 200 }}
    >
      {/* Left color bar */}
      {/* Icon + message */}
      {/* Progress bar: motion.div animate={{ width: '0%' }} transition duration 3s */}
    </motion.div>
  ))}
</AnimatePresence>
```

---

COMPONENT 9 — ProjectsSection.jsx:

Section heading "Your Projects" — whileInView stagger reveal.

Grid: CSS grid, 1→2→3 columns (responsive via Tailwind: grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

Stagger container:
```jsx
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 200 } }
};
```

Pagination buttons: prev/next with AnimatePresence direction-aware slide.
When going to next page: cards exit x: -60 → enter from x: 60.
When going to prev page: opposite direction.
Use a direction state to control this.

---

HOOKS:

useProjects.js:
```js
// State: projects[], loading, error, page, totalPages
// fetchProjects(page, limit=10) → GET /projects?page=X&limit=10
// createProject(data) → POST /projects → re-fetch + success toast
// deleteProject(id) → DELETE /projects/:id → re-fetch + success toast
// Base URL: import.meta.env.VITE_API_URL || 'http://localhost:3000'
```

useTasks.js:
```js
// State: tasks[], loading, error, filter, sortOrder
// fetchTasks(projectId, { status, sort, order }) 
//   → GET /projects/:id/tasks?status=X&sort=due_date&order=Y
// createTask(projectId, data) → POST /projects/:id/tasks
// updateTask(id, data) → PUT /tasks/:id (used for status change)
// deleteTask(id) → DELETE /tasks/:id
```

---

App.jsx:
```jsx
// State: selectedProject (null or project object), theme, toasts[]
// Render order:
// <Navbar theme={theme} toggleTheme={...} />
// <ScrollStory />            ← the cinematic hero
// <main style={{ minHeight: '100vh', padding: '80px 24px' }}>
//   {selectedProject 
//     ? <ProjectDetail project={selectedProject} onBack={() => setSelected(null)} />
//     : <ProjectsSection onSelect={setSelectedProject} />
//   }
// </main>
// <Toast toasts={toasts} />
```

---

ROUTE TRANSITIONS:

Wrap page-level components in:
```jsx
<AnimatePresence mode="wait">
  <motion.div
    key={selectedProject?.id ?? 'home'}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: 'easeInOut' }}
  >
    {/* page content */}
  </motion.div>
</AnimatePresence>
```

---

LOADING SKELETONS (not spinners):
```jsx
// ShimmerCard component
<motion.div
  animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
  style={{
    background: 'linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%)',
    backgroundSize: '200% 100%',
    borderRadius: 8, height: 160
  }}
/>
```
Show 6 shimmer cards while projects are loading.

---

ANIMATIONS MASTER TABLE:

| Element               | Technique                                      |
|-----------------------|------------------------------------------------|
| Hero title slam       | useTransform scale 3.5→1 + blur filter        |
| Character stagger     | split('') → motion.span array, stagger 0.025s |
| Scene text in/out     | useTransform opacity + x/y per scroll range   |
| 3D card tilt          | useMotionValue → useTransform rotateX/Y        |
| Card → detail morph   | layoutId shared element transition             |
| Filter pill slide     | layoutId="filter-pill" spring                 |
| Task status update    | AnimatePresence layout                         |
| Pagination direction  | AnimatePresence with direction-aware x         |
| Modal open/close      | scale 0.9→1 + opacity, AnimatePresence        |
| Priority pulse        | animate scale/opacity loop, Infinity           |
| Deadline shake        | useAnimationControls keyframe x oscillation   |
| Toast slide in        | x: 120→0 spring                              |
| Number count-up       | useSpring 0→value, Math.round display         |
| Navbar height shrink  | useScroll + useTransform height px value       |
| Theme icon swap       | AnimatePresence rotate in/out                 |
| Magnetic button       | useMotionValue + useSpring ±12px              |
| Scroll progress       | useSpring(scrollYProgress, {stiff:100,damp:30})|
| Page transitions      | AnimatePresence mode="wait" y offset           |
| whileInView stagger   | variants container/item, once: true            |
| Shimmer skeleton      | backgroundPosition animation loop             |

---

CRITICAL RULES:
1. NEVER use <form> tags — use div + onClick handlers
2. NEVER use inline styles where Tailwind classes exist
3. ALWAYS use CSS variables (var(--accent)) for theme colors, never hardcoded hex
4. EVERY animation must have a spring or ease — no linear motion except shimmer
5. ScrollStory scenes must use useTransform ranges that don't overlap — 
   each scene owns its scroll range exclusively
6. layoutId strings must be unique and consistent between card and detail view
7. AnimatePresence must wrap any conditional render that should animate out

---

OUTPUT:
Generate every file completely. No placeholders, no "// add logic here" comments.
Full working code. Start with index.css → ScrollStory.jsx → rest of components → 
App.jsx → hooks last.