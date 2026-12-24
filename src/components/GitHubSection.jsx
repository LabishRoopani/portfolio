import React, { useEffect, useState } from 'react'
import { FALLBACK_GITHUB_REPOS, PROFILE } from '../data/portfolioData'
import { Icon } from './Icons'

const CACHE_KEY = 'lr_github_repos_v2'
const CACHE_TTL_MS = 60 * 60 * 1000 // 1 hour

const REPO_DESCRIPTIONS = {
  portfolio: 'Personal software developer portfolio built with React and Vite, featuring project case studies and editorial theming.',
}

export default function GitHubSection() {
  const [repos, setRepos] = useState(FALLBACK_GITHUB_REPOS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function loadRepos() {
      try {
        const cached = localStorage.getItem(CACHE_KEY)
        if (cached) {
          const parsed = JSON.parse(cached)
          if (Date.now() - parsed.timestamp < CACHE_TTL_MS && Array.isArray(parsed.data)) {
            if (active) {
              setRepos(parsed.data)
              setLoading(false)
            }
            return
          }
        }

        const res = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=6`
        )
        if (!res.ok) throw new Error('GitHub API unavailable')
        const data = await res.json()
        if (Array.isArray(data) && data.length > 0 && active) {
          const cleaned = data
            .filter((r) => !r.fork)
            .slice(0, 4)
            .map((r) => ({
              name: r.name,
              description:
                r.description ||
                REPO_DESCRIPTIONS[r.name] ||
                `${r.name.replace(/[-_]/g, ' ')} — ${r.language || 'Software'} project.`,
              language: r.language || 'Code',
              stargazers_count: r.stargazers_count || 0,
              forks_count: r.forks_count || 0,
              html_url: r.html_url,
            }))
          setRepos(cleaned)
          localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data: cleaned }))
        }
      } catch {
        // Graceful fallback to verified static repo list
      } finally {
        if (active) setLoading(false)
      }
    }

    loadRepos()
    return () => {
      active = false
    }
  }, [])

  return (
    <section className="section" id="github" aria-labelledby="github-heading">
      <div className="container">
        <div className="section-head-split reveal">
          <div>
            <p className="section-eyebrow">Open Source &amp; Code</p>
            <h2 id="github-heading" className="section-title">
              GitHub Activity &amp; Repositories
            </h2>
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <Icon name="github" size={18} />
            <span>View GitHub Profile</span>
            <Icon name="arrow-up-right" size={16} />
          </a>
        </div>

        <div className="github-grid reveal">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="github-card"
            >
              <div className="github-card-top">
                <div className="github-repo-title">
                  <Icon name="github" size={16} className="accent-icon" />
                  <span>{repo.name}</span>
                </div>
                <Icon name="arrow-up-right" size={16} className="muted-icon" />
              </div>
              <p className="github-repo-desc">{repo.description}</p>
              <div className="github-card-meta">
                {repo.language && (
                  <span className="github-lang">
                    <span className="lang-dot" aria-hidden="true" />
                    {repo.language}
                  </span>
                )}
                {repo.stargazers_count > 0 && (
                  <span className="github-stat" aria-label={`${repo.stargazers_count} stars`}>
                    <Icon name="star" size={14} />
                    {repo.stargazers_count}
                  </span>
                )}
                {repo.forks_count > 0 && (
                  <span className="github-stat" aria-label={`${repo.forks_count} forks`}>
                    <Icon name="fork" size={14} />
                    {repo.forks_count}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
        {loading && <p className="sr-only">Loading GitHub repositories...</p>}
      </div>
    </section>
  )
}
