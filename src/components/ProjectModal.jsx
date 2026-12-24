import React, { useEffect, useState } from 'react'
import { Icon } from './Icons'

export default function ProjectModal({ project, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0)
  const [copiedLink, setCopiedLink] = useState(false)
  const screens = project?.screenshots || []

  const copyProjectLink = async () => {
    try {
      const url = `${window.location.origin}/?project=${project.id}`
      await navigator.clipboard.writeText(url)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2000)
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    setSlideIndex(0)
  }, [project])

  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (screens.length > 1) {
        if (e.key === 'ArrowLeft') {
          setSlideIndex((prev) => (prev === 0 ? screens.length - 1 : prev - 1))
        } else if (e.key === 'ArrowRight') {
          setSlideIndex((prev) => (prev === screens.length - 1 ? 0 : prev + 1))
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [project, screens.length, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="case-modal" onClick={(e) => e.stopPropagation()}>
        <div className="case-modal-header">
          <div>
            <span className="badge badge-accent">{project.category}</span>
            <h3 id="project-modal-title" className="case-modal-title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <Icon name="x" size={20} />
          </button>
        </div>

        <div className="case-modal-body">
          {screens.length > 0 && (
            <div className="case-gallery">
              <div className="case-gallery-stage">
                <img
                  src={screens[slideIndex]}
                  alt={`${project.title} screenshot ${slideIndex + 1} of ${screens.length}`}
                  className="case-gallery-img"
                />
                {screens.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="gallery-nav prev"
                      aria-label="Previous screenshot"
                      onClick={() =>
                        setSlideIndex((prev) => (prev === 0 ? screens.length - 1 : prev - 1))
                      }
                    >
                      <Icon name="chevron-left" size={20} />
                    </button>
                    <button
                      type="button"
                      className="gallery-nav next"
                      aria-label="Next screenshot"
                      onClick={() =>
                        setSlideIndex((prev) => (prev === screens.length - 1 ? 0 : prev + 1))
                      }
                    >
                      <Icon name="chevron-right" size={20} />
                    </button>
                  </>
                )}
              </div>
              {screens.length > 1 && (
                <div className="gallery-dots" role="tablist" aria-label="Screenshot pagination">
                  {screens.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === slideIndex}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={`gallery-dot ${idx === slideIndex ? 'active' : ''}`}
                      onClick={() => setSlideIndex(idx)}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="case-study-grid">
            <div className="case-block">
              <h4>Problem Statement</h4>
              <p>{project.problem}</p>
            </div>
            <div className="case-block">
              <h4>Solution</h4>
              <p>{project.solution}</p>
            </div>
            <div className="case-block">
              <h4>My Contribution</h4>
              <p>{project.contribution}</p>
            </div>
            <div className="case-block">
              <h4>Key Features</h4>
              <ul className="case-features">
                {project.features.map((feat, i) => (
                  <li key={i}>
                    <Icon name="check" size={15} className="accent-icon" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="case-modal-footer">
            <div className="tech-pills">
              {project.tech.map((t) => (
                <span className="tech-pill" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="case-links">
              <span className="status-pill">{project.status}</span>
              <button type="button" className="btn btn-outline btn-sm" onClick={copyProjectLink}>
                <Icon name={copiedLink ? 'check' : 'copy'} size={15} />
                <span>{copiedLink ? 'Link Copied' : 'Share Link'}</span>
              </button>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  <Icon name="github" size={16} />
                  <span>Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <span>Live Demo</span>
                  <Icon name="arrow-up-right" size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
