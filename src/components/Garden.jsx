import React from 'react';

/* ── SVG Bunga ─────────────────────────────────────────────── */

// 1. Rose – merah gelap romantis
const RoseSVG = () => (
  <svg viewBox="0 0 80 80" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="40" cy="22" rx="12" ry="18" fill="#c0143c" opacity="0.9" transform="rotate(0,40,40)"/>
      <ellipse cx="40" cy="22" rx="12" ry="18" fill="#d4264e" opacity="0.85" transform="rotate(51.4,40,40)"/>
      <ellipse cx="40" cy="22" rx="12" ry="18" fill="#b01035" opacity="0.9" transform="rotate(102.8,40,40)"/>
      <ellipse cx="40" cy="22" rx="12" ry="18" fill="#c8183f" opacity="0.85" transform="rotate(154.2,40,40)"/>
      <ellipse cx="40" cy="22" rx="12" ry="18" fill="#d42050" opacity="0.9" transform="rotate(205.6,40,40)"/>
      <ellipse cx="40" cy="22" rx="12" ry="18" fill="#b8143a" opacity="0.85" transform="rotate(257.0,40,40)"/>
      <ellipse cx="40" cy="22" rx="12" ry="18" fill="#cc1842" opacity="0.9" transform="rotate(308.4,40,40)"/>
      <ellipse cx="40" cy="29" rx="8" ry="12" fill="#e03060" opacity="0.9" transform="rotate(25,40,40)"/>
      <ellipse cx="40" cy="29" rx="8" ry="12" fill="#d42858" opacity="0.9" transform="rotate(85,40,40)"/>
      <ellipse cx="40" cy="29" rx="8" ry="12" fill="#e03565" opacity="0.9" transform="rotate(145,40,40)"/>
      <ellipse cx="40" cy="29" rx="8" ry="12" fill="#c82450" opacity="0.9" transform="rotate(205,40,40)"/>
      <ellipse cx="40" cy="29" rx="8" ry="12" fill="#d82d5c" opacity="0.9" transform="rotate(265,40,40)"/>
      <ellipse cx="40" cy="29" rx="8" ry="12" fill="#e03060" opacity="0.9" transform="rotate(325,40,40)"/>
      <circle cx="40" cy="40" r="9" fill="#f06080"/>
      <circle cx="40" cy="40" r="5" fill="#ff8fa3"/>
      <circle cx="38" cy="38" r="2" fill="#ffb3c1" opacity="0.7"/>
    </g>
  </svg>
);

// 2. Cherry Blossom – merah muda pastel
const CherryBlossomSVG = () => (
  <svg viewBox="0 0 80 80" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="40" cy="20" rx="10" ry="16" fill="#f4a7b9" transform="rotate(0,40,40)"/>
      <ellipse cx="40" cy="20" rx="10" ry="16" fill="#f9bccb" transform="rotate(72,40,40)"/>
      <ellipse cx="40" cy="20" rx="10" ry="16" fill="#f2a0b4" transform="rotate(144,40,40)"/>
      <ellipse cx="40" cy="20" rx="10" ry="16" fill="#f7b5c4" transform="rotate(216,40,40)"/>
      <ellipse cx="40" cy="20" rx="10" ry="16" fill="#f0a0b0" transform="rotate(288,40,40)"/>
      <line x1="40" y1="40" x2="40" y2="26" stroke="#e07090" strokeWidth="1" transform="rotate(0,40,40)" opacity="0.5"/>
      <line x1="40" y1="40" x2="40" y2="26" stroke="#e07090" strokeWidth="1" transform="rotate(72,40,40)" opacity="0.5"/>
      <line x1="40" y1="40" x2="40" y2="26" stroke="#e07090" strokeWidth="1" transform="rotate(144,40,40)" opacity="0.5"/>
      <line x1="40" y1="40" x2="40" y2="26" stroke="#e07090" strokeWidth="1" transform="rotate(216,40,40)" opacity="0.5"/>
      <line x1="40" y1="40" x2="40" y2="26" stroke="#e07090" strokeWidth="1" transform="rotate(288,40,40)" opacity="0.5"/>
      <circle cx="40" cy="40" r="7" fill="#ffd6e0"/>
      <circle cx="40" cy="40" r="4" fill="#ffb3c6"/>
      <circle cx="38.5" cy="38.5" r="1.5" fill="#fff" opacity="0.8"/>
      <circle cx="40" cy="33" r="1.5" fill="#f4a0b0"/>
      <circle cx="46" cy="36" r="1.5" fill="#f4a0b0"/>
      <circle cx="44" cy="43" r="1.5" fill="#f4a0b0"/>
      <circle cx="36" cy="43" r="1.5" fill="#f4a0b0"/>
      <circle cx="34" cy="36" r="1.5" fill="#f4a0b0"/>
    </g>
  </svg>
);

// 3. Lotus – ungu/lavender
const LotusSVG = () => (
  <svg viewBox="0 0 80 80" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="40" cy="52" rx="14" ry="10" fill="#c9a0dc" transform="rotate(-30,40,40)"/>
      <ellipse cx="40" cy="52" rx="14" ry="10" fill="#b58ed0" transform="rotate(30,40,40)"/>
      <ellipse cx="40" cy="22" rx="9" ry="19" fill="#d4a8e8" transform="rotate(-20,40,40)"/>
      <ellipse cx="40" cy="22" rx="9" ry="19" fill="#bf96d8" transform="rotate(20,40,40)"/>
      <ellipse cx="40" cy="22" rx="9" ry="19" fill="#c8a0e0" transform="rotate(0,40,40)"/>
      <ellipse cx="40" cy="24" rx="7" ry="15" fill="#e0bef4" transform="rotate(-40,40,40)"/>
      <ellipse cx="40" cy="24" rx="7" ry="15" fill="#d8b0ee" transform="rotate(40,40,40)"/>
      <ellipse cx="40" cy="40" rx="9" ry="7" fill="#f0d080"/>
      <circle cx="40" cy="39" r="5" fill="#f8e090"/>
      <circle cx="39" cy="38" r="2" fill="#fff8cc" opacity="0.8"/>
    </g>
  </svg>
);

// 4. Hibiscus – merah/oranye cerah
const HibiscusSVG = () => (
  <svg viewBox="0 0 80 80" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="40" cy="19" rx="11" ry="20" fill="#e8344a" transform="rotate(0,40,40)"/>
      <ellipse cx="40" cy="19" rx="11" ry="20" fill="#d42e42" transform="rotate(72,40,40)"/>
      <ellipse cx="40" cy="19" rx="11" ry="20" fill="#f03c52" transform="rotate(144,40,40)"/>
      <ellipse cx="40" cy="19" rx="11" ry="20" fill="#cc2c40" transform="rotate(216,40,40)"/>
      <ellipse cx="40" cy="19" rx="11" ry="20" fill="#e8344a" transform="rotate(288,40,40)"/>
      <line x1="40" y1="22" x2="40" y2="40" stroke="#ff6070" strokeWidth="1.5" opacity="0.5" transform="rotate(0,40,40)"/>
      <line x1="40" y1="22" x2="40" y2="40" stroke="#ff6070" strokeWidth="1.5" opacity="0.5" transform="rotate(72,40,40)"/>
      <line x1="40" y1="22" x2="40" y2="40" stroke="#ff6070" strokeWidth="1.5" opacity="0.5" transform="rotate(144,40,40)"/>
      <line x1="40" y1="22" x2="40" y2="40" stroke="#ff6070" strokeWidth="1.5" opacity="0.5" transform="rotate(216,40,40)"/>
      <line x1="40" y1="22" x2="40" y2="40" stroke="#ff6070" strokeWidth="1.5" opacity="0.5" transform="rotate(288,40,40)"/>
      <rect x="38.5" y="28" width="3" height="16" rx="1.5" fill="#8b0000"/>
      <circle cx="40" cy="27" r="4" fill="#ff4060"/>
      <circle cx="40" cy="27" r="2" fill="#ffaaaa"/>
    </g>
  </svg>
);

// 5. Daisy – putih lembut dengan inti kuning
const DaisySVG = () => (
  <svg viewBox="0 0 80 80" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f8f0e8" transform="rotate(0,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f2eade" transform="rotate(30,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f8f0e8" transform="rotate(60,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f0e8da" transform="rotate(90,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f8f0e8" transform="rotate(120,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f2eade" transform="rotate(150,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f8f0e8" transform="rotate(180,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f0e8da" transform="rotate(210,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f8f0e8" transform="rotate(240,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f2eade" transform="rotate(270,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f8f0e8" transform="rotate(300,40,40)"/>
      <ellipse cx="40" cy="19" rx="7" ry="18" fill="#f0e8da" transform="rotate(330,40,40)"/>
      <circle cx="40" cy="40" r="11" fill="#f4c430"/>
      <circle cx="40" cy="40" r="8"  fill="#f6d050"/>
      <circle cx="38" cy="38" r="3"  fill="#f8e070" opacity="0.7"/>
    </g>
  </svg>
);

// 6. Tulip – ungu/magenta
const TulipSVG = () => (
  <svg viewBox="0 0 80 80" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="40" cy="24" rx="10" ry="22" fill="#c040a0"/>
      <ellipse cx="29" cy="28" rx="10" ry="20" fill="#a83088" transform="rotate(-15,29,28)"/>
      <ellipse cx="51" cy="28" rx="10" ry="20" fill="#b83898" transform="rotate(15,51,28)"/>
      <ellipse cx="37" cy="20" rx="4" ry="10" fill="#d860c0" opacity="0.5"/>
      <ellipse cx="40" cy="44" rx="12" ry="5" fill="#8b2070"/>
    </g>
  </svg>
);

// 7. Sunflower – kuning cerah
const SunflowerSVG = () => (
  <svg viewBox="0 0 80 80" width="56" height="56" xmlns="http://www.w3.org/2000/svg">
    <g>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(0,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(22.5,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(45,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(67.5,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(90,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(112.5,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(135,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(157.5,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(180,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(202.5,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(225,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(247.5,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(270,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(292.5,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f9c22e" transform="rotate(315,40,40)"/>
      <ellipse cx="40" cy="16" rx="7" ry="16" fill="#f7bc28" transform="rotate(337.5,40,40)"/>
      <circle cx="40" cy="40" r="13" fill="#5c3010"/>
      <circle cx="40" cy="40" r="10" fill="#7a4418"/>
      <circle cx="40" cy="33" r="1.5" fill="#4a2808"/>
      <circle cx="45" cy="35" r="1.5" fill="#4a2808"/>
      <circle cx="47" cy="40" r="1.5" fill="#4a2808"/>
      <circle cx="45" cy="45" r="1.5" fill="#4a2808"/>
      <circle cx="40" cy="47" r="1.5" fill="#4a2808"/>
      <circle cx="35" cy="45" r="1.5" fill="#4a2808"/>
      <circle cx="33" cy="40" r="1.5" fill="#4a2808"/>
      <circle cx="35" cy="35" r="1.5" fill="#4a2808"/>
      <circle cx="40" cy="40" r="2"   fill="#3e2005"/>
    </g>
  </svg>
);

/* ── Komponen Garden ────────────────────────────────────────── */

export default function Garden() {
  return (
    <section id="garden">
      <div className="garden-bg"></div>
      <div className="section-inner">
        <p className="section-eyebrow">our secret garden</p>
        <h2 className="section-title garden-title">A Garden Grown<br/><em>Just For You</em></h2>
        <div className="flower-garden">
          <div className="garden-flower gf1"><div className="gf-bloom"><RoseSVG/></div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Rose</strong><span>Endless Love</span></div></div>
          <div className="garden-flower gf2"><div className="gf-bloom"><CherryBlossomSVG/></div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Cherry Blossom</strong><span>Gentle Beauty</span></div></div>
          <div className="garden-flower gf3"><div className="gf-bloom"><LotusSVG/></div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Lotus</strong><span>Pure Heart</span></div></div>
          <div className="garden-flower gf4"><div className="gf-bloom"><HibiscusSVG/></div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Hibiscus</strong><span>Delicate Passion</span></div></div>
          <div className="garden-flower gf5"><div className="gf-bloom"><DaisySVG/></div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Daisy</strong><span>True Devotion</span></div></div>
          <div className="garden-flower gf6"><div className="gf-bloom"><TulipSVG/></div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Tulip</strong><span>Perfect Happiness</span></div></div>
          <div className="garden-flower gf7"><div className="gf-bloom"><SunflowerSVG/></div><div className="gf-stem"></div><div className="gf-tooltip glass"><strong>Sunflower</strong><span>Warmth &amp; Joy</span></div></div>
        </div>
        <p className="garden-note">✨ hover each flower to discover its meaning ✨</p>
      </div>
    </section>
  );
}
