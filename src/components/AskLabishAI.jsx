import React, { useEffect, useRef, useState } from 'react'
import {
  CERTIFICATIONS,
  CLUSTERCREW,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_CATEGORIES,
} from '../data/portfolioData'
import { Icon } from './Icons'

const SUGGESTED = [
  'What are Labish’s core skills?',
  'Tell me about his AI & Computer Vision projects',
  'What is ClusterCrew?',
  'Is he available for internships or freelance?',
]

function answerQuestion(q) {
  const text = q.toLowerCase()

  if (text.includes('skill') || text.includes('tech') || text.includes('stack') || text.includes('flutter') || text.includes('python')) {
    return {
      answer: `Labish works across ${SKILL_CATEGORIES.length} core areas:\n• Languages: Python, Dart, Java, C++, JavaScript, C#\n• AI & CV: OpenCV, MediaPipe, Prompt Engineering, NLP, AI API Integration\n• Mobile & Web: Flutter, React Native, React, Firebase, MySQL, PostgreSQL.`,
      link: { label: 'View Skills', href: '#skills' },
    }
  }
  if (text.includes('project') || text.includes('aura') || text.includes('airpointer') || text.includes('excel') || text.includes('door')) {
    const featured = PROJECTS.filter((p) => p.featured).map((p) => p.title).join(', ')
    return {
      answer: `Labish has built ${PROJECTS.length} documented projects, including featured work: ${featured}. Other projects include Tailor Management System, Hand Stress Pro, AI Sales Agent, AirPointer, and Sloppy Rush.`,
      link: { label: 'Explore Projects', href: '#projects' },
    }
  }
  if (text.includes('clustercrew') || text.includes('startup') || text.includes('founder')) {
    return {
      answer: `${CLUSTERCREW.name} is a software development collective co-founded by Labish Roopani. ${CLUSTERCREW.tagline}.`,
      link: { label: 'View ClusterCrew', href: '#experience' },
    }
  }
  if (text.includes('experience') || text.includes('intern') || text.includes('ihunar') || text.includes('freelance')) {
    return {
      answer: EXPERIENCE.map((e) => `• ${e.role} at ${e.company} (${e.period})`).join('\n'),
      link: { label: 'View Experience', href: '#experience' },
    }
  }
  if (text.includes('education') || text.includes('university') || text.includes('iba') || text.includes('cert')) {
    return {
      answer: `Labish is pursuing a ${EDUCATION[0].degree} at ${EDUCATION[0].school} (${EDUCATION[0].period}) and holds ${CERTIFICATIONS.length} verified certifications including his iHunar AI Development & Automation Internship Certificate.`,
      link: { label: 'View Education', href: '#education' },
    }
  }
  if (text.includes('service') || text.includes('hire') || text.includes('available') || text.includes('contact') || text.includes('email')) {
    return {
      answer: `Status: ${PROFILE.availability}.\nServices: ${SERVICES.map((s) => s.title).join(', ')}.\nYou can reach him at ${PROFILE.email} or use the Contact form.`,
      link: { label: 'Contact Labish', href: '#contact' },
    }
  }

  return {
    answer:
      'I am a portfolio-based assistant (not a human representative) and can answer questions about Labish’s skills, projects, experience, ClusterCrew, education, certifications, and contact details. Try asking about his AI projects or availability!',
    link: { label: 'View About', href: '#about' },
  }
}

export default function AskLabishAI({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I am Ask Labish AI — a local portfolio assistant (not a human representative). Ask me about Labish’s projects, skills, ClusterCrew, or availability.',
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef(null)

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages, typing, isOpen])

  const send = (question) => {
    const trimmed = question.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, { role: 'user', text: trimmed }])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const reply = answerQuestion(trimmed)
      setMessages((prev) => [...prev, { role: 'assistant', text: reply.answer, link: reply.link }])
      setTyping(false)
    }, 320)
  }

  const reset = () => {
    setMessages([
      {
        role: 'assistant',
        text: 'Conversation reset. Ask me anything about Labish’s public portfolio!',
      },
    ])
  }

  return (
    <>
      <button
        type="button"
        className="ai-fab"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label="Open Ask Labish AI Assistant"
      >
        <Icon name={isOpen ? 'x' : 'cpu'} size={20} />
        <span>Ask Labish AI</span>
      </button>

      {isOpen && (
        <aside className="ai-drawer" role="dialog" aria-label="Ask Labish AI Assistant">
          <div className="ai-header">
            <div>
              <strong>Ask Labish AI</strong>
              <span className="ai-disclaimer">Portfolio-based assistant · Not a human</span>
            </div>
            <div className="ai-header-actions">
              <button type="button" className="icon-btn" onClick={reset} aria-label="Reset conversation" title="Reset">
                <Icon name="wrench" size={15} />
              </button>
              <button type="button" className="icon-btn" onClick={onToggle} aria-label="Close assistant">
                <Icon name="x" size={16} />
              </button>
            </div>
          </div>

          <div className="ai-messages" ref={listRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={`ai-msg ai-msg-${m.role}`}>
                <p style={{ whiteSpace: 'pre-line' }}>{m.text}</p>
                {m.link && (
                  <a href={m.link.href} className="ai-msg-link" onClick={onToggle}>
                    {m.link.label} →
                  </a>
                )}
              </div>
            ))}
            {typing && <div className="ai-typing">Thinking...</div>}
          </div>

          <div className="ai-suggestions">
            {SUGGESTED.map((s) => (
              <button key={s} type="button" className="ai-chip" onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>

          <form
            className="ai-input-row"
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <input
              type="text"
              placeholder="Ask about skills, projects, resume..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ask Labish AI a question"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Send
            </button>
          </form>
        </aside>
      )}
    </>
  )
}
