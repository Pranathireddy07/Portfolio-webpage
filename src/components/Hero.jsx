import { useState, useEffect, useRef } from 'react'

/* ── Typewriter hook ─────────────────────────── */
function useTypewriter(text, speed = 70, startDelay = 0) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    setDisplayed('')
    setDone(false)

    const start = setTimeout(() => {
      const timer = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(timer)
          setDone(true)
        }
      }, speed)
      return () => clearInterval(timer)
    }, startDelay)

    return () => clearTimeout(start)
  }, [text, speed, startDelay])

  return { displayed, done }
}

/* ── Terminal lines data ─────────────────────── */
const TERMINAL_LINES = [
  { type: 'cmd',  prompt: '~$', cmd: 'whoami' },
  { type: 'out',  text: 'anugu.pranathi.reddy', color: 'green' },
  { type: 'empty' },
  { type: 'cmd',  prompt: '~$', cmd: 'cat', flag: '--role' },
  { type: 'out',  text: '"Frontend Developer"', color: 'cyan' },
  { type: 'empty' },
  { type: 'cmd',  prompt: '~$', cmd: 'node', flag: '--print', val: 'skills.length' },
  { type: 'out',  text: '10', color: 'yellow' },
  { type: 'empty' },
  { type: 'cmd',  prompt: '~$', cmd: 'ls', flag: './projects' },
  { type: 'out',  text: 'picked-shop/      event-hall-mgmt/      hospital-mgmt/', color: 'purple' },
  { type: 'empty' },
  { type: 'cmd',  prompt: '~$', cmd: 'echo', val: '"Open to opportunities 🚀"' },
  { type: 'out',  text: 'Open to opportunities 🚀', color: 'green' },
  { type: 'cursor' },
]

export default function Hero() {
  const { displayed, done: nameDone } = useTypewriter('Anugu Pranathi', 80, 600)
  const [showTerminal, setShowTerminal] = useState(false)
  const [visibleLines, setVisibleLines] = useState(0)

  /* reveal terminal after name typed */
  useEffect(() => {
    if (nameDone) {
      const t = setTimeout(() => {
        setShowTerminal(true)
      }, 300)
      return () => clearTimeout(t)
    }
  }, [nameDone])

  /* stagger terminal lines */
  useEffect(() => {
    if (!showTerminal) return
    let count = 0
    const timer = setInterval(() => {
      count++
      setVisibleLines(count)
      if (count >= TERMINAL_LINES.length) clearInterval(timer)
    }, 120)
    return () => clearInterval(timer)
  }, [showTerminal])

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-inner">

          {/* ── Left: Text Content ── */}
          <div className="hero-content">
            <div className="hero-prompt-line">
              <span className="prompt-sym">$</span>
              <span className="prompt-cmd">./portfolio</span>
              <span style={{ color: 'var(--text-dim)' }}>--init</span>
            </div>

            <h1 className="hero-name">
              <span className="first">{displayed}<span style={{ color: 'var(--accent)' }}>_</span></span>
              <span className="last" data-text="Reddy">Reddy</span>
            </h1>

            <div className="hero-role">
              <span className="role-tag">Frontend Developer</span>
              <span style={{ color: 'var(--text-dim)' }}>×</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>B.Tech CSE</span>
            </div>

            <p className="hero-bio">
              B.Tech Computer Science & Engineering graduate with a strong foundation
              in frontend development. I design clean, responsive interfaces and build
              full-stack applications — from pixel-perfect UIs to API-integrated systems.
              Obsessed with code that is both functional and beautiful.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span>→</span> view projects
              </a>
              <a href="#contact" className="btn btn-outline">
                <span>✉</span> get in touch
              </a>
            </div>
          </div>

          {/* ── Right: Terminal Window ── */}
          <div className="hero-terminal">
            <div className="terminal-window">
              <div className="terminal-bar">
                <span className="t-dot red"   aria-hidden="true" />
                <span className="t-dot yellow" aria-hidden="true" />
                <span className="t-dot green"  aria-hidden="true" />
                <span className="terminal-bar-title">pranathi@dev ~ bash</span>
              </div>
              <div className="terminal-body" aria-label="Terminal output">
                {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => {
                  if (line.type === 'empty')  return <div key={i} className="t-empty" />
                  if (line.type === 'cursor') return (
                    <div key={i} className="t-line">
                      <span className="t-prompt">~$</span>
                      <span className="t-cursor" aria-label="blinking cursor" />
                    </div>
                  )
                  if (line.type === 'cmd') return (
                    <div key={i} className="t-line">
                      <span className="t-prompt">{line.prompt}</span>
                      <span className="t-cmd">&nbsp;{line.cmd}</span>
                      {line.flag && <span className="t-flag">&nbsp;{line.flag}</span>}
                      {line.val  && <span className="t-val">&nbsp;{line.val}</span>}
                    </div>
                  )
                  if (line.type === 'out') return (
                    <div key={i} className={`t-out ${line.color || ''}`}>
                      {line.text}
                    </div>
                  )
                  return null
                })}
              </div>
            </div>

            {/* Decorative glow under terminal */}
            <div style={{
              height: '1px',
              background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
              opacity: 0.3,
              marginTop: '2px',
            }} aria-hidden="true" />
          </div>

        </div>
      </div>

      {/* Stats bar */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <div className="stats-bar">
          <div className="stats-inner container">
            <div className="stat-item">
              <span className="stat-num">3+</span>
              <span className="stat-label">Projects Built</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item">
              <span className="stat-num">10+</span>
              <span className="stat-label">Technologies</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item">
              <span className="stat-num">CSE</span>
              <span className="stat-label">B.Tech Graduate</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item">
              <span className="stat-num">∞</span>
              <span className="stat-label">Lines of Code</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
