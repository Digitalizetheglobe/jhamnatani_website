"use client";

export default function Overview() {
  return (
    <section id="overview" className="overview-gale-section" data-bg="#ffffff" data-ink="#1c1714">
      <div className="overview-gale-container">
        {/* Rounded Image Banner shifted to the right so card overlaps half-in, half-out */}
        <div
          className="overview-gale-image-banner"
          style={{ backgroundImage: `url(/assets/landingpage/ace-ayodhya/hero.webp)` }}
        >
          {/* Subtle dark gradient overlay for optimal photo contrast */}
          <div className="overview-gale-backdrop" />
        </div>

        {/* White Card: Half on image, half outside image with large rounded corners */}
        <div className="overview-gale-card">
          <h2 className="overview-gale-title">
            Welcome to Ace Ayodhya, <br />
            <span className="title-accent">Choose Sukoon in Thergaon</span>
          </h2>

          <p className="overview-gale-desc">
            Welcome to Ace Ayodhya, a haven of well-being where luxury, leisure and nature
            become your lifelong companions. Surround yourself with 2.5+ acres of lush
            greens, that make every moment joyous, and every experience extraordinary.
          </p>

          <p className="overview-gale-desc">
            Here, 12+ acres of Central Greens and Playgrounds, ensure nature is always at your
            doorstep and happiness is always within reach.
          </p>
        </div>
      </div>
    </section>
  );
}
