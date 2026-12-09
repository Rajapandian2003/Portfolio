import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import {
  KubernetesLogo,
  ActionsLogo,
  PipelineLogo,
  LinuxLogo,
} from './TechLogos';

const TECH_LOGOS = [
  { name: 'AWS', src: '/assets/images/skill-aws.webp' },
  { name: 'Docker', src: '/assets/images/skill-5.webp' },
  { name: 'Kubernetes', icon: KubernetesLogo },
  { name: 'Jenkins', src: '/assets/images/skill-7.webp' },
  { name: 'GitHub Actions', icon: ActionsLogo },
  { name: 'CodePipeline', icon: PipelineLogo },
  { name: 'Linux & Bash', icon: LinuxLogo },
  { name: 'Git', src: '/assets/images/skill-git.webp' },
  { name: 'React', src: '/assets/images/skill-react.webp' },
  { name: 'Python', src: '/assets/images/skill-python.webp' },
  { name: 'Java', src: '/assets/images/skill-java.webp' },
  { name: 'SQL', src: '/assets/images/skill-sql.webp' },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('cloud');

  const currentGroup =
    SKILL_CATEGORIES.find((group) => group.id === activeTab) ||
    SKILL_CATEGORIES[0];

  return (
    <section className="skill_section" id="skill">
      <h1 className="section_title">Skills ⚡</h1>

      <div className="skill_box">
        <div className="skill_visual">
          <img
            className="skill_img"
            src="/assets/images/devops-core.webp"
            alt="DevOps CI/CD and Cloud Infinity Architecture"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="coder">
          <h1 className="gradient">DevOps &amp; Cloud</h1>
          <p>
            Focused on building automated CI/CD pipelines, containerized
            microservices, and resilient AWS infrastructure. Comfortable across
            Linux administration, shell scripting, Docker, Kubernetes, Jenkins,
            GitHub Actions, AWS CodePipeline, and modern React development.
          </p>

          <div className="skill_tabs" role="tablist" aria-label="Skill categories">
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeTab === cat.id}
                className={`skill_tab ${activeTab === cat.id ? 'active' : ''}`}
                onClick={() => setActiveTab(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="skill_pills" key={currentGroup.id}>
            {currentGroup.items.map((item) => (
              <span className="skill_pill" key={item}>
                {item}
              </span>
            ))}
          </div>

          <div className="skill_box_logos" aria-label="Core DevOps & Tech Logos">
            {TECH_LOGOS.map((tech) => {
              const IconComp = tech.icon;
              return (
                <div className="mini_logo_card" key={tech.name} title={tech.name}>
                  {IconComp ? (
                    <IconComp />
                  ) : (
                    <img
                      src={tech.src}
                      alt={tech.name}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <span>{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
