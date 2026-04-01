export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <p className="footer-copy">
            <span style={{ color: 'var(--text-dim)' }}>// </span>
            designed &amp; built by{' '}
            <span className="accent">Anugu Pranathi Reddy</span>
            {' '}— {year}
          </p>

          <nav className="footer-socials" aria-label="Social links">
            <a
              href="https://github.com/Pranathireddy07"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub profile"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/pranathi-reddy"  /* ← update slug */
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn profile"
            >
              LinkedIn
            </a>
            <a
              href="mailto:pranathireddy07@gmail.com"  /* ← update */
              className="footer-social-link"
              aria-label="Send email"
            >
              Email
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
