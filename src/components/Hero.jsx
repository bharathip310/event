export default function Hero({ timeLeft }) {
  const countdownText = timeLeft
    ? `${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`
    : 'Event Live!';

  return (
    <header className="hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">College Hackathon Network</span>
          <h1>EVENT HUB</h1>
          <p className="hero-subtitle">
            Discover college teams, register fast, and host your next competition with confidence.
          </p>
          <div className="hero-actions">
            <div className="hero-pill">
              <span>Next kickoff</span>
              <strong>{countdownText}</strong>
            </div>
            <a href="#events" className="btn btn-large">
              Explore events
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <p className="hero-card-title">Featured event</p>
            <h2>HACK NEXUS – MIT</h2>
            <p>Chennai | March 15–16, 2026</p>
            <span className="status open">Open</span>
          </div>
        </div>
      </div>
    </header>
  );
}
