import React from 'react';

export default function Garden() {
  return (
    <section id="garden">
      <div className="garden-bg"></div>
      <div className="section-inner">
        <p className="section-eyebrow">our secret garden</p>
        <h2 className="section-title garden-title">A Garden Grown<br/><em>Just For You</em></h2>
        <div className="flower-garden">
          <div className="garden-flower gf1"><div className="gf-bloom">🌹</div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Rose</strong><span>Endless Love</span></div></div>
          <div className="garden-flower gf2"><div className="gf-bloom">🌸</div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Cherry Blossom</strong><span>Gentle Beauty</span></div></div>
          <div className="garden-flower gf3"><div className="gf-bloom">🪷</div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Lotus</strong><span>Pure Heart</span></div></div>
          <div className="garden-flower gf4"><div className="gf-bloom">🌺</div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Hibiscus</strong><span>Delicate Passion</span></div></div>
          <div className="garden-flower gf5"><div className="gf-bloom">🌼</div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Daisy</strong><span>True Devotion</span></div></div>
          <div className="garden-flower gf6"><div className="gf-bloom">🌷</div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Tulip</strong><span>Perfect Happiness</span></div></div>
          <div className="garden-flower gf7"><div className="gf-bloom">🌻</div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Sunflower</strong><span>Warmth & Joy</span></div></div>
        </div>
        <p className="garden-note">✨ hover each flower to discover its meaning ✨</p>
      </div>
    </section>
  );
}
