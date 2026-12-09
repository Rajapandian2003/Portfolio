import { useState } from 'react';
import { ExternalLink, Terminal } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function ProjectCard({ project }) {
  const { ref, visible } = useReveal(0.08);

  return (
    <div className={`project_card reveal ${visible ? 'is-visible' : ''}`} ref={ref}>
      <div className="project_imgbox">
        {project.image ? (
          <img
            src={project.image}
            alt={project.alt}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="terminal_preview" aria-label={project.title}>
            <div className="terminal_bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
              <span className="terminal_title">
                <Terminal size={13} /> {project.terminalBadge}
              </span>
            </div>
            <pre className="terminal_body">
              {project.terminalLines.map((line) => (
                <code key={line}>{line}</code>
              ))}
            </pre>
          </div>
        )}
      </div>

      <div className="project_info">
        <span className="project_cat_pill">{project.category}</span>
        <h1>
          {project.title}
          {project.liveUrl && (
            <>
              {' - '}
              <a
                className="gradient"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Link <ExternalLink size={16} style={{ display: 'inline' }} />
              </a>
            </>
          )}
        </h1>
        <p>{project.description}</p>
        <p>
          <span style={{ color: '#72a1de' }}>Stack Used</span>: {project.tech}
        </p>
        {project.githubUrl && (
          <a
            className="git_btn"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon size={15} />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section className="my_project" id="project">
      <h1 className="section_title">My Projects 💻</h1>

      <div className="filter_tabs" role="tablist" aria-label="Filter projects by category">
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            className={`filter_tab ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="projects_list">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
