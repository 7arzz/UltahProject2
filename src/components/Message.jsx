import React from 'react';

export default function Message() {
  return (
    <section id="message">
      <div className="section-inner">
        <div className="message-card glass">
          <div className="card-flowers-top">
            <span className="inline-flower">🌸</span>
            <span className="inline-flower delay1">🌺</span>
            <span className="inline-flower delay2">🌸</span>
          </div>
          <p className="msg-label">from my heart</p>
          <h2 className="msg-title">You are my<br/><em>wildest dream</em><br/>come true.</h2>
          <p className="msg-body">In a world full of ordinary moments, you are the extraordinary one. The way you laugh, the way you care, the way you simply exist — it fills every corner of my world with something I never knew I needed.</p>
          <p className="msg-body">These flowers are not enough. No words ever could be. But they carry every unspoken feeling I hold for you, pressed between their petals like tiny love letters waiting to be found.</p>
          <div className="msg-signature">— Always yours 🌹</div>
        </div>
      </div>
      <div className="section-petals">
        <div className="s-petal sp1">🌸</div>
        <div className="s-petal sp2">🌺</div>
        <div className="s-petal sp3">🌼</div>
        <div className="s-petal sp4">🌸</div>
        <div className="s-petal sp5">🌷</div>
      </div>
    </section>
  );
}
