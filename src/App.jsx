import React, { useEffect, useRef } from 'react';
import IntroScene from './components/IntroScene';
import Hero from './components/Hero';
import Message from './components/Message';
import Reasons from './components/Reasons';
import Garden from './components/Garden';
import Memories from './components/Memories';
import Finale from './components/Finale';
import Footer from './components/Footer';

function App() {
  const starfieldRef = useRef(null);

  useEffect(() => {
    const container = starfieldRef.current;
    if (!container || container.childElementCount > 0) return;

    const STAR_COUNT = 60;
    const types = ['', 'star--warm', 'star--cool'];
    const frag = document.createDocumentFragment();

    for (let i = 0; i < STAR_COUNT; i++) {
      const star = document.createElement('div');
      const typeClass = types[Math.floor(Math.random() * types.length)];
      star.className = `star${typeClass ? ' ' + typeClass : ''}`;

      const size = Math.random() * 2.5 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = Math.random() * 4 + 2;
      const delay = Math.random() * 5;

      star.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}%;
        top: ${y}%;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
      `;
      frag.appendChild(star);
    }
    container.appendChild(frag);
  }, []);

  return (
    <>
      {/* ===== GLOBAL CINEMATIC BACKGROUND (fixed, z=-10, one unified layer) ===== */}
      <div id="global-bg-layer" aria-hidden="true"></div>

      {/* ===== ANIMATED STARFIELD (fixed, z=-9, behind everything except bg) ===== */}
      <div id="starfield-layer" ref={starfieldRef} aria-hidden="true"></div>

      {/* ===== INTRO SCENE ===== */}
      <IntroScene />

      {/* Fixed ambient layers — live at body level so they cover ALL sections */}
      <div className="cinematic-vignette"></div>
      <canvas id="particle-canvas"></canvas>
      <div id="falling-petals"></div>

      {/* ===== MAIN WEBSITE ===== */}
      <div id="main-site" className="hidden">
        <Hero />
        <Message />
        <Reasons />
        <Garden />
        <Memories />
        <Finale />
        <Footer />
      </div>
    </>
  );
}

export default App;
