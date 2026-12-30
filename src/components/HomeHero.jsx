export default function HomeHero() {
  return (
    <div className="hero-scroll-track" id="home">
      <section className="hero hero-3d">
        <video
          className="hero-background-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
        </video>
        <div className="container hero-editorial">
          <span className="hero-backdrop-word" aria-hidden="true">
            INDO SILOS
          </span>
          <div className="hero-copy">
            <span className="eyebrow">Naye Bharat Ka Naya Silos
</span>
            <div className="hero-bottom">
              <h1>
                Modern Engineering. Precision Manufacturing. 
                <br />
                <em>Smarter Storage Solutions.</em>
              </h1>
              <div className="hero-description">
                <p>
                  Advancing India's grain and industrial storage infrastructure with technologically advanced silo solutions, backed by world-class manufacturing capabilities.
                </p>
                <div className="hero-actions">
                  <a className="btn hero-cta-primary" href="#solutions">
                    Explore solutions
                  </a>
                  <a className="btn hero-cta-secondary" href="#about">
                    Discover Indo Silos
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
