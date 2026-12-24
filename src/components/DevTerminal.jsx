import React, { useEffect, useRef, useState } from 'react'
import { EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData'
import { Icon } from './Icons'

export default function DevTerminal({ isOpen, onClose, onToggleTheme }) {
  const [history, setHistory] = useState([
    { type: 'system', text: 'Labish Roopani Portfolio CLI v1.0 (Simulated). Type "help" for commands.' },
  ])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [isOpen])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [history])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    const next = [...history, { type: 'cmd', text: `$ ${raw}` }]

    switch (cmd) {
      case 'help':
        next.push({
          type: 'out',
          text: 'Available commands: help, about, skills, projects, experience, education, github, contact, resume, theme, clear',
        })
        break
      case 'about':
        next.push({
          type: 'out',
          text: `${PROFILE.name} — ${PROFILE.roles.join(', ')}. ${PROFILE.intro}`,
        })
        break
      case 'skills':
        next.push({
          type: 'out',
          text: SKILL_CATEGORIES.map((c) => `${c.title}: ${c.skills.join(', ')}`).join('\n'),
        })
        break
      case 'projects':
        next.push({
          type: 'out',
          text: PROJECTS.map((p) => `• ${p.title} [${p.category}] — ${p.shortDesc}`).join('\n'),
        })
        break
      case 'experience':
        next.push({
          type: 'out',
          text: EXPERIENCE.map((e) => `• ${e.role} @ ${e.company} (${e.period})`).join('\n'),
        })
        break
      case 'education':
        next.push({
          type: 'out',
          text: EDUCATION.map((ed) => `• ${ed.degree} — ${ed.school} (${ed.period})`).join('\n'),
        })
        break
      case 'github':
        next.push({ type: 'out', text: `GitHub: ${PROFILE.githubUrl}` })
        break
      case 'contact':
        next.push({
          type: 'out',
          text: `Email: ${PROFILE.email}\nLinkedIn: ${PROFILE.linkedinUrl}\nLocation: ${PROFILE.location}`,
        })
        break
      case 'resume':
        next.push({ type: 'out', text: `Opening resume: ${PROFILE.resumeUrl}` })
        window.open(PROFILE.resumeUrl, '_blank', 'noreferrer')
        break
      case 'theme':
        onToggleTheme()
        next.push({ type: 'out', text: 'Toggled color theme.' })
        break
      case 'clear':
        setHistory([])
        return
      default:
        next.push({ type: 'err', text: `Command not found: "${cmd}". Type "help" for available commands.` })
    }
    setHistory(next)
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Developer Terminal" onClick={onClose}>
      <div className="terminal-window" onClick={(e) => e.stopPropagation()}>
        <div className="terminal-header">
          <div className="terminal-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="terminal-title">labish@portfolio:~</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close terminal">
            <Icon name="x" size={16} />
          </button>
        </div>

        <div className="terminal-body" ref={bodyRef} onClick={() => inputRef.current?.focus()}>
          {history.map((item, idx) => (
            <pre key={idx} className={`term-line term-${item.type}`}>
              {item.text}
            </pre>
          ))}
          <form
            className="term-input-row"
            onSubmit={(e) => {
              e.preventDefault()
              runCommand(input)
              setInput('')
            }}
          >
            <span className="term-prompt">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help'..."
              aria-label="Terminal command input"
            />
          </form>
        </div>
      </div>
    </div>
  )
}
