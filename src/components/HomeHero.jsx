import { Link } from 'react-router-dom';
import ThreeSilo from './ThreeSilo';

export default function HomeHero() {
  return (
    <div className="hero-scroll-track">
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
          <source src={`${import.meta.env.BASE_URL}17736790_3840_2160_30fps.mp4`} type="video/mp4" />
        </video>
        <div className="container hero-editorial">
          <div className="hero-art">
            <span className="hero-backdrop-word" aria-hidden="true">
              INDO SILOS
            </span>
            <ThreeSilo />
          </div>
          <div className="hero-copy">
            <span className="eyebrow">INDUSTRIAL STORAGE SOLUTIONS · INDIA</span>
            <div className="hero-bottom">
              <h1>
                Built to store.
                <br />
                <em>Designed to last.</em>
              </h1>
              <div className="hero-description">
                <p>
                  We shape dependable grain and industrial storage with modern
                  engineering, precision manufacturing and the strength to serve
                  a growing India.
                </p>
                <div className="hero-actions">
                  <Link className="btn hero-cta-primary" to="/solutions">
                    Explore solutions
                  </Link>
                  <Link className="btn hero-cta-secondary" to="/about">
                    Discover Indo Silos
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
