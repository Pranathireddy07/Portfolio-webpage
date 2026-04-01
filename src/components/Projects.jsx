import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.1) {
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

/* ── Project data ──────────────────────────────────────────── */
const PROJECTS = [
  {
    id: '01',
    filename: 'picked-shop.jsx',
    name: 'Picked Shop',
    subtitle: 'Fresh Vegetables E-Commerce',
    featured: true,
    badge: '⭐ Featured Project',
    description:
      'Built a responsive vegetables e-commerce interface with a mobile-first approach, clear ' +
      'category navigation, and well-structured product cards. Implemented semantic HTML5, ' +
      'modern CSS layout techniques, and Bootstrap 5 components to ensure clean UI consistency, ' +
      'fast loading, and smooth browsing across desktop and mobile devices.',
    tech: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'Responsive Design'],
    github: 'https://github.com/Pranathireddy07/vegetable-website/tree/main',
    live: 'https://vegetable-website-delta.vercel.app/',
    liveLabel: null,
  },
  {
    id: '02',
    filename: 'event-hall-mgmt.java',
    name: 'Event Hall Management System',
    subtitle: 'Full-Stack Booking Platform',
    featured: false,
    badge: null,
    description:
      'Developed a full-stack event hall reservation platform using Java EE, JSP, Servlets, and SQL. ' +
      'Implemented booking workflows, availability tracking, and an admin-focused dashboard to manage ' +
      'event schedules and customer records. Designed the system with modular request handling and a ' +
      'database-backed architecture for maintainability and future feature expansion.',
    tech: ['Java', 'JSP', 'Servlets', 'Java EE', 'SQL', 'JDBC', 'HTML/CSS'],
    github: 'https://github.com/Pranathireddy07/event_hall_jsp',
    live: null,
    liveLabel: null,
  },
  {
    id: '03',
    filename: 'hospital-mgmt.java',
    name: 'Hospital Management System',
    subtitle: 'API-Driven Healthcare Dashboard',
    featured: false,
    badge: null,
    description:
      'Built a hospital management system focused on patient and doctor administration, appointment ' +
      'tracking, and dashboard-based operational visibility. Exposed and documented REST APIs using ' +
      'Swagger UI to support interactive CRUD operations for patient and doctor data. Structured the ' +
      'project to reflect real-world healthcare workflows and API-driven backend integration.',
    tech: ['Java', 'JSP', 'REST APIs', 'Swagger UI', 'SQL', 'JDBC', 'HTML/CSS'],
    github: 'https://github.com/Pranathireddy07/HotelManagementSystem-Project',
    live: null,
    liveLabel: null,
  },
]

/* ── Single Project Card ───────────────────────────────────── */
function ProjectCard({ project, delay, inView }) {
  return (
    <article
      className={`project-card${project.featured ? ' featured' : ''} reveal delay-${delay}${inView ? ' visible' : ''}`}
      aria-label={`Project: ${project.name}`}
    >
      {/* Title bar */}
      <div className="project-card-bar">
        <div className="project-card-dots" aria-hidden="true">
          <span style={{ background: '#ff5f56' }} />
          <span style={{ background: '#ffbd2d' }} />
          <span style={{ background: '#27c93f' }} />
        </div>
        <span className="project-card-filename">{project.filename}</span>
      </div>

      {/* Body */}
      <div className="project-card-body">
        {project.badge && (
          <div className="project-featured-badge">
            {project.badge}
          </div>
        )}

        <p className="project-index">// project {project.id}</p>

        <h3 className="project-name">{project.name}</h3>

        <p className="project-desc">{project.description}</p>

        {/* Tech stack */}
        <div className="project-tech-stack" aria-label="Technologies used">
          {project.tech.map(t => (
            <span key={t} className="tech-badge">{t}</span>
          ))}
        </div>

        {/* Links */}
        <div className="project-links">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
              aria-label={`View ${project.name} on GitHub`}
            >
              <span>⌥</span> GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link secondary"
              aria-label={`View ${project.name} live demo`}
            >
              <span>↗</span> {project.liveLabel}
            </a>
          )}
          {!project.github && !project.live && (
            <span
              className="project-link secondary"
              style={{ opacity: 0.5, cursor: 'default' }}
              aria-label="No external link available"
            >
              🔒 private
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

/* ── Section ───────────────────────────────────────────────── */
export default function Projects() {
  const [ref, inView] = useInView()

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="container">
        {/* Header */}
        <div className={`reveal${inView ? ' visible' : ''}`}>
          <p className="section-label">03 / projects</p>
          <h2 className="section-title">
            What I've <span className="accent">Built</span>
          </h2>
          <p className="section-desc">
            A selection of projects spanning frontend interfaces to full-stack applications
            with real-world backend integration.
          </p>
        </div>

        {/* Command strip */}
        <div
          className={`reveal delay-1${inView ? ' visible' : ''}`}
          style={{
            marginTop: 32,
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '12px 18px',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            overflowX: 'auto',
          }}
        >
          <span style={{ color: 'var(--accent)' }}>~$</span>
          <span style={{ color: 'var(--cyan)' }}>ls</span>
          <span style={{ color: 'var(--yellow)' }}>&nbsp;-la</span>
          <span style={{ color: 'var(--text-muted)' }}>&nbsp;./projects</span>
          <span style={{ color: 'var(--text-dim)' }}>&nbsp;| total 3 entries</span>
        </div>

        {/* Project cards */}
        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={i + 2}
              inView={inView}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <div
          className={`reveal delay-5${inView ? ' visible' : ''}`}
          style={{ textAlign: 'center', marginTop: 40 }}
        >
          <a
            href="https://github.com/Pranathireddy07"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            aria-label="View all projects on GitHub"
          >
            ⌥ view all on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
