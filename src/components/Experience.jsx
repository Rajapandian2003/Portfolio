import { Briefcase, Award, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCES, CERTIFICATIONS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function ExperienceCard({ exp }) {
  const { ref, visible } = useReveal(0.1);

  return (
    <article
      ref={ref}
      className={`exp_card reveal ${visible ? 'is-visible' : ''}`}
    >
      <div className="exp_header">
        <div>
          <span className="exp_badge">{exp.badge}</span>
          <h2>{exp.role}</h2>
          <p className="exp_company">
            {exp.company} • <MapPin size={14} /> {exp.location}
          </p>
        </div>
        <span className="exp_period">
          <Calendar size={14} /> {exp.period}
        </span>
      </div>

      <ul className="exp_list">
        {exp.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="tag_row">
        {exp.tags.map((tag) => (
          <span className="tech_tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Experience() {
  const { ref: certRef, visible: certVisible } = useReveal(0.1);

  return (
    <section className="experience_section" id="experience">
      <h1 className="section_title">
        <Briefcase size={32} className="title_icon" /> Experience &amp; Certifications
      </h1>

      <div className="exp_timeline">
        {EXPERIENCES.map((exp) => (
          <ExperienceCard key={exp.id} exp={exp} />
        ))}
      </div>

      <div
        ref={certRef}
        className={`cert_grid reveal ${certVisible ? 'is-visible' : ''}`}
      >
        {CERTIFICATIONS.map((cert) => (
          <div className="cert_card" key={cert.id}>
            <div className="cert_icon">
              <Award size={22} />
            </div>
            <div>
              <h3>{cert.title}</h3>
              <p>{cert.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
