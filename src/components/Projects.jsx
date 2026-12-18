import React, { useState, useRef, useEffect } from 'react';
import { featuredProjects } from '../data';

export function ProjectFileModal({ project, onClose, onReadCaseStudy }) {
  if (!project) return null;

  return (
    <div className="pf-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={`${project.title} Project File`}>
      <div className="pf-modal" onClick={(e) => e.stopPropagation()}>
        <div className="pf-top-bar">
          <span className="pf-label">Project file</span>
          <button className="pf-close" onClick={onClose} aria-label="Close project file">
            ×
          </button>
        </div>

        <div className="pf-meta">
          {project.category} / {project.date}
        </div>

        <h2 className="pf-title">{project.title}</h2>
        <p className="pf-impact">{project.impact}</p>

        <hr className="pf-divider" />

        <div className="pf-role">{project.role}</div>
        <p className="pf-desc">{project.shortDesc}</p>

        <div className="pf-stack">
          {project.stack.map((tech) => (
            <span key={tech} className="pf-pill">
              {tech}
            </span>
          ))}
        </div>

        <button
          className="pf-cta"
          onClick={() => onReadCaseStudy(project)}
        >
          <span>Read the case study</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </div>
  );
}

export function ProjectCaseStudy({ project, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project]);

  if (!project) return null;

  return (
    <div className="cs-page">
      <div className="cs-topbar">
        <button className="cs-back" onClick={onBack}>
          ← Back to portfolio
        </button>
        <span className="cs-date">{project.date}</span>
      </div>

      <div className="cs-header">
        <div className="cs-category">{project.category}</div>
        <h1 className="cs-title">{project.title}.</h1>
        <p className="cs-impact">{project.impact}</p>

        <div className="cs-meta-row">
          <div className="cs-meta-group">
            <div>
              <div className="cs-meta-label">My role</div>
              <div className="cs-meta-val">{project.role}</div>
            </div>
            <div>
              <div className="cs-meta-label">Focus</div>
              <div className="cs-meta-val">{project.category}</div>
            </div>
          </div>

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="cs-github-btn"
          >
            View on GitHub ↗
          </a>
        </div>
      </div>

      <div className="cs-hero-card">
        <div className="cs-hero-tag">System study</div>
        <div className="cs-hero-metric-wrap">
          <div className="cs-hero-metric">{project.metric}</div>
          <div className="cs-hero-metric-label">{project.metricLabel}</div>
        </div>
        <div className="cs-hero-foot">{project.title} / architecture &amp; benchmarks</div>
      </div>

      <div className="cs-body-grid">
        <aside className="cs-sidebar">
          <div className="cs-sidebar-title">IN THIS CASE STUDY</div>
          <nav className="cs-sidebar-nav">
            <a href="#cs-role">My role</a>
            <a href="#cs-problem">The problem</a>
            <a href="#cs-decisions">My decisions</a>
            <a href="#cs-result">The result</a>
            <a href="#cs-tools">Tools</a>
          </nav>
        </aside>

        <main className="cs-content">
          <section id="cs-role" className="cs-section">
            <div className="cs-kicker">MY CONTRIBUTION</div>
            <h2>{project.role}</h2>
            <p>{project.shortDesc}</p>
          </section>

          <section id="cs-problem" className="cs-section">
            <div className="cs-kicker">THE PROBLEM</div>
            <h2>Why this mattered.</h2>
            <p>{project.problem}</p>
          </section>

          <section id="cs-decisions" className="cs-section">
            <div className="cs-kicker">MY DECISIONS</div>
            <h2>Key engineering choices.</h2>
            <div className="cs-decisions-list">
              {project.decisions.map((d, idx) => (
                <div key={idx} className="cs-decision-item">
                  <span className="cs-decision-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <strong>{d.title}.</strong> {d.detail}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="cs-result" className="cs-section">
            <div className="cs-result-card">
              <div className="cs-kicker">THE RESULT</div>
              <div className="cs-result-metric">{project.metric} {project.metricLabel}</div>
              <h3>{project.resultHeadline}</h3>
              <p>{project.resultBody}</p>
            </div>
          </section>

          <section id="cs-tools" className="cs-section">
            <div className="cs-kicker">TOOLS BEHIND THE WORK</div>
            <h2>Tools I used</h2>
            <div className="cs-tools-list">
              {project.stack.map((tool) => (
                <span key={tool} className="cs-tool-pill">
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default function Projects({ onSelectProject }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section className="editorial-section projects-section" id="projects">
      <div className="section-label">
        <h2>Projects</h2>
        <span className="section-sub">SELECTED REPOS // 05</span>
      </div>

      <div className="section-content projects-content">
        <div className="projects-row">
          <p className="projects-intro">
            Explore engineering deep-dives, architecture decisions, and benchmarks across my AI &amp; ML repositories.
          </p>

          <div className="projects-dropdown-wrap" ref={dropdownRef}>
            <button
              type="button"
              className="projects-dropdown-btn"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
            >
              <span>Select a project</span>
              <span className={`projects-chevron ${dropdownOpen ? 'open' : ''}`} aria-hidden="true">
                ▾
              </span>
            </button>

            {dropdownOpen && (
              <ul className="projects-dropdown-menu" role="listbox">
                {featuredProjects.map((proj) => (
                  <li key={proj.id} role="option">
                    <button
                      type="button"
                      className="projects-dropdown-item"
                      onClick={() => {
                        setDropdownOpen(false);
                        onSelectProject(proj);
                      }}
                    >
                      <span className="projects-item-title">{proj.title}</span>
                      <span className="projects-item-arrow">↗</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
