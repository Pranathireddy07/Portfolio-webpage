import { useEffect, useRef, useState } from 'react'

/* ── Intersection observer hook ───────────── */
function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

/* ── Skill data ────────────────────────────── */
const SKILL_GROUPS = [
  {
    icon: '🎨',
    title: 'Frontend',
    color: 'green',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Bootstrap 5', 'React', 'Responsive Design'],
  },
  {
    icon: '⚙️',
    title: 'Backend',
    color: 'cyan',
    skills: ['Java', 'JSP', 'Servlets', 'Java EE', 'REST APIs'],
  },
  {
    icon: '🗃️',
    title: 'Database & APIs',
    color: 'yellow',
    skills: ['SQL', 'JDBC', 'Swagger UI', 'API Testing', 'CRUD Operations'],
  },
  {
    icon: '🛠️',
    title: 'Tools & Workflow',
    color: 'purple',
    skills: ['Git', 'GitHub', 'VS Code', 'Maven', 'IntelliJ IDEA'],
  },
]

export default function Skills() {
  const [ref, inView] = useInView()

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="container">
        {/* Header */}
        <div className={`reveal${inView ? ' visible' : ''}`}>
          <p className="section-label">02 / skills</p>
          <h2 className="section-title">
            Tech <span className="accent">Stack</span>
          </h2>
          <p className="section-desc">
            Tools and technologies I use to bring ideas from concept to deployment.
          </p>
        </div>

        {/* Terminal command strip */}
        <div
          className={`reveal delay-1${inView ? ' visible' : ''}`}
          style={{
            marginTop: 32,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '12px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontSize: '0.8rem',
            overflowX: 'auto',
          }}
        >
          <span style={{ color: 'var(--accent)' }}>~$</span>
          <span style={{ color: 'var(--cyan)' }}>grep</span>
          <span style={{ color: 'var(--yellow)' }}>&nbsp;-r</span>
          <span style={{ color: 'var(--text)' }}>&nbsp;"skills"</span>
          <span style={{ color: 'var(--text-muted)' }}>&nbsp;./pranathi</span>
          <span style={{ color: 'var(--text-dim)' }}>&nbsp;# scanning all categories...</span>
        </div>

        {/* Skill cards grid */}
        <div className="skills-grid">
          {SKILL_GROUPS.map((group, gi) => (
            <div
              key={group.title}
              className={`skill-card reveal delay-${gi + 2}${inView ? ' visible' : ''}`}
            >
              <div className="skill-card-header">
                <span className="skill-card-icon">{group.icon}</span>
                <span className="skill-card-title">{group.title}</span>
                <span style={{
                  marginLeft: 'auto',
                  fontSize: '0.68rem',
                  color: 'var(--text-dim)',
                }}>
                  {group.skills.length} items
                </span>
              </div>
              <div className="skill-card-body">
                <div className="skill-tag-list">
                  {group.skills.map(skill => (
                    <span key={skill} className={`skill-tag ${group.color}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom terminal line */}
        <div
          className={`reveal delay-6${inView ? ' visible' : ''}`}
          style={{
            marginTop: 24,
            fontSize: '0.75rem',
            color: 'var(--text-dim)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ color: 'var(--accent)' }}>✓</span>
          <span>All systems nominal — continuously learning new technologies</span>
        </div>
      </div>
    </section>
  )
}
