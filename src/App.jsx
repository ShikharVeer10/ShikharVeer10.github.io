import React, { useState, useEffect } from 'react';
import SpotlightBg from './components/SpotlightBg';
import ProjectPreview from './components/ProjectPreview';
import ProjectDrawer from './components/ProjectDrawer';
import ProjectFileModal from './components/ProjectFileModal';
import ProjectCaseStudy from './components/ProjectCaseStudy';
import BlogPost from './components/BlogPost';
import Intro from './components/Intro';
import DeskCompanion from './components/DeskCompanion';
import Work from './components/Work';
import Publications from './components/Publications';
import Journey from './components/Journey';
import Blogs from './components/Blogs';
import GitHubActivity from './components/GitHubActivity';
import Achievements from './components/Achievements';
import Toolkit from './components/Toolkit';
import Footer from './components/Footer';
import { blogs, caseStudyProjects } from './data';

function getSlugFromPath() {
  const path = window.location.pathname;
  const hash = window.location.hash;
  
  // Support both /blogs/:slug and #/blogs/:slug
  const pathMatch = path.match(/\/blogs\/([a-zA-Z0-9_-]+)/);
  if (pathMatch) return pathMatch[1];

  const hashMatch = hash.match(/#\/blogs\/([a-zA-Z0-9_-]+)/);
  if (hashMatch) return hashMatch[1];

  return null;
}

function getProjectSlugFromPath() {
  const path = window.location.pathname;
  const hash = window.location.hash;

  const pathMatch = path.match(/\/projects\/([a-zA-Z0-9_-]+)/);
  if (pathMatch) return pathMatch[1];

  const hashMatch = hash.match(/#\/projects\/([a-zA-Z0-9_-]+)/);
  if (hashMatch) return hashMatch[1];

  return null;
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectFile, setProjectFile] = useState(null);
  
  // Active blog slug for dedicated page view (/blogs/:slug)
  const [currentBlogSlug, setCurrentBlogSlug] = useState(getSlugFromPath);
  // Active project case study slug (/projects/:slug)
  const [currentProjectSlug, setCurrentProjectSlug] = useState(getProjectSlugFromPath);
  
  // Interactive highlighting states
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeProjectStack, setActiveProjectStack] = useState(null);

  // Mouse coordinate tracker for spotlight grid & floating previews
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Listen to popstate (browser Back / Forward navigation)
  useEffect(() => {
    const handleLocationChange = () => {
      const slug = getSlugFromPath();
      const projSlug = getProjectSlugFromPath();
      setCurrentBlogSlug(slug);
      setCurrentProjectSlug(projSlug);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
      document.documentElement.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
      document.documentElement.classList.remove('dark-mode');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleHoverProject = (project) => {
    if (project) {
      setHoveredProject(project);
      setActiveProjectStack(project.stack);
    } else {
      setHoveredProject(null);
      setActiveProjectStack(null);
    }
  };

  // Navigate to a blog article
  const handleSelectBlog = (slug) => {
    const targetUrl = `/blogs/${slug}`;
    try {
      window.history.pushState({ slug }, '', targetUrl);
    } catch (e) {
      // Fallback for file:// or restricted environments
      window.location.hash = `/blogs/${slug}`;
    }
    setCurrentBlogSlug(slug);
    window.scrollTo(0, 0);
  };

  // Navigate to a project case study page
  const handleSelectCaseStudy = (slug) => {
    const targetUrl = `/projects/${slug}`;
    try {
      window.history.pushState({ projectSlug: slug }, '', targetUrl);
    } catch (e) {
      window.location.hash = `/projects/${slug}`;
    }
    setProjectFile(null);
    setCurrentBlogSlug(null);
    setCurrentProjectSlug(slug);
    window.scrollTo(0, 0);
  };

  // Navigate back to the home page or writing section
  const handleBackToHome = (target = '/') => {
    try {
      window.history.pushState({}, '', target);
    } catch (e) {
      window.location.hash = target.replace('/', '');
    }
    setCurrentBlogSlug(null);
    setCurrentProjectSlug(null);

    if (target.includes('#blogs')) {
      setTimeout(() => {
        const el = document.getElementById('blogs');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeBlog = blogs.find((b) => b.slug === currentBlogSlug);
  const activeProjectIndex = caseStudyProjects.findIndex((p) => p.slug === currentProjectSlug);
  const activeCaseStudy = activeProjectIndex >= 0 ? caseStudyProjects[activeProjectIndex] : null;
  const nextCaseStudy = activeProjectIndex >= 0
    ? caseStudyProjects[(activeProjectIndex + 1) % caseStudyProjects.length]
    : null;

  return (
    <>
      {/* Dynamic Cursor Spotlight Grid Background */}
      <SpotlightBg />

      {currentProjectSlug ? (
        /* Dedicated Standalone Project Case Study Page */
        <ProjectCaseStudy
          project={activeCaseStudy}
          nextProject={nextCaseStudy}
          onBack={handleBackToHome}
          onSelectProject={handleSelectCaseStudy}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      ) : currentBlogSlug ? (
        /* Dedicated Standalone Blog Post Page */
        <BlogPost 
          blog={activeBlog} 
          onBack={handleBackToHome}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      ) : (
        /* Main Portfolio Home Page */
        <div className="page-wrapper">
          
          {/* 1. Intro Identity Block & Manifesto */}
          <Intro
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenProjectFile={setProjectFile}
          />

          {/* 2. Selected Work List */}
          <Work 
            onSelectProject={setSelectedProject}
            hoveredSkill={hoveredSkill}
            onHoverProject={handleHoverProject}
          />

          {/* 3. Publications */}
          <Publications />

          {/* 4. Journey (Experience & Education) */}
          <Journey />

          {/* 5. Blogs (SlideForge & AetherMind) */}
          <Blogs onSelectBlog={handleSelectBlog} />

          {/* 6. GitHub Contribution Activity */}
          <GitHubActivity username="ShikharVeer10" />

          {/* 7. Achievements */}
          <Achievements />

          {/* 8. Toolkit with connected highlighting */}
          <Toolkit 
            activeProjectStack={activeProjectStack}
            onHoverSkill={setHoveredSkill}
          />

          {/* 9. Clean footer availability info */}
          <Footer />

          {/* Interactive Desk Companion */}
          <DeskCompanion mousePos={mousePos} />

        </div>
      )}

      {/* Slide-out Specification Panel for Work Projects */}
      <ProjectDrawer 
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Project File Preview Modal */}
      <ProjectFileModal
        project={projectFile}
        onClose={() => setProjectFile(null)}
        onOpenCaseStudy={handleSelectCaseStudy}
      />

      {/* Floating Mouse Preview Box */}
      <ProjectPreview 
        project={hoveredProject} 
        x={mousePos.x} 
        y={mousePos.y} 
      />
    </>
  );
}
