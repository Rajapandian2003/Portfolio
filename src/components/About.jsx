import { Globe } from 'lucide-react';
import { ABOUT_CARDS } from '../data/portfolioData';
import LazyVideo from './LazyVideo';

export default function About() {
  return (
    <section className="about" id="aboutme">
      <h1 className="section_title">About Me</h1>
      <div className="about_cards">
        {ABOUT_CARDS.map((card) => (
          <div className={`card card-${card.variant}`} key={card.id}>
            {card.badge && (
              <span className="card_badge">
                <Globe size={13} /> {card.badge}
              </span>
            )}
            {card.video ? (
              <LazyVideo src={card.video} poster={card.poster} />
            ) : (
              <img
                src={card.image}
                alt={card.alt}
                loading="lazy"
                decoding="async"
              />
            )}
            <div className="card_content">
              <h1>{card.title}</h1>
              <p>{card.description}</p>
              {card.highlights && (
                <div className="card_highlights">
                  {card.highlights.map((item) => (
                    <span className="card_pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
