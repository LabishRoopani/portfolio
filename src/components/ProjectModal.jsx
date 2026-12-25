import React, { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons'

export default function ProjectModal({ project, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0)
  const modalRef = useRef(null)
  const closeBtnRef = useRef(null)
  const screens = project?.screenshots || []

  useEffect(() => {
    setSlideIndex(0)
  }, [project])

  useEffect(() => {
    if (!project) return
    const prevFocus = document.activeElement
    closeBtnRef.current?.focus()
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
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
      if (prevFocus && typeof prevFocus.focus === 'function') queueMicrotask(() => prevFocus.focus())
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
      <div ref={modalRef} className="case-modal" onClick={(e) => e.stopPropagation()}>
        <div className="case-modal-header">
          <h3 id="project-modal-title">{project.title}</h3>
          <button ref={closeBtnRef} type="button" className="icon-btn" onClick={onClose} aria-label="Close case study">
            <Icon name="x" size={18} />
          </button>
        </div>

        <div className="case-modal-body">
          {screens.length > 0 && (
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
                    <Icon name="chevron-left" size={18} />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav next"
                    aria-label="Next screenshot"
                    onClick={() =>
                      setSlideIndex((prev) => (prev === screens.length - 1 ? 0 : prev + 1))
                    }
                  >
                    <Icon name="chevron-right" size={18} />
                  </button>
                </>
              )}
            </div>
          )}

          <div className="case-block">
            <h4>Overview</h4>
            <p>{project.shortDesc}</p>
          </div>
          <div className="case-block">
            <h4>The Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div className="case-block">
            <h4>Technical Approach</h4>
            <p>{project.solution}</p>
          </div>
          <div className="case-block">
            <h4>My Contribution</h4>
            <p>{project.contribution}</p>
          </div>
          <div className="case-block">
            <h4>Technologies</h4>
            <p>{project.tech.join(' · ')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
