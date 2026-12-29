import React, { useEffect, useState } from 'react';

import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';

import { motion, AnimatePresence } from 'framer-motion';

import { ArrowUpRight, ArrowRight, BookOpen, GraduationCap, Compass, Sparkles, Menu, X, ChevronDown, Palette, Sigma, Award, Users, Target, Eye, Mail, Phone, MapPin, MessageCircle, UserRound, Images, School, Lightbulb, CalendarDays, Send } from 'lucide-react';

import gsap from 'gsap';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

const HeroScene = React.lazy(() => import('./HeroScene'));

import { institution as data } from './content';

import './style.css';

gsap.registerPlugin(ScrollTrigger);

const links=[['Home','home'],['About Us','about'],['Courses','courses'],['Faculty','faculty'],['Contact','contact']];

function Crest(){return <svg className="crest" viewBox="0 0 48 54" fill="none" aria-hidden="true"><path d="M24 2 44 9v18c0 11-9 19-20 25C13 46 4 38 4 27V9L24 2Z" stroke="currentColor" strokeWidth="1.5"/><path d="M24 6 40 12v15c0 9-7 16-16 21C15 43 8 36 8 27V12L24 6Z" stroke="currentColor" strokeWidth=".7"/><path d="M24 24c-4-4-8-5-13-4v12c5-1 9 0 13 4 4-4 8-5 13-4V20c-5-1-9 0-13 4Zm0 0v12M17 24l4 2m-4 2 4 2m6-4 4-2m-4 6 4-2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m24 10 1.5 3.5 3.5.5-2.6 2.5.6 3.5-3-1.7-3 1.7.6-3.5L19 14l3.5-.5L24 10Z" fill="currentColor"/></svg>}

function Brand(){return <a className="brand" href="#home"><Crest/><span>SREE VAISHNAVI<small>ARTS AND TUTORIALS</small></span></a>}

function Nav(){

 const [menu,setMenu]=useState(false),[active,setActive]=useState('home'),[scrolled,setScrolled]=useState(false);

 useEffect(()=>{const update=()=>{setScrolled(window.scrollY>30);let current='home';for(const [,id] of links){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<window.innerHeight*.38)current=id;}setActive(current);};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update);},[]);

 return <header className={'header '+(scrolled?'scrolled':'')}><div className="nav-wrap"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{links.map(([name,id])=><a key={id} className={active===id?'active':''} href={'#'+id}>{name}</a>)}</nav><a className="nav-cta" href="#contact">Join Our Academy <ArrowUpRight size={16}/></a><button className="menu-toggle" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div><AnimatePresence>{menu&&<motion.nav className="mobile-nav" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} aria-label="Mobile navigation">{links.map(([n,id])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{n}</a>)}<a href="#contact" onClick={()=>setMenu(false)}>Join Our Academy ↗</a></motion.nav>}</AnimatePresence></header>

}

function Hero(){return <section className="hero" id="home"><div className="hero-inner"><div className="hero-copy"><div className="eyebrow"><span className="eyeline"/> A PLACE TO GROW</div><h1>Build your<br/>future with the<br/><em>right guidance.</em></h1><p>Discover your potential with quality education, expert faculty, and personalized learning at Sree Vaishnavi Arts and Tutorials.</p><div className="hero-actions"><a className="button dark" href="#courses">Explore Courses <ArrowUpRight size={18}/></a><WhatsAppEnquiry variant="hero"/></div></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/><span className="formula formula-one">∑</span><span className="formula formula-two">π</span><span className="formula formula-three">ƒ(x)</span><React.Suspense fallback={<div className="book-fallback">📖</div>}><HeroScene/></React.Suspense><div className="art-caption"><span/> THE ART OF LEARNING</div></div></div><div className="hero-bottom"><span><span className="tiny-star">✳</span> EDUCATION · ART · GUIDANCE</span><a href="#about">Scroll to explore <ChevronDown size={16}/></a></div></section>}

function SectionHead({kicker,title,children}){return <div className="section-head reveal"><div className="eyebrow"><span className="eyeline"/>{kicker}</div><h2>{title}</h2>{children&&<p>{children}</p>}</div>}

const aboutItems=[['Our Story',BookOpen,'A learning space built around curiosity, dedication, and the belief that every student can grow.'],['Our Mission',Target,'To support learners through thoughtful teaching and personalized academic guidance.'],['Our Vision',Eye,'To nurture confident, creative learners prepared for the opportunities ahead.'],['Why Choose Us?',Sparkles,'A student-focused approach that values clarity, encouragement, and consistent practice.']];

function About(){return <section id="about" className="section about"><div className="container"><SectionHead kicker="ABOUT THE ACADEMY" title="Education That Shapes Tomorrow."/><div className="about-grid">{aboutItems.map(([title,Icon,desc],i)=><article className="about-card reveal" key={title}><div className="card-top"><Icon size={25} strokeWidth={1.4}/><span>0{i+1}</span></div><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>}

const icons={book:BookOpen,palette:Palette,math:Sigma};

const generalMessage = 'Hello Sree Vaishnavi Arts and Tutorials!\n\nI am interested in your courses.\n\nPlease share the admission details and fee structure.\n\nThank you.';
function whatsappUrl(number, message=generalMessage) {
 return 'https://wa.me/'+number.replace(/[^0-9]/g,'')+'?text='+encodeURIComponent(message);
}
function WhatsAppEnquiry({course, floating=false, variant=''}) {
 const [open,setOpen]=useState(false);
 const [chosen,setChosen]=useState(''),[className,setClassName]=useState(''),[subject,setSubject]=useState('');
 const [contactOverride,setContactOverride]=useState('');
 const selectedCourse=course||chosen;
 const courseData=data.courses.find(c=>c.title===selectedCourse);
 const academic=selectedCourse==='Academic Tuition';
 const contactId=(!course&&contactOverride)||courseData?.whatsappContact;
 const contact=data.whatsapp.find(w=>w.id===contactId);
 const valid=!!selectedCourse && !!className.trim() && (!academic||!!subject.trim()) && !!contact;
 const message='Hello Sree Vaishnavi Arts and Tutorials!\n\nI am interested in your courses.\n\nCourse: '+selectedCourse+'\nClass: '+className.trim()+(academic?'\nSubject: '+subject.trim():'')+'\n\nPlease share the admission details and fee structure.\n\nThank you.';
 function launch(){setChosen('');setClassName('');setSubject('');setContactOverride('');setOpen(true);}
 return <>
  <button type="button" className={floating?'whatsapp-float':variant==='hero'?'button outline':variant==='footer'?'text-button':'whatsapp-trigger'} onClick={launch} aria-label={course?'Send Enquiry for '+course:floating?'WhatsApp contact options':'Send Enquiry'}>
   <MessageCircle size={20}/><span>{floating?'WhatsApp':variant==='hero'?'Enquire Now':'Send Enquiry'}</span>
  </button>
  <Modal open={open} close={()=>setOpen(false)} title={course?'Send Enquiry · '+course:'Send Enquiry'}>
   <p>Enter your class details to open WhatsApp and review your message.</p>
   {!course&&<label className="whatsapp-class">Course<select value={chosen} onChange={e=>{setChosen(e.target.value);setContactOverride('');}}><option value="">Select a course</option>{data.courses.map(c=><option key={c.title} value={c.title}>{c.title}</option>)}</select></label>}
   <label className="whatsapp-class">Class<input value={className} onChange={e=>setClassName(e.target.value)} placeholder="Enter class or level" maxLength={80}/></label>
   {academic&&<label className="whatsapp-class">Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Enter subject" maxLength={80}/></label>}
   {!course&&<label className="whatsapp-class">WhatsApp contact<select value={contactOverride||courseData?.whatsappContact||''} onChange={e=>setContactOverride(e.target.value)}><option value="">Select a teacher</option>{data.whatsapp.map(w=><option key={w.id} value={w.id}>{w.label} · {w.number}</option>)}</select></label>}
   {contact&&<p className="whatsapp-instruction">{contact.label} · {contact.number}</p>}
   <div className="whatsapp-options">
    <a href={valid?whatsappUrl(contact.number,message):undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!valid}>
     <MessageCircle size={18}/><span>Open WhatsApp</span><ArrowUpRight size={16}/>
    </a>
   </div>
   {!valid&&<p className="whatsapp-hint">Enter the required details to enable WhatsApp.</p>}
  </Modal>
 </>;
}
function ContactNumbers(){
 return <div className="contact-whatsapp"><h3>WhatsApp contacts</h3><p>Contact us for fee details.</p>
  {data.whatsapp.map(({label,number})=><a key={number} href={whatsappUrl(number)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/><span>{label} · {number}</span><ArrowUpRight size={16}/></a>)}
 </div>;
}

function Courses(){const [selected,setSelected]=useState(null);const courses=data.courses.length?data.courses:[{title:'Course catalogue',description:'Course information will be published here.',icon:'book'},{title:'Learning pathways',description:'Explore available learning pathways when added.',icon:'palette'},{title:'Academic programmes',description:'Programme details will be available here.',icon:'math'}];return <section id="courses" className="section cream"><div className="container"><SectionHead kicker="LEARNING OFFERINGS" title="Explore Our Courses.">Find the learning path that fits your goals.</SectionHead><div className="course-grid">{courses.map((c,i)=>{const Icon=icons[c.icon]||BookOpen;return <article className="course-card reveal" key={i}><div className="course-visual"><div className="visual-ring"/><Icon size={64} strokeWidth={1}/></div><div className="course-body"><span className="mini-label">COURSE 0{i+1}</span><h3>{c.title}</h3><p>{c.description}</p><button className="text-button" onClick={()=>setSelected(c)}>Course details <ArrowUpRight size={16}/></button><WhatsAppEnquiry course={c.title}/><p className="fee-note">Contact us for fee details.</p></div></article>})}</div></div><Modal open={!!selected} close={()=>setSelected(null)} title={selected?.title}>{selected?.details||selected?.description}<p><button className="text-button" onClick={()=>setSelected(null)}>Close course details</button></p></Modal></section>}

function Modal({open,close,title,children}){useEffect(()=>{if(!open)return;const key=e=>{if(e.key==='Escape')close()};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[open,close]);return createPortal(<AnimatePresence>{open&&<motion.div className="overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}><motion.div role="dialog" aria-modal="true" aria-label={title} className="modal" initial={{y:12}} animate={{y:0}} onClick={e=>e.stopPropagation()}><button className="close" onClick={close} aria-label="Close dialog" autoFocus><X/></button><h3>{title}</h3>{children}</motion.div></motion.div>}</AnimatePresence>,document.body)}

function FacultyProfiles(){
 return <div className="faculty-profiles">{data.faculty.map((person,i)=>
  <div className="faculty-profile-wrap reveal" key={person.name||i}>
   <article className="faculty-profile">
    <div className="faculty-portrait">
     {person.photo?<img src={person.photo} alt={person.name ? 'Portrait of '+person.name : 'Teacher portrait'} loading="lazy"/>:
      <span className="faculty-monogram" aria-label="Photo placeholder">{(person.name||'T').trim().charAt(0).toUpperCase()}</span>}
    </div>
    <div className="faculty-bio">
     <span className="faculty-kicker">ACADEMY FACULTY</span>
     <h4>{person.name||'Teacher name'}</h4>
     <dl>
      <div><dt>Subject</dt><dd>{person.subject||'To be added'}</dd></div>
      <div><dt>Experience</dt><dd>{person.experience||'To be added'}</dd></div>
     </dl>
    </div>
   </article>
  </div>)}</div>;
}
function Faculty(){return <section id="faculty" className="section faculty"><div className="container"><SectionHead kicker="OUR PEOPLE" title="The Minds Behind the Academy."/><h3 className="subhead">Teachers & Faculty</h3><FacultyProfiles/></div></section>}

function Contact(){
 return <section id="contact" className="section contact"><div className="container contact-grid"><div>
  <SectionHead kicker="GET IN TOUCH" title="Begin Your Learning Journey.">Have a question about the academy? Send an enquiry on WhatsApp.</SectionHead>
  <div className="contact-lines"><p><MapPin size={19}/>{data.address||'Address to be added'}</p>{data.phone&&<p><Phone size={19}/><a href={'tel:'+data.phone}>{data.phone}</a></p>}{data.email&&<p><Mail size={19}/><a href={'mailto:'+data.email}>{data.email}</a></p>}</div>
  <ContactNumbers/>{data.mapEmbedUrl&&<iframe className="map" title="Academy location" src={data.mapEmbedUrl} loading="lazy"/>}
 </div><div className="enquiry"><h3>Enquire on WhatsApp</h3><p>Choose your course and class to prepare your admission enquiry.</p><WhatsAppEnquiry/></div></div></section>;
}
function Footer(){return <footer><div className="container"><div className="footer-grid"><div><Brand/><p>Education, art and personalized guidance.</p></div><div><h4>Quick links</h4>{links.map(([n,id])=><a key={id} href={'#'+id}>{n}</a>)}</div><div><h4>Courses</h4>{data.courses.length?data.courses.map((c,i)=><a key={i} href="#courses">{c.title}</a>):<a href="#courses">Course catalogue</a>}</div><div><h4>Contact</h4>{data.email&&<a href={'mailto:'+data.email}>{data.email}</a>}{data.phone&&<a href={'tel:'+data.phone}>{data.phone}</a>}{data.address&&<p>{data.address}</p>}{data.socials.map(s=><a key={s.url} href={s.url}>{s.label}</a>)}<WhatsAppEnquiry variant="footer"/></div></div><div className="copyright">© {new Date().getFullYear()} {data.name}. All rights reserved.</div></div></footer>}

function App(){useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{gsap.utils.toArray('.reveal').forEach(el=>{gsap.from(el,{opacity:0,y:24,duration:.65,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}});});});return()=>ctx.revert();},[]);return <><a className="skip" href="#main">Skip to content</a><Nav/><main id="main"><Hero/><About/><Courses/><Faculty/><Contact/></main><Footer/><WhatsAppEnquiry floating/></>}

createRoot(document.getElementById('root')).render(<App/>);







