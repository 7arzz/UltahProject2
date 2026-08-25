import React from 'react';

export default function IntroScene() {
  return (
    <div id="intro-scene">
      <canvas id="particle-canvas-intro"></canvas>
      <div id="gift-wrapper">
        <div id="gift-container" onClick={() => window.openGift && window.openGift()}>
          <div id="gift-box">
            <div className="gift-lid">
              <div className="ribbon-h"></div>
              <div className="ribbon-v"></div>
              <div className="bow">
                <div className="bow-left"></div>
                <div className="bow-right"></div>
                <div className="bow-center"></div>
              </div>
            </div>
            <div className="gift-body">
              <div className="ribbon-body-h"></div>
              <div className="ribbon-body-v"></div>
            </div>
          </div>
          <p className="gift-hint">✨ tap to open ✨</p>
        </div>
        <div id="bloom-container"></div>
      </div>
      <div id="petal-rain-intro"></div>
      <div id="intro-overlay"></div>
    </div>
  );
}
