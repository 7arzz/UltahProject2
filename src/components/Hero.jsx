import React from 'react';

export default function Hero() {
  return (
    <section id="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">a love letter in bloom</p>
        <h1 className="hero-title">
          <span className="line1">For You,</span>
          <span className="line2 italic">My Everything</span>
        </h1>
        <p className="hero-sub">Every petal holds a whisper of how much you mean to me.</p>
        <div className="hero-flowers">
          <svg className="hero-flower" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <g className="flower-group">
              <ellipse cx="50" cy="30" rx="12" ry="22" fill="rgba(255,182,193,0.85)" className="petal p1"/>
              <ellipse cx="50" cy="30" rx="12" ry="22" fill="rgba(255,182,193,0.85)" className="petal p2" transform="rotate(60,50,50)"/>
              <ellipse cx="50" cy="30" rx="12" ry="22" fill="rgba(255,182,193,0.85)" className="petal p3" transform="rotate(120,50,50)"/>
              <ellipse cx="50" cy="30" rx="12" ry="22" fill="rgba(255,192,203,0.85)" className="petal p4" transform="rotate(180,50,50)"/>
              <ellipse cx="50" cy="30" rx="12" ry="22" fill="rgba(255,192,203,0.85)" className="petal p5" transform="rotate(240,50,50)"/>
              <ellipse cx="50" cy="30" rx="12" ry="22" fill="rgba(255,192,203,0.85)" className="petal p6" transform="rotate(300,50,50)"/>
              <circle cx="50" cy="50" r="10" fill="rgba(255,220,180,0.95)"/>
            </g>
          </svg>
        </div>
        <a href="#message" className="scroll-btn">
          <span>Scroll to discover</span>
          <div className="scroll-arrow">↓</div>
        </a>
      </div>
    </section>
  );
}
