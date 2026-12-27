import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeHero from './components/HomeHero';
import home from './pages/index.json';
import about from './pages/about.json';
import solutions from './pages/solutions.json';
import manufacturing from './pages/manufacturing.json';
import lbr from './pages/lbr-group.json';
import contact from './pages/contact.json';
function HtmlPage({data,isHome=false}){const html=data.html;const [before,after]=html.split('<div id="HOME_HERO_PLACEHOLDER"></div>');return <>{isHome&&<HomeHero/>}<main className={isHome?'home-page':''} dangerouslySetInnerHTML={{__html:isHome?(after||html):html}}/></>}
function Layout(){const location=useLocation();useEffect(()=>{window.scrollTo(0,0);const handler=(e)=>{const form=e.target.closest('form[data-demo]');if(form){e.preventDefault();window.alert('This is a front-end demo. Connect an email or CRM service to receive enquiries.');form.reset();}};document.addEventListener('submit',handler);return()=>document.removeEventListener('submit',handler);},[location.pathname]);return <><Header isHome={location.pathname==='/'}/><Routes><Route path="/" element={<HtmlPage data={home} isHome/>}/><Route path="/about" element={<HtmlPage data={about}/>}/><Route path="/solutions" element={<HtmlPage data={solutions}/>}/><Route path="/manufacturing" element={<HtmlPage data={manufacturing}/>}/><Route path="/lbr-group" element={<HtmlPage data={lbr}/>}/><Route path="/contact" element={<HtmlPage data={contact}/>}/><Route path="*" element={<HtmlPage data={home} isHome/>}/></Routes><Footer/></>}
export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}
