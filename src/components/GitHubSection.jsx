import { useEffect, useState } from 'react'
import { PROFILE } from '../data/portfolioData'

const projects = [
  ['arrow-puzzle', 'Arrow Puzzle', 'A browser puzzle where each arrow needs a clear path off the board. Built with React and Vite.'],
  ['Streamlit-caption-generator', 'Social Caption Generator', 'A Streamlit interface for generating five caption options from a single prompt with Gemini.'],
  ['portfolio', 'This portfolio', 'The React and Vite source for this site, including the screenshot galleries and keyboard navigation.'],
]
const key = 'lr_public_projects_v3'

export default function GitHubSection() {
  const [available, setAvailable] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    async function refresh() {
      try {
        const cached = JSON.parse(localStorage.getItem(key))
        if (cached?.expires > Date.now() && Array.isArray(cached.names)) {
          setAvailable(cached.names)
          return
        }
      } catch { /* Storage is optional. */ }
      try {
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
          { signal: controller.signal }
        )
        if (!response.ok) return
        const repos = await response.json()
        const names = repos.filter(r => !r.archived && !r.fork && r.size > 0).map(r => r.name)
        if (controller.signal.aborted) return
        setAvailable(names)
        localStorage.setItem(key, JSON.stringify({ names, expires: Date.now() + 3600000 }))
      } catch { /* Keep the curated links available offline. */ }
    }
    refresh()
    return () => controller.abort()
  }, [])

  return (
    <section className="section" id="github" aria-labelledby="github-heading">
      <div className="container">
        <h2 id="github-heading" className="section-title">Code on GitHub</h2>
        <div className="repo-list">
          {projects.filter(([slug]) => !available || available.includes(slug)).map(([slug, title, description]) => (
            <article key={slug} className="repo-item">
              <h3><a className="text-link" href={`${PROFILE.githubUrl}/${slug}`} target="_blank" rel="noreferrer">{title}</a></h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <a className="text-link" href={PROFILE.githubUrl}>View GitHub profile</a>
      </div>
    </section>
  )
}
