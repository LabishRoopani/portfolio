import React, { useEffect, useMemo, useRef, useState } from 'react'
import { PROFILE, PROJECTS } from '../data/portfolioData'
import { Icon } from './Icons'

export default function CommandPalette({
  isOpen,
  onClose,
  onToggleTheme,
  onOpenTerminal,
  onOpenAI,
  onToggleRecruiter,
  onSelectProject,
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  const actions = useMemo(() => {
    const base = [
      { id: 'nav-about', group: 'Navigation', label: 'Go to About', run: () => { window.location.hash = '#about' } },
      { id: 'nav-projects', group: 'Navigation', label: 'Go to Projects', run: () => { window.location.hash = '#projects' } },
      { id: 'nav-skills', group: 'Navigation', label: 'Go to Skills', run: () => { window.location.hash = '#skills' } },
      { id: 'nav-experience', group: 'Navigation', label: 'Go to Experience & ClusterCrew', run: () => { window.location.hash = '#experience' } },
      { id: 'nav-services', group: 'Navigation', label: 'Go to Services', run: () => { window.location.hash = '#services' } },
      { id: 'nav-education', group: 'Navigation', label: 'Go to Education & Certifications', run: () => { window.location.hash = '#education' } },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact Me', run: () => { window.location.hash = '#contact' } },
      { id: 'act-theme', group: 'Actions', label: 'Toggle Dark / Light Theme', run: onToggleTheme },
      { id: 'act-recruiter', group: 'Actions', label: 'Toggle Recruiter Mode', run: onToggleRecruiter },
      { id: 'act-terminal', group: 'Actions', label: 'Open Developer Terminal', run: onOpenTerminal },
      { id: 'act-ai', group: 'Actions', label: 'Ask Labish AI Assistant', run: onOpenAI },
      { id: 'act-resume', group: 'Links', label: 'Download Resume (PDF)', run: () => window.open(PROFILE.resumeUrl, '_blank', 'noreferrer') },
      { id: 'act-github', group: 'Links', label: 'Open GitHub Profile', run: () => window.open(PROFILE.githubUrl, '_blank', 'noreferrer') },
      { id: 'act-linkedin', group: 'Links', label: 'Open LinkedIn Profile', run: () => window.open(PROFILE.linkedinUrl, '_blank', 'noreferrer') },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: `Project: ${p.title} (${p.category})`,
        run: () => onSelectProject(p),
      })),
    ]

    if (!query.trim()) return base.slice(0, 12)
    const q = query.toLowerCase()
    return base.filter((a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q))
  }, [query, onToggleTheme, onOpenTerminal, onOpenAI, onToggleRecruiter, onSelectProject])

  if (!isOpen) return null

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Command Palette" onClick={onClose}>
      <div className="cmd-palette" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-wrap">
          <Icon name="code" size={18} className="accent-icon" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command or search projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands and projects"
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {actions.length === 0 ? (
            <p className="cmd-empty">No matching commands or projects.</p>
          ) : (
            actions.map((item) => (
              <button
                key={item.id}
                type="button"
                className="cmd-item"
                onClick={() => {
                  item.run()
                  onClose()
                }}
              >
                <span className="cmd-group">{item.group}</span>
                <span className="cmd-label">{item.label}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
