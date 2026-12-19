import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

export default function ProjectFileModal({ project, onClose, onOpenCaseStudy }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="pf-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="pf-modal-title">
      <div className="pf-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="pf-modal-top">
          <span className="pf-modal-label">Project file</span>
          <button
            type="button"
            className="pf-modal-close"
            onClick={onClose}
            aria-label="Close project file"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        <div className="pf-modal-meta">
          {project.category} / {project.year}
        </div>

        <h2 id="pf-modal-title" className="pf-modal-title">
          {project.title}
        </h2>

        <p className="pf-modal-summary">{project.summary}</p>

        <hr className="pf-modal-divider" />

        <div className="pf-modal-role-title">{project.roleTitle}</div>
        <p className="pf-modal-role-desc">{project.roleSummary}</p>

        <div className="pf-modal-tags">
          {project.stack.slice(0, 5).map((tag) => (
            <span key={tag} className="pf-modal-tag">
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="pf-modal-cta"
          onClick={() => onOpenCaseStudy(project.slug)}
        >
          <span>Read the case study</span>
          <ArrowUpRight size={18} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
