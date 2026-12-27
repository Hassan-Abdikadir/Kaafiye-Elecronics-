import { useState } from 'react';
import Typewriter from './Typewriter.jsx';

export default function PageHero3D({
  kicker,
  title,
  highlight,
  typewriterPhrases = [],
  description,
  badges = [],
  image,
  floatingTop,
  floatingBottom,
  cardTitle,
  cardSubtitle,
  accentTag
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 12 });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  return (
    <section className="page-hero-3d-wrap">
      <div
        className="page-hero-3d"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
      >
        <div className="ph-grid-bg" aria-hidden="true" />
        <div className="ph-orb ph-orb-1" aria-hidden="true" />
        <div className="ph-orb ph-orb-2" aria-hidden="true" />

        <div className="ph-content">
          {kicker && (
            <div className="hero-kicker">
              <span className="ph-pulse-dot" />
              <span>{kicker}</span>
            </div>
          )}

          <h1>
            {title} {highlight && <span className="gt">{highlight}</span>}
          </h1>

          {typewriterPhrases.length > 0 && (
            <Typewriter phrases={typewriterPhrases} typingSpeed={55} deletingSpeed={30} pauseMs={1400} />
          )}

          {description && <p className="ph-desc">{description}</p>}

          {badges.length > 0 && (
            <div className="ph-pills">
              {badges.map((b, i) => (
                <span key={i} className="ph-pill">
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="ph-stage">
          {floatingTop && <div className="hero-float-tag t1 ph-float-1">{floatingTop}</div>}
          {floatingBottom && <div className="hero-float-tag t2 ph-float-2">{floatingBottom}</div>}

          <div
            className="ph-card-3d"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            }}
          >
            <div className="ph-card-img-wrap">
              <img src={image} alt={cardTitle || title} decoding="async" />
              {accentTag && <span className="ph-accent-tag">{accentTag}</span>}
            </div>
            {(cardTitle || cardSubtitle) && (
              <div className="ph-card-caption">
                {cardSubtitle && <small>{cardSubtitle}</small>}
                {cardTitle && <strong>{cardTitle}</strong>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
