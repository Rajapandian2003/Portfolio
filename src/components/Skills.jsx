import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import {
  AwsLogo,
  DockerLogo,
  KubernetesLogo,
  JenkinsLogo,
  ActionsLogo,
  PipelineLogo,
  LinuxLogo,
  ShellLogo,
  CPanelLogo,
} from './TechLogos';

const ROW_ONE_LOGOS = [
  {
    name: 'AWS',
    category: 'cloud',
    detail: 'EC2, S3, IAM, VPC, ECR, Lambda, Amplify, CloudWatch, Lightsail',
    icon: AwsLogo,
  },
  {
    name: 'Docker',
    category: 'devops',
    detail: 'Multi-stage Dockerfiles, custom images & container management',
    icon: DockerLogo,
  },
  {
    name: 'Kubernetes',
    category: 'devops',
    detail: 'Container orchestration, pods, services & deployments',
    icon: KubernetesLogo,
  },
  {
    name: 'Jenkins',
    category: 'devops',
    detail: 'Freestyle & Declarative CI/CD pipelines with GitHub webhooks',
    icon: JenkinsLogo,
  },
  {
    name: 'GitHub Actions',
    category: 'devops',
    detail: 'Automated build, test & cloud deployment workflows',
    icon: ActionsLogo,
  },
  {
    name: 'CodePipeline',
    category: 'devops',
    detail: 'End-to-end AWS CI/CD release automation',
    icon: PipelineLogo,
  },
  {
    name: 'Linux',
    category: 'devops',
    detail: 'Server administration, permissions, systemd & troubleshooting',
    icon: LinuxLogo,
  },
  {
    name: 'Shell & CRON',
    category: 'devops',
    detail: 'Automated daily/weekly DB backup scripts & scheduled jobs',
    icon: ShellLogo,
  },
  {
    name: 'cPanel',
    category: 'devops',
    detail: 'Hosting environments, domains & server configuration',
    icon: CPanelLogo,
  },
];

const ROW_TWO_LOGOS = [
  {
    name: 'Git',
    category: 'web',
    detail: 'Branching, tagging with commit SHA & version traceability',
    src: '/assets/images/skill-git.webp',
  },
  {
    name: 'GitHub',
    category: 'web',
    detail: 'Repositories, pull requests, CI triggers & collaboration',
    src: '/assets/images/skill-7.webp',
  },
  {
    name: 'React',
    category: 'web',
    detail: 'Component-driven UI, hooks, lazy loading & Vite builds',
    src: '/assets/images/skill-react.webp',
  },
  {
    name: 'HTML5',
    category: 'web',
    detail: 'Semantic markup & accessible web structure',
    src: '/assets/images/skill-html.webp',
  },
  {
    name: 'CSS3',
    category: 'web',
    detail: 'Responsive Grid/Flexbox, glassmorphism & GPU animations',
    src: '/assets/images/skill-css.webp',
  },
  {
    name: 'JavaScript',
    category: 'web',
    detail: 'Modern ES6+, DOM manipulation & async workflows',
    src: '/assets/images/skill-js.webp',
  },
  {
    name: 'Python',
    category: 'web',
    detail: 'Automation scripts & algorithmic problem solving',
    src: '/assets/images/skill-python.webp',
  },
  {
    name: 'Java',
    category: 'web',
    detail: 'Object-oriented applications & Maven CI/CD builds',
    src: '/assets/images/skill-java.webp',
  },
  {
    name: 'SQL',
    category: 'web',
    detail: 'Relational database queries, schema design & backups',
    src: '/assets/images/skill-sql.webp',
  },
];

function MarqueeTrack({ items, reverse = false, activeTab, selectedTech, onSelect }) {
  const loopItems = [...items, ...items];

  return (
    <div className="marquee_viewport">
      <div className={`marquee_track ${reverse ? 'is-reverse' : ''}`}>
        {loopItems.map((tech, idx) => {
          const IconComp = tech.icon;
          const isCategoryMatch =
            activeTab === 'all' || tech.category === activeTab;
          const isSelected = selectedTech?.name === tech.name;

          return (
            <button
              type="button"
              key={`${tech.name}-${idx}`}
              className={`mini_logo_card ${
                isCategoryMatch ? 'is-match' : 'is-dimmed'
              } ${isSelected ? 'is-selected' : ''}`}
              onClick={() => onSelect(tech)}
              title={`${tech.name}: ${tech.detail}`}
            >
              <div className="mini_logo_media">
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
              </div>
              <span>{tech.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('cloud');
  const [selectedTech, setSelectedTech] = useState(ROW_ONE_LOGOS[0]);

  const currentGroup =
    SKILL_CATEGORIES.find((group) => group.id === activeTab) ||
    SKILL_CATEGORIES[0];

  return (
    <section className="skill_section" id="skill">
      <h1 className="section_title">Skills ⚡</h1>

      {/* Top Row: Image (Left) | Content (Right) */}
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
        </div>
      </div>

      {/* Bottom Row: Dynamic Dual-Track Marquee & Interactive Tech Inspector */}
      <div className="skills_dynamic_showcase" aria-label="All Technical Skill Logos">
        <MarqueeTrack
          items={ROW_ONE_LOGOS}
          activeTab={activeTab}
          selectedTech={selectedTech}
          onSelect={setSelectedTech}
        />
        <MarqueeTrack
          items={ROW_TWO_LOGOS}
          reverse
          activeTab={activeTab}
          selectedTech={selectedTech}
          onSelect={setSelectedTech}
        />

        {selectedTech && (
          <div className="skill_spotlight_bar" key={selectedTech.name}>
            <span className="spotlight_name">{selectedTech.name}</span>
            <span className="spotlight_sep">•</span>
            <span className="spotlight_detail">{selectedTech.detail}</span>
          </div>
        )}
      </div>
    </section>
  );
}
