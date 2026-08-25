import React from 'react';

export default function Memories() {
  return (
    <section id="memories">
      <div className="section-inner">
        <p className="section-eyebrow">captured in time</p>
        <h2 className="section-title">Your Beautiful<br/><em>Pictures</em></h2>
        <div className="gallery-grid">
          <div className="gallery-card glass gc1"><img src="/assets/images/img1.jpeg" className="gallery-img" alt="Photo 1" /><div className="gallery-caption">you</div></div>
          <div className="gallery-card glass gc2"><img src="/assets/images/img2.jpeg" className="gallery-img" alt="Photo 2" /><div className="gallery-caption">are</div></div>
          <div className="gallery-card glass gc3"><img src="/assets/images/img3.jpeg" className="gallery-img" alt="Photo 3" /><div className="gallery-caption">so</div></div>
          <div className="gallery-card glass gc4"><img src="/assets/images/img4.jpeg" className="gallery-img" alt="Photo 4" /><div className="gallery-caption">beautiful</div></div>
        </div>
      </div>
    </section>
  );
}
