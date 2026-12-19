import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data';

const TOC_ITEMS = [
  { id: 'role', label: 'My role' },
  { id: 'problem', label: 'The problem' },
  { id: 'decisions', label: 'My decisions' },
  { id: 'result', label: 'The result' },
  { id: 'tools', label: 'Tools' }
];

export default function ProjectCaseStudy({ project, nextProject, onBack, onSelectProject, theme, onToggleTheme }) {
  const [activeSection, setActiveSection] = useState('role');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project?.slug]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      for (let i = TOC_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(TOC_ITEMS[i].id);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(TOC_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!project) {
    return (
      <div className="cs-page">
        <div className="cs-container">
          <div className="cs-topbar">
            <button type="button" className="cs-back-link" onClick={() => onBack('/')}>
              <ArrowLeft size={14} />
              <span>Back to portfolio</span>
            </button>
          </div>
          <div style={{ padding: '6rem 0' }}>
            <h1 className="cs-title">Project not found.</h1>
            <p className="cs-subtitle" style={{ marginTop: '1rem' }}>
              The requested case study could not be located.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cs-page">
      <div className="cs-container">
        {/* Top bar */}
        <header className="cs-topbar">
          <button type="button" className="cs-back-link" onClick={() => onBack('/')}>
            <ArrowLeft size={14} />
            <span>Back to portfolio</span>
          </button>
          <div className="cs-topbar-right">
            <span className="cs-topbar-year">{project.year}</span>
            <button
              type="button"
              className="theme-text-btn"
              onClick={onToggleTheme}
              aria-label="Switch visual theme"
            >
              [{theme === 'dark' ? 'Cream' : 'Slate'}]
            </button>
          </div>
        </header>

        {/* Hero header */}
        <section className="cs-hero">
          <div className="cs-eyebrow">{project.category}</div>
          <h1 className="cs-title">{project.title}.</h1>
          <p className="cs-subtitle">{project.summary}</p>

          <div className="cs-meta-row">
            <div className="cs-meta-group">
              <div className="cs-meta-item">
                <span className="cs-meta-label">MY ROLE</span>
                <span className="cs-meta-value">{project.roleTitle}</span>
              </div>
              <div className="cs-meta-item">
                <span className="cs-meta-label">FOCUS</span>
                <span className="cs-meta-value">{project.focus}</span>
              </div>
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-github-btn"
            >
              <span>View source on GitHub</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Visual banner card */}
          <div className="cs-banner">
            <span className="cs-banner-top-label">TECHNICAL OVERVIEW</span>
            <div className="cs-banner-center">
              <div className="cs-banner-glyph" aria-hidden="true">
                <span className="cs-glyph-bar cs-glyph-bar-1" />
                <span className="cs-glyph-core" />
                <span className="cs-glyph-bar cs-glyph-bar-2" />
              </div>
            </div>
            <div className="cs-banner-bottom">
              <span className="cs-banner-caption">{project.heroCaption}</span>
              <span className="cs-banner-word">{project.heroWord}</span>
            </div>
          </div>
        </section>

        {/* Two-column case study body */}
        <div className="cs-body-grid">
          <aside className="cs-toc">
            <div className="cs-toc-heading">IN THIS CASE STUDY</div>
            <nav className="cs-toc-nav" aria-label="Case study sections">
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`cs-toc-link ${activeSection === item.id ? 'is-active' : ''}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>

          <main className="cs-content">
            {/* My role */}
            <section id="role" className="cs-section">
              <div className="cs-eyebrow">MY CONTRIBUTION</div>
              <h2 className="cs-section-heading">{project.contributionHeading}</h2>
              <p className="cs-section-text">{project.contributionBody}</p>
            </section>

            {/* The problem */}
            <section id="problem" className="cs-section">
              <div className="cs-eyebrow">THE PROBLEM</div>
              <h2 className="cs-section-heading">{project.problemHeading}</h2>
              <p className="cs-section-text">{project.problemBody}</p>
            </section>

            {/* My decisions */}
            <section id="decisions" className="cs-section">
              <div className="cs-eyebrow">MY DECISIONS</div>
              <h2 className="cs-section-heading">{project.decisionsHeading}</h2>

              <div className="cs-decisions-list">
                {project.decisions.map((item) => (
                  <div key={item.num} className="cs-decision-row">
                    <span className="cs-decision-num">{item.num}</span>
                    <p className="cs-decision-text">
                      <strong>{item.title}</strong> {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="cs-workflow-strip">
                {project.workflowSteps.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="cs-workflow-step">{step}</span>
                    {idx < project.workflowSteps.length - 1 && (
                      <ArrowRight size={14} className="cs-workflow-arrow" />
                    )}
                  </React.Fragment>
                ))}
              </div>
              <div className="cs-workflow-caption">A simplified view of the workflow.</div>
            </section>

            {/* The result */}
            <section id="result" className="cs-section">
              <div className="cs-result-card">
                <div className="cs-eyebrow">THE RESULT</div>
                <div className="cs-result-big">{project.resultLabel}</div>
                <h3 className="cs-result-heading">{project.resultHeading}</h3>
                <p className="cs-section-text">{project.resultBody}</p>
              </div>
            </section>

            {/* Tools */}
            <section id="tools" className="cs-section">
              <div className="cs-eyebrow">TOOLS BEHIND THE WORK</div>
              <h2 className="cs-section-heading">Tools I used</h2>
              <div className="cs-tools-grid">
                {project.tools.map((tool) => (
                  <span key={tool} className="cs-tool-pill">
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          </main>
        </div>

        {/* Next Project */}
        {nextProject && (
          <div className="cs-next-project">
            <button
              type="button"
              className="cs-next-btn"
              onClick={() => onSelectProject(nextProject.slug)}
            >
              <div>
                <div className="cs-eyebrow">NEXT PROJECT</div>
                <div className="cs-next-title">{nextProject.title}</div>
                <div className="cs-next-sub">{nextProject.summary}</div>
              </div>
              <span className="cs-next-circle" aria-hidden="true">
                <ArrowRight size={18} />
              </span>
            </button>
          </div>
        )}

        {/* Footer CTA */}
        <footer className="cs-footer-cta">
          <div className="cs-footer-cta-grid">
            <div>
              <div className="cs-eyebrow">LET'S TALK</div>
              <h2 className="cs-footer-cta-heading">What are you working on?</h2>
            </div>
            <div className="cs-footer-cta-right">
              <p className="cs-section-text">
                I'm interested in roles and projects where I can own ML pipelines, backend systems, and reliable AI engineering.
              </p>
              <div className="cs-footer-cta-actions">
                <a href={`mailto:${personalInfo.email}?subject=Discussing%20a%20role`} className="cs-cta-primary">
                  <span>Discuss a role</span>
                  <ArrowUpRight size={14} />
                </a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="cs-cta-secondary">
                  <span>GitHub</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
              <a href={`mailto:${personalInfo.email}`} className="cs-footer-email">
                {personalInfo.email}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
