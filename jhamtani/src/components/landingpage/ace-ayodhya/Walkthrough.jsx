"use client";

const YOUTUBE_ID = "AOeMqMzfRCQ";
const YOUTUBE_TITLE = "Ace Ayodhya - Thergaon’s most sought location on Aundh Ravet BRTS Road";

export default function Walkthrough() {
  return (
    <section id="walkthrough" className="walkthrough-spacebiz-section" data-bg="#fbf8f3" data-ink="#1c1714">
      <div className="walkthrough-spacebiz-container">
        {/* Header matching SpaceBiz layout */}
        <div className="walkthrough-spacebiz-head">
          <span className="walkthrough-spacebiz-eyebrow">WALKTHROUGH</span>
          <h2 className="walkthrough-spacebiz-title">Experience Ace Ayodhya</h2>
          <p className="walkthrough-spacebiz-subtitle">
            Step inside and see the towers come to life.
          </p>
        </div>

        {/* Video Player Frame with official YouTube cover & player */}
        <div className="walkthrough-spacebiz-video-wrapper">
          <iframe
            className="walkthrough-spacebiz-iframe"
            src={`https://www.youtube.com/embed/${YOUTUBE_ID}`}
            title={YOUTUBE_TITLE}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
