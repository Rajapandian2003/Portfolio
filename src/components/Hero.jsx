import { useEffect, useState } from 'react';
import { Sparkles, ChevronsDown, Terminal, Briefcase } from 'lucide-react';
import LazyVideo from './LazyVideo';
import { HERO_ROLES } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="main">
        <div className="main_info hero_enter">
          <div className="main_info_title">
            <Sparkles size={16} />
            <span>AWS Cloud Practitioner • DevOps Engineer</span>
          </div>

          <h1>
            Hello...<span className="gradient"> I Am</span>
            <span className="gradient"> Rajapandian</span>
          </h1>

          <div className="dynamic_role" aria-live="polite">
            <Terminal size={16} />
            <span key={HERO_ROLES[roleIndex]} className="role_fade">
              {HERO_ROLES[roleIndex]}
            </span>
          </div>

          <p>
            DevOps Engineer with hands-on experience deploying and managing
            applications on AWS (EC2, S3, IAM, Lambda, ECR, CloudWatch,
            Amplify), building CI/CD pipelines in Jenkins, GitHub Actions, and
            AWS CodePipeline, and containerizing workloads with Docker and
            Kubernetes. MCA graduate focused on Linux administration, shell
            scripting, and reliable cloud automation.
          </p>

          <div className="hero_actions">
            <a href="#experience" className="hero_btn primary_btn">
              <Briefcase size={16} />
              <span>Experience</span>
            </a>
            <a href="#project" className="hero_btn secondary_btn">
              <span>Explore Projects</span>
            </a>
          </div>
        </div>

        {/* Keep mix-blend-mode video outside transform/opacity stacking contexts */}
        <div className="main_vid">
          <LazyVideo
            src="/assets/videos/hero-video.mp4"
            poster="/assets/videos/hero-poster.webp"
            eager
          />
        </div>
      </section>

      <div className="scroll_down">
        <a href="#aboutme" aria-label="Scroll down to About section">
          <ChevronsDown size={28} />
        </a>
      </div>
    </>
  );
}
