import { useEffect, useRef, useState } from 'react';
import aboutImage from '../assets/about.webp';
import animalFeedImage from '../assets/Animal Feed.jpeg';
import biomassImage from '../assets/Biomass.jpeg';
import cementImage from '../assets/Cement.jpeg';
import chemicalsImage from '../assets/Chemicals.jpeg';
import fertilisersImage from '../assets/Fertilisers.jpeg';
import flourMillsImage from '../assets/Flour Mills.jpeg';
import flyAshImage from '../assets/Fly Ash.jpeg';
import grainFoodImage from '../assets/Grain and Food Processing.jpeg';
import heroVideo from '../assets/hero-video.mp4';
import indoSilosLogo from '../assets/Indo-Silos-Logo.png';
import industrialPowdersImage from '../assets/Industrial Powders.jpeg';
import advancedManufacturingIcon from '../assets/Advanced Manufacturing Infrastructure.png';
import focusManufacturingIcon from '../assets/Focus on Manufacturing Excellence.png';
import modernProductionIcon from '../assets/Modern Production Technologies.png';
import precisionMachineryIcon from '../assets/Precision Machinery.png';
import manufacturingSectionImage from '../assets/bg.webp';
import daduPipesLogo from '../assets/Dadupipes-Logo.webp';
import daduRealtyLogo from '../assets/Dadu-Realty-Logo.webp';
import dplStarLogo from '../assets/DPL-Star-Logo.webp';
import lbrGroupLogo from '../assets/LBR-Group-Logo.webp';
import larkLogo from '../assets/Lark-Logo.webp';
import mtplLogo from '../assets/MTPL-Logo.webp';
import mineralsImage from '../assets/Minerals.jpeg';
import pulsesSeedsImage from '../assets/Pulses and Seeds.jpeg';
import riceMillsImage from '../assets/Rice Mills.jpeg';
import siloImage from '../assets/silo.png';
import '../style.css';

const applications = [
  ['Grain & food processing', 'Agriculture', 'Storage applications for grain and food processing.', grainFoodImage],
  ['Rice mills', 'Agriculture', 'Storage applications for rice milling operations.', riceMillsImage],
  ['Flour mills', 'Agriculture', 'Bulk storage applications for flour mills.', flourMillsImage],
  ['Pulses & seeds', 'Agriculture', 'Storage applications for pulses and seeds.', pulsesSeedsImage],
  ['Cement', 'Industrial', 'Industrial bulk storage applications for cement.', cementImage],
  ['Fly ash', 'Industrial', 'Industrial storage applications for fly ash.', flyAshImage],
  ['Minerals', 'Industrial', 'Storage applications for mineral materials.', mineralsImage],
  ['Fertilisers', 'Industrial', 'Storage applications for fertilisers.', fertilisersImage],
  ['Chemicals', 'Industrial', 'Industrial bulk storage applications for chemicals.', chemicalsImage],
  ['Animal feed', 'Agriculture', 'Storage applications for animal feed.', animalFeedImage],
  ['Biomass', 'Industrial', 'Storage applications for biomass.', biomassImage],
  ['Industrial powders', 'Industrial', 'Industrial bulk storage applications for industrial powders.', industrialPowdersImage],
];

const heroChapters = ['Opening', 'Growing India', 'Engineering', 'Applications'];
const filters = [
  ['All', 'All applications'],
  ['Agriculture', 'Agriculture & food'],
  ['Industrial', 'Industrial materials'],
];
function App() {
  const heroRef = useRef(null);
  const cardsRef = useRef(null);
  const videoRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [paused, setPaused] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [cardIndex, setCardIndex] = useState(0);
  const [enquiryStatus, setEnquiryStatus] = useState('');
  const [preparedEnquiry, setPreparedEnquiry] = useState('');
  const [showDraft, setShowDraft] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [manufacturingExpanded, setManufacturingExpanded] = useState(false);

  const visibleApplications = applications.filter(
    (application) => filter === 'All' || application[1] === filter,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => {
      setReducedMotion(event.matches);
      setPaused(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const hideOnError = () => {
      video.style.display = 'none';
    };
    video.addEventListener('error', hideOnError);
    if (paused || reducedMotion) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }

    return () => video.removeEventListener('error', hideOnError);
  }, [paused, reducedMotion]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const sticky = hero.querySelector('.hero-sticky');
    const tank = hero.querySelector('.hero-silo');
    const scenes = [...hero.querySelectorAll('.hero-scene')];
    const chapters = [...hero.querySelectorAll('.chapter-track button')];
    const chapterHandlers = [];
    let queued = false;

    const drawHero = () => {
      const range = hero.offsetHeight - sticky.offsetHeight;
      const progress = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / range)) * 3;
      const active = Math.round(progress);
      const mobile = window.innerWidth <= 700;
      const positions = [0, 24, -24, 24];
      const index = Math.min(2, Math.floor(progress));
      const transition = Math.max(0, Math.min(1, (progress - index - 0.16) / 0.68));
      const easedTransition = transition * transition * (3 - 2 * transition);
      let position = positions[index] + (positions[index + 1] - positions[index]) * easedTransition;
      const fade = Math.max(0, Math.min(1, (progress - 0.26) / 0.55));
      const easedFade = fade * fade * (3 - 2 * fade);
      let opacity = easedFade;

      if (reducedMotion) {
        position = positions[active];
        opacity = active === 0 ? 0 : 1;
      }
      if (mobile) position = 0;

      tank.style.opacity = opacity;
      tank.style.transform = `translate(calc(-50% + ${position}vw),-50%) scale(${0.64 + 0.12 * opacity})`;
      scenes.forEach((scene, sceneIndex) => {
        const distance = Math.max(0, Math.min(1, (Math.abs(progress - sceneIndex) - 0.13) / 0.24));
        const easedDistance = distance * distance * (3 - 2 * distance);
        const visibility = reducedMotion ? (sceneIndex === active ? 1 : 0) : 1 - easedDistance;
        scene.style.opacity = visibility;
        scene.style.transform = `translateY(${reducedMotion ? 0 : (sceneIndex - progress) * 16}px)`;
        scene.style.pointerEvents = sceneIndex === active ? 'auto' : 'none';
        scene.setAttribute('aria-hidden', sceneIndex === active ? 'false' : 'true');
        scene.querySelectorAll('a').forEach((link) => {
          link.tabIndex = sceneIndex === active ? 0 : -1;
        });
      });
      chapters.forEach((chapter, chapterIndex) => {
        chapter.classList.toggle('active', chapterIndex === active);
      });
      queued = false;
    };

    const scheduleDraw = () => {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(drawHero);
      }
    };
    const jumpToChapter = (index) => {
      const top = hero.offsetTop + (hero.offsetHeight - sticky.offsetHeight) * index / 3;
      window.scrollTo({ top, behavior: reducedMotion ? 'instant' : 'smooth' });
    };

    window.addEventListener('scroll', scheduleDraw, { passive: true });
    window.addEventListener('resize', scheduleDraw);
    chapters.forEach((chapter, index) => {
      const handler = () => jumpToChapter(index);
      chapterHandlers.push(handler);
      chapter.addEventListener('click', handler);
    });
    drawHero();

    return () => {
      window.removeEventListener('scroll', scheduleDraw);
      window.removeEventListener('resize', scheduleDraw);
      chapters.forEach((chapter, index) => {
        chapter.removeEventListener('click', chapterHandlers[index]);
      });
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    document.body.classList.add('motion-enabled');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.09 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.body.classList.remove('motion-enabled');
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (cardsRef.current) cardsRef.current.scrollTo({ left: 0, behavior: 'instant' });
    setCardIndex(0);
  }, [filter]);

  const updateCardIndex = () => {
    const cards = cardsRef.current;
    if (!cards || !cards.children.length) return;
    const firstCard = cards.children[0];
    const extent = firstCard.offsetWidth + 16;
    let index = Math.max(0, Math.min(visibleApplications.length - 1, Math.round(cards.scrollLeft / extent)));
    if (cards.scrollLeft >= cards.scrollWidth - cards.clientWidth - 3) {
      index = visibleApplications.length - 1;
    }
    setCardIndex(index);
  };

  const moveCard = (direction) => {
    const cards = cardsRef.current;
    if (!cards?.firstElementChild) return;
    cards.scrollBy({
      left: (cards.firstElementChild.offsetWidth + 16) * direction,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  };

  const prepareEnquiry = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const draft = [
      'Indo Silos — Project enquiry',
      `Name: ${data.get('name')}`,
      `Company: ${data.get('company') || 'Not specified'}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || 'Not specified'}`,
      '',
      'Project requirements:',
      data.get('requirements'),
    ].join('\n');

    setPreparedEnquiry(draft);
    setShowDraft(false);
    setEnquiryStatus('Your enquiry is ready to copy. Nothing has been sent.');
  };

  const resetEnquiry = () => {
    setPreparedEnquiry('');
    setShowDraft(false);
    setEnquiryStatus('');
  };

  const copyEnquiry = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry);
      setEnquiryStatus('Enquiry copied. You can share it with the team.');
    } catch {
      setShowDraft(true);
      setEnquiryStatus('Select and copy the prepared enquiry below.');
    }
  };

  const closeMenu = () => setMenuOpen(false);
  const progress = Math.round(((cardIndex + 1) / visibleApplications.length) * 100);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Indo Silos home"><img src={indoSilosLogo} alt="Indo Silos — Complete Storage Solutions" /></a>
        <button
          className={`menu-toggle${menuOpen ? ' open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav id="nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About us</a><a href="#solutions" onClick={closeMenu}>Solutions</a><a href="#manufacturing" onClick={closeMenu}>Manufacturing</a><a href="#lbr-group" onClick={closeMenu}>LBR Group</a><a href="#contact" className="button compact" onClick={closeMenu}>Contact us</a>
        </nav>
      </header>
      <main>
        <section className="hero-scroll" id="home" aria-label="Introduction" ref={heroRef}>
          <div className="hero-sticky">
            <div className="hero-backdrop">
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
                src={heroVideo}
              />
            </div>
            <div className="hero-shade" /><div className="hero-lines" />
            <div className="hero-silo"><img src={siloImage} alt="Galvanized Indo Silos storage silo" /></div>
            <div className="hero-scene opening" data-scene="0">
              <div className="hero-copy">
                <h1>NAYE <em>BHARAT</em><br />KA<br />NAYA <em>SILOS</em></h1>
                <p>Modern engineering, Precision manufacturing<br />Smarter storage solutions.</p>
                <div className="hero-actions">
                  <a className="button" href="#hero-story">Discover Indo Silos</a>
                </div>
              </div>
            </div>
            <div className="hero-scene left scene" data-scene="1" aria-hidden="true"><div className="hero-copy"><h2>Built for a<br /><em>growing India</em></h2><p>Modern silo solutions for the evolving needs of agriculture, food processing and industrial bulk storage.</p></div></div>
            <div className="hero-scene right scene" data-scene="2" aria-hidden="true"><div className="hero-copy"><h2>Precision in<br /><em>every detail</em></h2><p>Engineering-led design meets modern manufacturing capabilities to create dependable storage infrastructure.</p></div></div>
            <div className="hero-scene left scene" data-scene="3" aria-hidden="true"><div className="hero-copy"><h2>One vision<br /><em>Many industries</em></h2><p>From grain to industrial materials, explore the diverse applications of Indo Silos.</p><a className="button" href="#solutions">Explore solutions</a></div></div>
            <div className="hero-bottom">
              <div className="chapter-track" aria-label="Hero chapters">{heroChapters.map((chapter, index) => <button key={chapter} data-jump={index} className={index === 0 ? 'active' : ''} aria-label={chapter} />)}</div>
              <button className="text-button" aria-label={paused ? 'Play background video' : 'Pause background video'} onClick={() => setPaused(!paused)}>{paused ? 'Play Video' : 'Pause Video'}</button>
            </div>
          </div>
          {[0, 1, 2, 3].map((chapter) => <div key={chapter} className="hero-snap" id={chapter === 1 ? 'hero-story' : undefined} style={{ '--chapter': chapter, top: `${chapter * (100 / 3)}svh` }} aria-hidden="true" />)}
        </section>

        <section className="about section" id="about">
          <div className="container about-grid">
            <div className="section-copy reveal">
              <h2>Engineering the future<br />of <em>bulk storage</em></h2>
              <p id="about-description">
                Indo Silos is an LBR Group company dedicated to advancing grain storage infrastructure and industrial bulk storage through modern engineering, precision manufacturing and technologically advanced silo solutions.
                {aboutExpanded && (
                  <>
                    <br /><br />
                    We specialise in the manufacturing of storage silos designed to meet the diverse requirements of grain, food processing and industrial sectors. With a focus on manufacturing excellence, engineering precision and dependable storage infrastructure, we aim to support efficient, organised and reliable storage operations across industries.
                    <br /><br />
                    From agricultural produce to industrial materials, Indo Silos is committed to creating storage solutions that serve the evolving needs of a growing India.
                  </>
                )}
              </p>
              <button
                type="button"
                className="text-link content-toggle"
                aria-expanded={aboutExpanded}
                aria-controls="about-description"
                onClick={() => setAboutExpanded(!aboutExpanded)}
              >
                {aboutExpanded ? 'Read less' : 'Read more'} <span aria-hidden="true">{aboutExpanded ? '−' : '+'}</span>
              </button>
            </div>
            <div className="about-photo reveal"><img src={aboutImage} alt="Indo Silos grain storage silos surrounded by agricultural and industrial materials" /></div>
          </div>
        </section>

        <section className="solutions section" id="solutions">
          <div className="container">
            <div className="section-head solutions-head reveal"><div><h2>Storage for every kind<br />of <em>industry</em></h2></div><p>Every industry has distinct storage requirements. Indo Silos focuses on delivering silo solutions designed to accommodate a wide range of bulk materials and applications.</p></div>
            <div className="filter-bar" aria-label="Filter applications">{filters.map(([value, label]) => <button key={value} className={`filter${filter === value ? ' active' : ''}`} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>)}</div>
          </div>
          <div className="carousel-region" aria-label="Storage applications">
            <div className="cards" ref={cardsRef} onScroll={updateCardIndex}>
              {visibleApplications.map(([name, , description, image]) => <article className="app-card" key={name}><div className="app-photo" aria-hidden="true" style={{ backgroundImage: `url("${image}")`, backgroundPosition: 'center', backgroundSize: 'cover' }} /><div className="app-shade" aria-hidden="true" /><div className="app-content"><h3>{name}</h3><p>{description}</p></div></article>)}
            </div>
          </div>
          <div className="container carousel-bottom"><div className="card-progress" role="progressbar" aria-label="Application carousel progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}><span style={{ width: `${progress}%` }} /></div><p className="card-count">{cardIndex + 1} / {visibleApplications.length}</p><div className="arrow-controls"><button aria-label="Previous application" disabled={cardIndex === 0} onClick={() => moveCard(-1)}>←</button><button aria-label="Next application" disabled={cardIndex >= visibleApplications.length - 1} onClick={() => moveCard(1)}>→</button></div></div>
        </section>

        <section className="section manufacturing" id="manufacturing">
          <div className="container">
            <div className="manufacture-panel reveal">
              <div className="manufacture-copy">
                <h2>Built on precision<br /><em>Driven by technology</em></h2>
                <div className="manufacture-text">
                  <p id="manufacturing-description">
                    At Indo Silos, manufacturing excellence begins with the strength of our infrastructure.
                    {manufacturingExpanded && (
                      <>
                        <br /><br />
                        Backed by LBR Group's industrial capabilities, our manufacturing facilities are equipped with advanced precision machinery and sophisticated production technologies. These specialised capabilities, still relatively uncommon in India, reflect our commitment to bringing greater precision, consistency and quality to silo manufacturing.
                        <br /><br />
                        We believe that dependable storage infrastructure begins with the quality of its engineering and the precision of its manufacturing.
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    className="text-link content-toggle"
                    aria-expanded={manufacturingExpanded}
                    aria-controls="manufacturing-description"
                    onClick={() => setManufacturingExpanded(!manufacturingExpanded)}
                  >
                    {manufacturingExpanded ? 'Read less' : 'Read more'} <span aria-hidden="true">{manufacturingExpanded ? '−' : '+'}</span>
                  </button>
                </div>
              </div>
              <div className="manufacture-image">
                <img src={manufacturingSectionImage} alt="Indo Silos manufacturing facility" />
              </div>
            </div>
          </div>
        </section>

        <section className="section approach">
          <div className="container"><div className="section-head approach-head reveal"><div><h2>The capabilities behind<br /><em>every silo.</em></h2></div></div><div className="approach-grid">
            <article className="reveal">
              <img className="highlight-image" src={advancedManufacturingIcon} alt="Advanced manufacturing infrastructure" />
              <h3>Advanced Manufacturing Infrastructure</h3>
              <p>Approaches shaped around practical operational requirements.</p>
            </article>
            <article className="reveal">
              <img className="highlight-image" src={precisionMachineryIcon} alt="Precision machinery" />
              <h3>Superior Precision<br />Machinery</h3>
              <p>Precision machinery and modern production capabilities.</p>
            </article>
            <article className="reveal">
              <img className="highlight-image" src={modernProductionIcon} alt="Modern production technologies" />
              <h3>Modern Production Technologies</h3>
              <p>Storage solutions across agricultural and industrial uses.</p>
            </article>
            <article className="reveal">
              <img className="highlight-image" src={focusManufacturingIcon} alt="Focus on manufacturing excellence" />
              <h3>Focus on Manufacturing Excellence</h3>
              <p>Supported by the industrial experience of LBR Group.</p>
            </article>
          </div></div>
        </section>

        <section className="legacy section" id="lbr-group">
          <div className="container legacy-grid reveal">
            <div className="legacy-copy">
              <h2>A Legacy of Strength<br /><em>A Vision for Tomorrow</em></h2>
              <p>Indo Silos is part of <a href="https://lbrgroup.co/" target="_blank" rel="noopener noreferrer"><strong>LBR Group</strong></a>, an Indian business group with an industrial legacy dating back to 1967.</p>
              <p>Built on decades of manufacturing experience, business relationships and entrepreneurial vision, LBR Group brings together diverse businesses across steel manufacturing, industrial storage, infrastructure and allied sectors.</p>
              <p>With a growing portfolio of companies and manufacturing capabilities, the Group continues to expand its presence across industries while remaining committed to quality, innovation and long-term value creation.</p>
              <p className="legacy-tagline"><strong>Strength Unified. Progress Together.</strong></p>
              <a className="text-link" href="https://lbrgroup.co/" target="_blank" rel="noopener"><strong>Explore LBR Group</strong> <span aria-hidden="true">→</span></a>
            </div>
            <div className="legacy-visual" aria-label="LBR Group companies">
              <a href="https://www.lbrgroup.co/" target="_blank" rel="noopener noreferrer" aria-label="Visit LBR Group website">
                <img className="group-logo" src={lbrGroupLogo} alt="LBR Group" />
              </a>
              <p className="group-tagline">Diversified growth. A stronger tomorrow.</p>
              <div className="group-companies">
                <a className="group-company" href="https://www.dadupipes.com/" target="_blank" rel="noopener noreferrer"><img src={daduPipesLogo} alt="Dadu Pipes" /></a>
                <a className="group-company" href="https://dplstar.com/" target="_blank" rel="noopener noreferrer"><img src={dplStarLogo} alt="DPL Star" /></a>
                <a className="group-company" href="https://maniramtubes.com/" target="_blank" rel="noopener noreferrer"><img src={mtplLogo} alt="Maniram Tubes Private Limited" /></a>
                <a className="group-company" href="https://dadurealty.com/" target="_blank" rel="noopener noreferrer"><img src={daduRealtyLogo} alt="Dadu Realty" /></a>
                <div className="group-company"><img src={larkLogo} alt="Lark" /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="container contact-grid">
            <div className="contact-intro reveal"><h2>Get in Touch with<br /><em>Indo Silos</em></h2><p>Share your project requirements, and our team will help you find the right storage solution.</p><dl className="contact-details">
              <div><dt>Address</dt><dd><a href="https://www.google.com/maps/search/?api=1&query=81%20Functional%20Industrial%20Estate%2C%20Patparganj%2C%20East%20Delhi%2C%20110092%2C%20India" target="_blank" rel="noopener noreferrer"><strong>Indo Silos</strong><br />81, Functional Industrial Estate, Patparganj, East Delhi- 110092, India</a></dd></div>
              <div><dt>Phone</dt><dd><a href="tel:+919999123013">+91 9999123013</a></dd></div>
              <div><dt>Email</dt><dd><a href="mailto:info@indosilos.com">info@indosilos.com</a></dd></div>
              <div><dt>Office Time</dt><dd>Monday to Saturday, 10 am to 7 pm</dd></div>
            </dl></div>
            <form className="enquiry-form reveal" id="enquiry-form" onSubmit={prepareEnquiry} onInput={resetEnquiry}>
              <h3>Send an enquiry</h3>
              <div className="enquiry-fields">
                <label>Full name <input type="text" name="name" placeholder="Your name" autoComplete="name" required /></label>
                <label>Company <input type="text" name="company" placeholder="Company name" autoComplete="organization" /></label>
                <label>Email <input type="email" name="email" placeholder="Your email" autoComplete="email" required /></label>
                <label>Phone <input type="tel" name="phone" placeholder="Contact number" autoComplete="tel" /></label>
                <label className="full-field">Project requirements <textarea name="requirements" rows="4" placeholder="Tell us about your storage requirements" required /></label>
              </div>
              <button className="button" type="submit">Send an enquiry</button>
              <div className="enquiry-result" hidden={!enquiryStatus}><p role="status">{enquiryStatus}</p><button className="text-link" type="button" onClick={copyEnquiry}>Copy enquiry</button><textarea rows="5" readOnly hidden={!showDraft} aria-label="Prepared enquiry" value={preparedEnquiry} /></div>
            </form>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container footer-main"><div className="footer-brand"><a className="brand" href="#home" aria-label="Indo Silos home"><img src={indoSilosLogo} alt="Indo Silos — Complete Storage Solutions" /></a><p>Modern engineering, Precision manufacturing Smarter storage solutions, An LBR Group company.</p></div><div className="footer-links"><h3>Explore</h3><a href="#about">About us</a><a href="#solutions">Solutions</a><a href="#manufacturing">Manufacturing</a><a href="#lbr-group">LBR Group</a></div><div className="footer-links"><h3>Get in touch</h3><a href="#contact">Contact Indo Silos</a><a href="#enquiry-form">Project enquiries</a><a href="https://lbrgroup.co/" target="_blank" rel="noopener">LBR Group website</a></div></div>
        <div className="container footer-bottom"><p>© {new Date().getFullYear()} Indo Silos. All rights reserved.</p><a href="https://gcaffe.org/" target="_blank" rel="noopener noreferrer">Powered By G Caffe</a><a href="#home">Back to top</a></div>
      </footer>
    </>
  );
}

export default App;
