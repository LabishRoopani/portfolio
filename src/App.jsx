import React, { useEffect, useMemo, useState } from 'react'
import {
  ABOUT,
  CERTIFICATIONS,
  CLUSTERCREW,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_CATEGORIES,
} from './data/portfolioData'
import { Icon } from './components/Icons'
import ProjectModal from './components/ProjectModal'
import GitHubSection from './components/GitHubSection'
import CommandPalette from './components/CommandPalette'
import DevTerminal from './components/DevTerminal'
import AskLabishAI from './components/AskLabishAI'
import RecruiterView, { downloadVCard } from './components/RecruiterView'
import ParticleBackground from './components/ParticleBackground'
import './App.css'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio_theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeCert, setActiveCert] = useState(null)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [termOpen, setTermOpen] = useState(false)
  const [aiOpen, setAiOpen] = useState(false)
  const [recruiterMode, setRecruiterMode] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('portfolio_bookmarks') || '[]')
    } catch {
      return []
    }
  })

  // Contact form state
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: 'AI / Automation',
    budget: '',
    subject: '',
    message: '',
    _gotcha: '',
  })
  const [formError, setFormError] = useState('')
  const [formStatus, setFormStatus] = useState('idle') // idle | sending | sent | error

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('portfolio_theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      setShowTop(y > 500)
      const docH = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docH > 0 ? Math.min(100, (y / docH) * 100) : 0)

      const sections = ['hero', ...NAV_ITEMS.map((n) => n.id)]
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 140) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Auto-open project from ?project=<id>
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const pid = params.get('project')
    if (pid) {
      const found = PROJECTS.find((p) => p.id === pid)
      if (found) setSelectedProject(found)
    }
  }, [])

  // Ctrl+K / Cmd+K for Command Palette
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Keyboard Escape for certificate modal
  useEffect(() => {
    if (!activeCert) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCert(null)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeCert])

  const categories = ['All', 'Featured', 'Saved', 'AI & Automation', 'Computer Vision', 'Mobile App', 'Game Dev']

  const filteredProjects = useMemo(() => {
    let list = PROJECTS
    if (filter === 'Featured') list = list.filter((p) => p.featured)
    else if (filter === 'Saved') list = list.filter((p) => bookmarks.includes(p.id))
    else if (filter !== 'All') list = list.filter((p) => p.category === filter)

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.tech.some((t) => t.toLowerCase().includes(q))
      )
    }
    return list
  }, [filter, searchQuery])

  const toggleBookmark = (id) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem('portfolio_bookmarks', JSON.stringify(next))
      } catch {
        // ignore
      }
      return next
    })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // fallback
    }
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setFormError('')

    // Honeypot spam check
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
          subject: form.subject.trim() || 'Portfolio Inquiry',
          message: form.message.trim(),
        }),
      })
      if (res.ok) {
        setFormStatus('sent')
        setForm({ name: '', email: '', subject: '', message: '', _gotcha: '' })
      } else {
        setFormStatus('error')
      }
    } catch {
      setFormStatus('error')
    }
  }

  if (recruiterMode) {
    return <RecruiterView onExit={() => setRecruiterMode(false)} />
  }

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Navigation */}
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#hero" className="brand" aria-label="Labish Roopani Home">
            <img src="/logo.png" alt="Labish Roopani monogram" className="brand-logo" width="36" height="36" />
            <span className="brand-name">Labish Roopani</span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeSection === item.id ? 'active' : ''}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-outline btn-sm nav-cmd-btn"
              onClick={() => setCmdOpen(true)}
              aria-label="Open Command Palette (Ctrl+K)"
              title="Command Palette (Ctrl+K)"
            >
              <span>Ctrl+K</span>
            </button>
            <button
              type="button"
              className="theme-btn"
              onClick={() => setTermOpen(true)}
              aria-label="Open Developer Terminal"
              title="Developer Terminal"
            >
              <Icon name="code" size={16} />
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setRecruiterMode(true)}
              title="Switch to Recruiter Mode"
            >
              Recruiter View
            </button>
            <button
              type="button"
              className="theme-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
            </button>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
            >
              <Icon name={menuOpen ? 'x' : 'menu'} size={22} />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section className="hero" id="hero">
          <ParticleBackground />
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="availability-pill">
                <span className="pulse-dot" aria-hidden="true" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="hero-name-gradient">{PROFILE.name}</h1>
              <p className="hero-headline-sub">{PROFILE.headline}</p>

              <p className="hero-roles">
                AI &amp; Mobile App Developer · Co-Founder of ClusterCrew
              </p>

              <p className="hero-intro">{PROFILE.intro}</p>

              <div className="hero-cta-row">
                <a href="#projects" className="btn btn-primary">
                  <span>View My Work</span>
                  <Icon name="arrow-right" size={17} />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download="Labish_Roopani_CV.pdf"
                  className="btn btn-outline"
                >
                  <Icon name="download" size={17} />
                  <span>Download Resume</span>
                </a>
                <a href="#contact" className="btn btn-ghost">
                  <span>Hire Me</span>
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                  aria-label="GitHub Profile"
                >
                  <Icon name="github" size={17} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="social-chip"
                  aria-label="LinkedIn Profile"
                >
                  <Icon name="linkedin" size={17} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="profile-frame">
                <img
                  src={PROFILE.profileImage}
                  alt="Labish Roopani — AI and Mobile App Developer"
                  className="profile-img"
                  width="320"
                  height="320"
                />
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="section" id="about" aria-labelledby="about-heading">
          <div className="container">
            <p className="section-eyebrow">About Me</p>
            <h2 id="about-heading" className="section-title">
              Engineering Practical, Intelligent Software
            </h2>

            <div className="about-grid">
              <div className="about-prose">
                {ABOUT.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <aside className="about-highlights" aria-label="Quick Profile Facts">
                {ABOUT.highlights.map((item) => (
                  <div className="highlight-card" key={item.label}>
                    <span className="highlight-label">{item.label}</span>
                    <span className="highlight-value">{item.value}</span>
                  </div>
                ))}
              </aside>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="section section-alt" id="projects" aria-labelledby="projects-heading">
          <div className="container">
            <div className="section-head-split">
              <div>
                <p className="section-eyebrow">Selected Work</p>
                <h2 id="projects-heading" className="section-title">
                  Featured Projects &amp; Case Studies
                </h2>
              </div>
            </div>

            <div className="projects-controls">
              <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={filter === cat}
                    className={`filter-pill ${filter === cat ? 'active' : ''}`}
                    onClick={() => setFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="project-search"
                placeholder="Search projects or tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search projects"
              />
            </div>

            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <article className="project-card" key={project.id}>
                  <div className="project-thumb">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={`${project.title} preview`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="project-thumb-placeholder">
                        <Icon
                          name={
                            project.category === 'AI & Automation'
                              ? 'cpu'
                              : project.category === 'Computer Vision'
                              ? 'eye'
                              : 'code'
                          }
                          size={36}
                        />
                        <span>{project.category}</span>
                      </div>
                    )}
                    {project.featured && <span className="featured-tag">Featured</span>}
                  </div>

                  <div className="project-body">
                    <div className="project-meta-row">
                      <span className="badge">{project.category}</span>
                      <span className="status-text">{project.status}</span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.shortDesc}</p>

                    <div className="tech-pills">
                      {project.tech.slice(0, 4).map((t) => (
                        <span className="tech-pill" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => setSelectedProject(project)}
                      >
                        <span>View Case Study</span>
                        <Icon name="arrow-up-right" size={15} />
                      </button>
                      <button
                        type="button"
                        className={`bookmark-btn ${bookmarks.includes(project.id) ? 'saved' : ''}`}
                        onClick={() => toggleBookmark(project.id)}
                        aria-label={bookmarks.includes(project.id) ? 'Remove bookmark' : 'Bookmark project'}
                      >
                        <Icon name="star" size={13} />
                        <span>{bookmarks.includes(project.id) ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GitHub Integration */}
        <GitHubSection />

        {/* Technical Skills */}
        <section className="section section-alt" id="skills" aria-labelledby="skills-heading">
          <div className="container">
            <p className="section-eyebrow">Capabilities</p>
            <h2 id="skills-heading" className="section-title">
              Technical Skills &amp; Stack
            </h2>

            <div className="skills-grid">
              {SKILL_CATEGORIES.map((cat) => (
                <div className="skill-card" key={cat.title}>
                  <div className="skill-card-head">
                    <span className="skill-icon-wrap">
                      <Icon name={cat.icon} size={20} />
                    </span>
                    <h3>{cat.title}</h3>
                  </div>
                  <div className="tech-pills">
                    {cat.skills.map((skill) => (
                      <span className="tech-pill" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Entrepreneurship */}
        <section className="section" id="experience" aria-labelledby="experience-heading">
          <div className="container">
            <p className="section-eyebrow">Career &amp; Ventures</p>
            <h2 id="experience-heading" className="section-title">
              Experience &amp; Entrepreneurship
            </h2>

            <div className="timeline">
              {EXPERIENCE.map((exp) => (
                <article className="timeline-item" key={`${exp.company}-${exp.role}`}>
                  <div className="timeline-marker" aria-hidden="true" />
                  <div className="timeline-card">
                    <div className="timeline-head">
                      <div>
                        <span className="badge badge-accent">{exp.type}</span>
                        <h3>{exp.role}</h3>
                        <p className="timeline-company">{exp.company}</p>
                      </div>
                      <span className="timeline-period">{exp.period}</span>
                    </div>
                    <p className="timeline-desc">{exp.description}</p>
                    <ul className="timeline-list">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>
                          <Icon name="check" size={15} className="accent-icon" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="tech-pills">
                      {exp.tech.map((t) => (
                        <span className="tech-pill" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Dedicated ClusterCrew Section */}
            <div className="clustercrew-banner">
              <div className="clustercrew-head">
                <span className="badge badge-accent">Startup Venture</span>
                <h3>{CLUSTERCREW.name}</h3>
                <p className="clustercrew-tagline">{CLUSTERCREW.tagline}</p>
                <p className="clustercrew-desc">{CLUSTERCREW.description}</p>
              </div>
              <div className="clustercrew-pillars">
                {CLUSTERCREW.pillars.map((pillar) => (
                  <div className="pillar-card" key={pillar.title}>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="section section-alt" id="services" aria-labelledby="services-heading">
          <div className="container">
            <div className="section-head-split">
              <div>
                <p className="section-eyebrow">What I Offer</p>
                <h2 id="services-heading" className="section-title">
                  Software Development Services
                </h2>
              </div>
              <a href="#contact" className="btn btn-primary">
                <span>Start a Project</span>
                <Icon name="arrow-right" size={17} />
              </a>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <div className="service-card" key={service.title}>
                  <span className="service-icon">
                    <Icon name={service.icon} size={22} />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href="#contact" className="service-cta">
                    <span>Discuss a project</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="section" id="education" aria-labelledby="education-heading">
          <div className="container">
            <p className="section-eyebrow">Academic Background</p>
            <h2 id="education-heading" className="section-title">
              Education &amp; Certifications
            </h2>

            <div className="edu-list">
              {EDUCATION.map((edu) => (
                <div className="edu-card" key={edu.degree}>
                  <div className="edu-main">
                    <span className="edu-icon">
                      <Icon name="graduation" size={20} />
                    </span>
                    <div>
                      <h3>{edu.degree}</h3>
                      <p className="edu-school">{edu.school}</p>
                      <p className="edu-detail">{edu.detail}</p>
                    </div>
                  </div>
                  <span className="edu-period">{edu.period}</span>
                </div>
              ))}
            </div>

            <h3 className="subsection-title">Verified Certifications</h3>
            <div className="certs-grid">
              {CERTIFICATIONS.map((cert) => (
                <button
                  type="button"
                  className="cert-card"
                  key={cert.name}
                  onClick={() => setActiveCert(cert)}
                >
                  <div className="cert-thumb-wrap">
                    <img
                      src={cert.image}
                      alt={`${cert.name} certificate thumbnail`}
                      className="cert-thumb"
                      loading="lazy"
                    />
                  </div>
                  <div className="cert-info">
                    <span className="cert-issuer">
                      {cert.issuer} · {cert.date}
                    </span>
                    <h4>{cert.name}</h4>
                    <span className="cert-preview-link">
                      <Icon name="eye" size={14} />
                      <span>Preview Certificate</span>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section section-alt" id="contact" aria-labelledby="contact-heading">
          <div className="container">
            <p className="section-eyebrow">Get In Touch</p>
            <h2 id="contact-heading" className="section-title">
              Let&apos;s Build Something Impactful
            </h2>

            <div className="contact-grid">
              <div className="contact-info">
                <p className="contact-lead">
                  Open to software engineering internships, freelance mobile/AI projects, and
                  collaborations with startups.
                </p>

                <div className="contact-cards">
                  <div className="contact-row">
                    <div>
                      <span className="contact-label">Email</span>
                      <a href={`mailto:${PROFILE.email}`} className="contact-val">
                        {PROFILE.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      <Icon name={copiedEmail ? 'check' : 'copy'} size={15} />
                      <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-row link-row"
                  >
                    <div>
                      <span className="contact-label">LinkedIn</span>
                      <span className="contact-val">linkedin.com/in/labish-roopani</span>
                    </div>
                    <Icon name="arrow-up-right" size={18} />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-row link-row"
                  >
                    <div>
                      <span className="contact-label">GitHub</span>
                      <span className="contact-val">github.com/LabishRoopani</span>
                    </div>
                    <Icon name="arrow-up-right" size={18} />
                  </a>

                  <button
                    type="button"
                    className="contact-row link-row"
                    onClick={downloadVCard}
                  >
                    <div style={{ textAlign: 'left' }}>
                      <span className="contact-label">Contact Card</span>
                      <span className="contact-val">Download vCard (.vcf)</span>
                    </div>
                    <Icon name="download" size={18} />
                  </button>
                </div>
              </div>

              <div className="contact-form-card">
                <h3>Send a Project Enquiry</h3>
                {formStatus === 'sent' ? (
                  <div className="form-success" role="status">
                    <Icon name="check" size={28} />
                    <h4>Message Sent</h4>
                    <p>Thank you for reaching out. I will get back to you shortly.</p>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setFormStatus('idle')}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate>
                    {/* Honeypot field for spam protection */}
                    <input
                      type="text"
                      name="_gotcha"
                      value={form._gotcha}
                      onChange={(e) => setForm({ ...form, _gotcha: e.target.value })}
                      style={{ display: 'none' }}
                      tabIndex="-1"
                      autoComplete="off"
                    />

                    <div className="form-group">
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-row-2">
                      <div className="form-group">
                        <label htmlFor="contact-type">Project Type</label>
                        <select
                          id="contact-type"
                          value={form.projectType}
                          onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                        >
                          <option value="AI / Automation">AI / Automation</option>
                          <option value="Mobile App (Flutter)">Mobile App (Flutter)</option>
                          <option value="Full-Stack Web">Full-Stack Web</option>
                          <option value="Internship / Full-Time">Internship / Full-Time</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label htmlFor="contact-budget">Budget Range (Optional)</label>
                        <select
                          id="contact-budget"
                          value={form.budget}
                          onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        >
                          <option value="">Not specified</option>
                          <option value="Under $500">Under $500</option>
                          <option value="$500 - $1,500">$500 – $1,500</option>
                          <option value="$1,500 - $5,000">$1,500 – $5,000</option>
                          <option value="$5,000+">$5,000+</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-subject">Subject</label>
                      <input
                        id="contact-subject"
                        type="text"
                        placeholder="Internship, Freelance App, AI Automation..."
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-message">Message</label>
                      <textarea
                        id="contact-message"
                        rows="4"
                        placeholder="Tell me about your project or opportunity..."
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
                        Unable to send message right now. Please email {PROFILE.email} directly.
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn btn-primary btn-full"
                      disabled={formStatus === 'sending'}
                    >
                      {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src="/logo.png" alt="Labish Roopani logo" className="brand-logo" width="28" height="28" />
            <span>© {new Date().getFullYear()} Labish Roopani. All rights reserved.</span>
          </div>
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

      {/* Back to Top */}
      {showTop && (
        <button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <Icon name="arrow-up" size={18} />
        </button>
      )}

      {/* Project Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Command Palette, Developer Terminal & Ask Labish AI */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenTerminal={() => setTermOpen(true)}
        onOpenAI={() => setAiOpen(true)}
        onToggleRecruiter={() => setRecruiterMode((r) => !r)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
      <DevTerminal
        isOpen={termOpen}
        onClose={() => setTermOpen(false)}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
      <AskLabishAI
        isOpen={aiOpen}
        onToggle={() => setAiOpen((previous) => !previous)}
      />

      {/* Certificate Preview Modal */}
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
              <div>
                <span className="badge badge-accent">
                  {activeCert.issuer} · {activeCert.date}
                </span>
                <h3 id="cert-modal-title" className="case-modal-title">
                  {activeCert.name}
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                <Icon name="x" size={20} />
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
