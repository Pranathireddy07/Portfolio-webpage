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

/* ── Contact links data ──────────────────────── */
// ⚠️  Replace the placeholder values below with your real details before deploying
const CONTACT_LINKS = [
  {
    icon: '✉',
    label: 'Email',
    value: 'pranathireddy07@gmail.com',       // ← update
    href: 'mailto:pranathireddy07@gmail.com',
  },
  {
    icon: '⌥',
    label: 'GitHub',
    value: 'github.com/Pranathireddy07',
    href: 'https://github.com/Pranathireddy07',
  },
  {
    icon: '🔗',
    label: 'LinkedIn',
    value: 'linkedin.com/in/pranathireddy07',   // ← update with real slug
    href: 'https://www.linkedin.com/in/pranathireddy07/',
  },
]

/* ── Terminal output lines ───────────────────── */
const TERMINAL_CONTACT = [
  { prompt: '~$', cmd: 'contact', flag: '--open-to', val: '"full-time | internship"' },
  { out: 'Status: actively looking for opportunities', color: 'green' },
  { empty: true },
  { prompt: '~$', cmd: 'location', flag: '--current' },
  { out: 'Hyderabad, Telangana, India 📍', color: 'cyan' },
  { empty: true },
  { prompt: '~$', cmd: 'response', flag: '--time' },
  { out: 'Usually within 24 hours ⚡', color: 'yellow' },
  { empty: true },
  { prompt: '~$', cmd: 'echo', val: '"Let\'s build something great."' },
  { out: "Let's build something great. 🚀", color: 'purple' },
]

export default function Contact() {
  const [ref, inView] = useInView()

  return (
    <section className="section contact-section" id="contact" ref={ref}>
      <div className="container">
        <div className="contact-inner">

          {/* Left: heading + links */}
          <div>
            <div className={`reveal${inView ? ' visible' : ''}`}>
              <p className="section-label">04 / contact</p>
              <h2 className="section-title">
                Let's <span className="accent">Connect</span>
              </h2>
              <p className="section-desc">
                I'm currently open to frontend and full-stack opportunities.
                If you have an exciting role or project, I'd love to hear from you.
              </p>
            </div>

            <div
              className={`contact-links reveal delay-1${inView ? ' visible' : ''}`}
              role="list"
            >
              {CONTACT_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="contact-link-item"
                  aria-label={`${link.label}: ${link.value}`}
                  role="listitem"
                >
                  <span className="contact-link-icon" aria-hidden="true">{link.icon}</span>
                  <div>
                    <span className="contact-link-label">{link.label}</span>
                    <span className="contact-link-value">{link.value}</span>
                  </div>
                  <span className="contact-link-arrow" aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: terminal + availability */}
          <div className={`reveal delay-2${inView ? ' visible' : ''}`}>
            <div className="contact-availability" aria-label="Availability status">
              <span className="avail-dot" aria-hidden="true" />
              Available for new opportunities
            </div>

            <div className="terminal-window contact-terminal">
              <div className="terminal-bar">
                <span className="t-dot red"    aria-hidden="true" />
                <span className="t-dot yellow" aria-hidden="true" />
                <span className="t-dot green"  aria-hidden="true" />
                <span className="terminal-bar-title">pranathi@dev ~ status</span>
              </div>
              <div className="terminal-body" aria-label="Current status terminal output">
                {TERMINAL_CONTACT.map((line, i) => {
                  if (line.empty) return <div key={i} className="t-empty" />
                  if (line.out)   return (
                    <div key={i} className={`t-out ${line.color || ''}`}>
                      {line.out}
                    </div>
                  )
                  return (
                    <div key={i} className="t-line">
                      <span className="t-prompt">{line.prompt}</span>
                      <span className="t-cmd">&nbsp;{line.cmd}</span>
                      {line.flag && <span className="t-flag">&nbsp;{line.flag}</span>}
                      {line.val  && <span className="t-val">&nbsp;{line.val}</span>}
                    </div>
                  )
                })}
                <div className="t-line" style={{ marginTop: 8 }}>
                  <span className="t-prompt">~$</span>
                  <span className="t-cursor" aria-label="blinking cursor" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
