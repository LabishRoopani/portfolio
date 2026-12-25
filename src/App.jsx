import React, { useEffect, useState } from 'react'
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from './data/portfolioData'
import { Icon } from './components/Icons'
import ProjectModal from './components/ProjectModal'
import GitHubSection from './components/GitHubSection'
import './App.css'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const SKILL_GROUPS = [
  { title: 'Languages', items: 'Python, Dart, Java, C++, JavaScript, C#' },
  { title: 'Frameworks', items: 'Flutter, React, React Native' },
  { title: 'AI & Computer Vision', items: 'OpenCV, MediaPipe, Prompt Engineering, NLP, AI API Integration' },
  { title: 'Databases', items: 'Firebase Realtime DB, Cloud Firestore, MySQL, PostgreSQL' },
  { title: 'Tools & Platforms', items: 'Git, GitHub, Vite, VS Code, Android Studio, Vercel, Unity' },
]

function previewImage(project, position) {
  const index = project.preview?.[position] ?? position
  return '/previews' + project.screenshots[index].replace(/\.png$/, '.webp')
}

export default function App() {
  const background = React.useRef(null)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio_theme') || 'light'
    } catch {
      return 'light'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    function closeMenu(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.querySelector('.menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', closeMenu)
    return () => window.removeEventListener('keydown', closeMenu)
  }, [menuOpen])
  const [scrolled, setScrolled] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeCert, setActiveCert] = useState(null)

  useEffect(() => {
    const page = background.current
    if (!selectedProject && !activeCert) return
    page.inert = true
    return () => { page.inert = false }
  }, [selectedProject, activeCert])

  const [form, setForm] = useState({ name: '', email: '', message: '', _gotcha: '' })
  const [formError, setFormError] = useState('')
  const [formStatus, setFormStatus] = useState('idle')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio_theme', theme)
    } catch {
      // ignore
    }
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!activeCert) return
    const prevFocus = document.activeElement
    const closeBtn = document.getElementById('cert-close-btn')
    closeBtn?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveCert(null)
      } else if (e.key === 'Tab') {
        e.preventDefault()
        closeBtn?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      if (prevFocus && typeof prevFocus.focus === 'function') queueMicrotask(() => prevFocus.focus())
    }
  }, [activeCert])

  const featuredProjects = PROJECTS.filter(project => project.thumbnail)
  const displayedProjects = showAllProjects ? PROJECTS : featuredProjects

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    if (formStatus === 'sending' || formStatus === 'sent') return
    setFormStatus('idle')
    setFormError('')
    if (form._gotcha) return

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError('Please enter a valid email address.')
      return
    }

    setFormStatus('sending')
    try {
      const res = await fetch('https://formspree.io/f/xreddbdl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      })
      if (res.ok) {
        setFormStatus('sent')
        setForm({ name: '', email: '', message: '', _gotcha: '' })
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  return (
    <div className="app-shell">
      <div ref={background}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#hero" className="brand">
            <img src="/brand.webp" alt="LR logo" className="brand-logo" width="28" height="28" />
            <span>Labish Roopani</span>
          </a>

          <div className="nav-right">
            <nav aria-label="Primary Navigation">
              <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              className="theme-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={16} />
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              <Icon name={menuOpen ? 'x' : 'menu'} size={18} />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="hero" id="hero">
          <div className="container hero-grid">
            <div>
              <h1 className="hero-name">Labish Roopani</h1>
              <p className="hero-role">Software Developer &amp; Co-Founder at ClusterCrew</p>
              <p className="hero-intro">
                I build Flutter apps and Python tools for everyday tasks, from tracking tailoring orders to updating spreadsheets in plain English.
              </p>

              <div className="hero-actions">
                <a href="#work" className="btn btn-primary">
                  View My Work
                </a>
                <a href={PROFILE.resumeUrl} download="Labish_Roopani_CV.pdf" className="btn btn-outline">
                  Download Resume
                </a>
              </div>

              <div className="hero-links">
                <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <a href={`mailto:${PROFILE.email}`}>Email</a>
              </div>
            </div>

            <div className="hero-photo-wrap">
              <img
                src="/portrait.webp" fetchPriority="high"
                alt="Labish Roopani"
                className="hero-photo"
                width="280"
                height="280"
              />
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="container">
            <h2 id="about-heading" className="section-title">
              About
            </h2>
            <div className="about-prose">
              <p>
                I&apos;m a Computer Science student at Sukkur IBA University (2023 – Present) with
                a focus on Python, Flutter, and applied AI. I started by writing desktop automation
                scripts and computer vision tools, and expanded into cross-platform mobile
                applications backed by Firebase and SQL databases.
              </p>
              <p>
                I also work with freelance clients. At ClusterCrew, I help small businesses turn their day-to-day processes into mobile and web applications.
              </p>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section className="section" id="work" aria-labelledby="work-heading">
          <div className="container">
            <h2 id="work-heading" className="section-title">
              Selected Work
            </h2>

            <div className="work-list">
              {displayedProjects.map((project) => (
                <article className={project.thumbnail ? 'work-item' : 'work-item text-only'} key={project.id}>
                  {project.thumbnail && (
                  <button
                    type="button"
                    className="work-thumb"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View ${project.title} case study`}
                  >
                    {project.screenshots && project.screenshots.length >= 2 ? (
                      <div className="work-thumb-pair">
                        <img src={previewImage(project, 0)} alt={`${project.title} preview 1`} loading="lazy" />
                        <img src={previewImage(project, 1)} alt={`${project.title} preview 2`} loading="lazy" />
                      </div>
                    ) : (
                      <img src={project.thumbnail} alt={project.title} loading="lazy" />

                    )}
                  </button>
                  )}

                  <div className="work-info">
                    <h3>{project.title}</h3>
                    <p className="work-role">{project.category}</p>
                    <p className="work-desc">{project.shortDesc}</p>
                    <p className="work-tech">{project.tech.join(' · ')}</p>
                    <div className="work-links">
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => setSelectedProject(project)}
                      >
                        Read Case Study
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-link"
                        >
                          Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {PROJECTS.length > featuredProjects.length && (
              <div className="more-work-toggle">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setShowAllProjects((s) => !s)}
                >
                  {showAllProjects ? 'Show Selected Work Only' : `View All Projects (${PROJECTS.length})`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience" aria-labelledby="exp-heading">
          <div className="container">
            <h2 id="exp-heading" className="section-title">
              Experience
            </h2>

            <div className="exp-list">
              {EXPERIENCE.map((exp) => (
                <article className="exp-row" key={`${exp.company}-${exp.role}`}>
                  <div className="exp-meta">
                    <h3>{exp.role}</h3>
                    <p className="exp-org">{exp.company}</p>
                    <p className="exp-period">{exp.period}</p>
                  </div>
                  <div className="exp-body">
                    <p>{exp.description}</p>
                    <ul>
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section className="section" id="skills" aria-labelledby="skills-heading">
          <div className="container">
            <h2 id="skills-heading" className="section-title">
              Technical Skills
            </h2>
            <div className="skills-list">
              {SKILL_GROUPS.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.items}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="section" id="education" aria-labelledby="edu-heading">
          <div className="container">
            <h2 id="edu-heading" className="section-title">
              Education &amp; Certifications
            </h2>

            <div className="edu-grid">
              <div>
                <h3 className="edu-subtitle">Education</h3>
                {EDUCATION.map((edu) => (
                  <div className="edu-item" key={edu.degree}>
                    <h4>{edu.degree}</h4>
                    <p>
                      {edu.school} · {edu.period}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="edu-subtitle">Certifications</h3>
                {CERTIFICATIONS.map((cert) => (
                  <div className="cert-row" key={cert.name}>
                    <div>
                      <strong>{cert.name}</strong>
                      <br />
                      <span>
                        {cert.issuer} · {cert.date}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="text-link"
                      aria-label={`View ${cert.name}`}
                      onClick={() => setActiveCert(cert)}
                    >
                      View
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* GitHub */}
        <GitHubSection />

        {/* Contact */}
        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="container">
            <h2 id="contact-heading" className="section-title">
              Get in touch
            </h2>

            <div className="contact-grid">
              <div>
                <p className="contact-lead">
                  I&apos;m open to internship opportunities, freelance projects and collaborations.
                  Feel free to reach out.
                </p>
                <div className="contact-details">
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                  <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
                <input
                  type="text"
                  name="_gotcha"
                  value={form._gotcha}
                  onChange={(e) => setForm({ ...form, _gotcha: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex="-1"
                  autoComplete="off"
                />

                {formStatus === 'sent' ? (
                  <p className="form-success" role="status">
                    Thank you. Your message has been sent.
                  </p>
                ) : (
                  <>
                    <div className="form-group">
                      <label htmlFor="c-name">Name</label>
                      <input
                        id="c-name" name="name" maxLength={100}
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-email">Email</label>
                      <input
                        id="c-email" name="email" maxLength={254}
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="c-message">Message</label>
                      <textarea
                        id="c-message" name="message" maxLength={4000}
                        rows="4"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        required
                      />
                    </div>

                    {formError && (
                      <p className="form-error" role="alert">
                        {formError}
                      </p>
                    )}
                    {formStatus === 'error' && (
                      <p className="form-error" role="alert">
                        Could not send message. Please email {PROFILE.email} directly.
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={formStatus === 'sending'}
                    >
                      {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>
                  </>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Labish Roopani</span>
          <div className="footer-links">
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          </div>
        </div>
      </footer>

      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {activeCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          onClick={() => setActiveCert(null)}
        >
          <div className="cert-modal" onClick={(e) => e.stopPropagation()}>
            <div className="case-modal-header">
              <h3 id="cert-modal-title">{activeCert.name}</h3>
              <button
                id="cert-close-btn"
                type="button"
                className="icon-btn"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <div className="cert-modal-body">
              <img src={activeCert.image} alt={activeCert.name} className="cert-modal-img" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
