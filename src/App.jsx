import { BrowserRouter, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeHero from './components/HomeHero';
import home from './pages/index.json';
import lbr from './pages/lbr-group.json';
import contact from './pages/contact.json';

function stripPageWrapper(html) {
  return html
    .replace(/<section class="hero"[\s\S]*?<\/section>\s*/i, '')
    .replace(/<div class="breadcrumbs">[\s\S]*?<\/div>\s*<\/div>\s*/i, '')
    .replace(/<section class="cta">[\s\S]*?<\/section>\s*/i, '')
}

function stripSectionCtas(html) {
  return html
    .replace(/<p[^>]*>\s*<a[^>]*class="[^"]*\bbtn\b[^"]*"[^>]*>[\s\S]*?<\/a>\s*<\/p>/gi, '')
    .replace(/<section class="cta">[\s\S]*?<\/section>\s*/gi, '');
}

function SinglePage() {
  const location = useLocation();

  useEffect(() => {
    const handler = (e) => {
      const form = e.target.closest('form[data-demo]');
      if (form) {
        e.preventDefault();
        window.alert('This is a front-end demo. Connect an email or CRM service to receive enquiries.');
        form.reset();
      }
    };
    document.addEventListener('submit', handler);
    return () => document.removeEventListener('submit', handler);
  }, []);

  useEffect(() => {
    const sectionMap = {
      '/about': 'about',
      '/solutions': 'solutions',
      '/manufacturing': 'manufacturing',
      '/lbr-group': 'lbr-group',
      '/contact': 'contact'
    };
    if (location.hash) {
      requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
    } else if (sectionMap[location.pathname]) {
      requestAnimationFrame(() => document.getElementById(sectionMap[location.pathname])?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  let homeHtml = home.html.split('<div id="HOME_HERO_PLACEHOLDER"></div>')[1] || home.html;
  homeHtml = stripSectionCtas(homeHtml)
    .replace('<section class="section">', '<section class="section" id="about">')
    .replace('<section class="section light">', '<section class="section light" id="solutions">')
    .replace('<section class="section dark">', '<section class="section dark" id="manufacturing">');

  let lbrHtml = stripSectionCtas(stripPageWrapper(lbr.html))
    .replace('<section class="section">', '<section class="section" id="lbr-group">');
  let contactHtml = stripPageWrapper(contact.html)
    .replace('<section class="section light">', '<section class="section light" id="contact">');

  return (
    <>
      <Header isHome />
      <HomeHero />
      <main className="home-page">
        <div dangerouslySetInnerHTML={{ __html: homeHtml }} />
        <div dangerouslySetInnerHTML={{ __html: lbrHtml }} />
        <div dangerouslySetInnerHTML={{ __html: contactHtml }} />
      </main>
      <Footer />
    </>
  );
}

function Layout() {
  return <SinglePage />;
}

export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
