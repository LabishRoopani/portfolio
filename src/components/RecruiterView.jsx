import React from 'react'
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData'
import { Icon } from './Icons'

export function downloadVCard() {
  const vcf = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${PROFILE.name}`,
    `ORG:ClusterCrew`,
    `TITLE:AI & Mobile App Developer | Co-Founder`,
    `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    `TEL;TYPE=CELL:${PROFILE.phone}`,
    `URL:${PROFILE.githubUrl}`,
    `ADR;TYPE=HOME:;;${PROFILE.location};;;;`,
    'END:VCARD',
  ].join('\n')

  const blob = new Blob([vcf], { type: 'text/vcard;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Labish_Roopani.vcf'
  a.click()
  URL.revokeObjectURL(url)
}

export default function RecruiterView({ onExit }) {
  return (
    <div className="recruiter-shell">
      <div className="container recruiter-container">
        <div className="recruiter-toolbar no-print">
          <div>
            <span className="badge badge-accent">Recruiter Mode</span>
            <p className="recruiter-hint">Animation-free, scannable, print-ready summary.</p>
          </div>
          <div className="recruiter-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={downloadVCard}>
              <Icon name="download" size={15} />
              <span>Save Contact (.vcf)</span>
            </button>
            <a href={PROFILE.resumeUrl} download="Labish_Roopani_CV.pdf" className="btn btn-outline btn-sm">
              <Icon name="download" size={15} />
              <span>Download PDF</span>
            </a>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
              <span>Print</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onExit}>
              <span>Exit Recruiter Mode</span>
            </button>
          </div>
        </div>

        <article className="recruiter-sheet">
          <header className="recruiter-header">
            <h1>{PROFILE.name}</h1>
            <p className="recruiter-roles">{PROFILE.roles.join(' · ')}</p>
            <p className="recruiter-meta">
              {PROFILE.email} · {PROFILE.phone} · {PROFILE.location}
            </p>
            <p className="recruiter-meta">
              GitHub: {PROFILE.githubUrl} · LinkedIn: {PROFILE.linkedinUrl}
            </p>
          </header>

          <section className="recruiter-sec">
            <h2>Professional Summary</h2>
            <p>{PROFILE.intro}</p>
          </section>

          <section className="recruiter-sec">
            <h2>Experience &amp; Leadership</h2>
            {EXPERIENCE.map((exp) => (
              <div key={`${exp.company}-${exp.role}`} className="recruiter-item">
                <div className="recruiter-item-head">
                  <strong>
                    {exp.role} — {exp.company}
                  </strong>
                  <span>{exp.period}</span>
                </div>
                <p>{exp.description}</p>
                <ul>
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="recruiter-sec">
            <h2>Selected Projects</h2>
            {PROJECTS.slice(0, 6).map((p) => (
              <div key={p.id} className="recruiter-item">
                <div className="recruiter-item-head">
                  <strong>{p.title}</strong>
                  <span>{p.tech.join(', ')}</span>
                </div>
                <p>{p.shortDesc}</p>
              </div>
            ))}
          </section>

          <section className="recruiter-sec">
            <h2>Technical Skills</h2>
            <div className="recruiter-skills">
              {SKILL_CATEGORIES.map((c) => (
                <p key={c.title}>
                  <strong>{c.title}:</strong> {c.skills.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="recruiter-sec">
            <h2>Education</h2>
            {EDUCATION.map((ed) => (
              <div key={ed.degree} className="recruiter-item-head">
                <span>
                  <strong>{ed.degree}</strong> — {ed.school}
                </span>
                <span>{ed.period}</span>
              </div>
            ))}
          </section>
        </article>
      </div>
    </div>
  )
}
