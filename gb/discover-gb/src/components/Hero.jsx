export default function Hero() {
  return (
    <section className="hero">

      {/* ── Background image ────────────────────────────────────────── */}
      <div className="hero__bg">
        <img
          src="/images/pic5.jpg"
          alt="Karakoram mountains, Gilgit-Baltistan"
        />
      </div>

      <div className="hero__overlay" />

      <div className="hero__content">
        <div className="container">
          <div className="hero__inner">

            <div className="hero__text">
              <div className="hero__eyebrow">
                <span className="hero__eyebrow-dot" />
                Pakistan's Last Frontier · Home of K2
              </div>

              <h1 className="hero__title">
                Where <em>Mountains</em><br />
                Touch the Sky
              </h1>

              <p className="hero__desc">
                Explore Gilgit-Baltistan — land of glaciers, ancient Silk Road
                forts, 8,000m peaks, and cultures that have endured for millennia.
              </p>

              <div className="hero__actions">
                <a href="#destinations" className="btn btn-primary btn-lg">
                  Explore Destinations
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </a>
                <a href="#plan" className="btn btn-ghost-white btn-lg">
                  Plan My Trip
                </a>
              </div>
            </div>

            <div className="hero__stats">
              {[
                { num: '8',      label: 'of the World\'s 14 Highest Peaks' },
                { num: '5,000+', label: 'km of Trekking Trails' },
                { num: '23',     label: 'Distinct Languages & Dialects' },
              ].map(stat => (
                <div key={stat.label} className="hero__stat">
                  <span className="hero__stat-num">{stat.num}</span>
                  <p className="hero__stat-label">{stat.label}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <div className="hero__scroll-line" />
        <span className="hero__scroll-text">Scroll</span>
      </div>

    </section>
  )
}