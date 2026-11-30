import React, { useState, useEffect } from 'react';
import { FileDown, ExternalLink, X } from 'lucide-react';

const GOOGLE_DRIVE_URL = 'https://drive.google.com/file/d/1rIUULTUeNk8HQOXTqbW4p9ySlNJvMVtM/view';

export function openResumeModal(e) {
  if (e) e.preventDefault();
  window.dispatchEvent(new CustomEvent('open-resume-modal'));
}

export default function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('open-resume-modal', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-resume-modal', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div
      onClick={() => setIsOpen(false)}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.55)',
        backdropFilter: 'blur(4px)',
        padding: '1rem',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Resume Options"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '380px',
          backgroundColor: 'var(--bg-color, #ffffff)',
          color: 'var(--text-color, #111827)',
          border: '1px solid var(--border-color, #e5e7eb)',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
          position: 'relative',
        }}
      >
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '0.85rem',
            right: '0.85rem',
            background: 'transparent',
            border: 'none',
            color: 'inherit',
            opacity: 0.6,
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={18} />
        </button>

        <h3 style={{ margin: '0 0 0.35rem 0', fontSize: '1.1rem', fontWeight: 600 }}>
          Resume Options
        </h3>
        <p style={{ margin: '0 0 1.25rem 0', fontSize: '0.875rem', opacity: 0.75 }}>
          Choose how you would like to access the resume:
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <a
            href={GOOGLE_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="resume-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              width: '100%',
              margin: 0,
              boxSizing: 'border-box',
              textDecoration: 'none',
            }}
          >
            <ExternalLink size={15} />
            <span>View on Google Drive</span>
          </a>

          <a
            href="/resume.pdf"
            download="Shikhar_Veeramachineni_Resume.pdf"
            onClick={() => setIsOpen(false)}
            className="resume-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              width: '100%',
              margin: 0,
              boxSizing: 'border-box',
              textDecoration: 'none',
            }}
          >
            <FileDown size={15} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
