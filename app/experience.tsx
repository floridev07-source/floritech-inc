'use client';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { BrainMark, Wordmark } from './brand';
import Transformation from './transformation';
import { Partners, Summit, Contact, SummitDestinations } from './community';
const NeuralCore = dynamic(() => import('./neural-core'), { ssr: false });
const worlds = [
  { name: 'Intelligence', tag: 'AI · Machine learning · Data', line: 'Where everything begins.', text: 'Intelligence is our starting point. We explore how data, learning and human ingenuity can become the foundation of more useful technology.', sub: 'THE NEURAL CORE', glyph: '◎' },
  { name: 'Energy', tag: 'Solar · Wind · Smart energy', line: 'A brighter kind of power.', text: 'Our vision connects renewable energy with intelligent systems. From the sun to the wind, we see the possibility of a cleaner, more resilient future.', sub: 'ENERGY IN MOTION', glyph: '☼' },
  { name: 'Health', tag: 'Digital health · Connected care', line: 'More human. By design.', text: 'Technology matters when it improves lives. We envision a future where connected care and intelligence bring people closer to the support they need.', sub: 'HUMAN AT THE CENTER', glyph: '⌁' },
  { name: 'Software', tag: 'Web · Mobile · Infrastructure', line: 'Ideas become systems.', text: 'Software is the connective tissue of our universe. Our ambition is to turn complex challenges into thoughtful digital experiences and dependable systems.', sub: 'THE CONNECTIVE LAYER', glyph: '⌘' },
  { name: 'Academy', tag: 'Education · Training · Research', line: 'The future is learned.', text: 'Floritech Academy is our vision for sharing knowledge, nurturing curiosity and equipping the next generation to build what comes next.', sub: 'KNOWLEDGE WITHOUT LIMITS', glyph: '✳' },
];
const launch = Date.parse('2030-07-07T00:00:00+01:00');
function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => { const update = () => setRemaining(Math.max(0, Math.floor((launch - Date.now()) / 1000))); update(); const timer = setInterval(update, 1000); return () => clearInterval(timer); }, []);
  const values = remaining === null ? ['—', '—', '—', '—'] : [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60].map(n => String(n).padStart(2, '0'));
  return <div className="countdown" role="timer" aria-label="Time until July 7, 2030"><div className="counter-values">{values.map((v, i) => <div key={i}><strong>{v}</strong><span>{['Days', 'Hours', 'Minutes', 'Seconds'][i]}</span></div>)}</div>{remaining === 0 && <p>The next chapter begins.</p>}</div>;
}
export default function Experience() {
  const [world, setWorld] = useState(0);
  const [paused, setPaused] = useState(false);
  const selected = worlds[world];
  useEffect(() => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); setPaused(media.matches); const change = () => setPaused(media.matches); media.addEventListener('change', change); return () => media.removeEventListener('change', change); }, []);
  return <>
    <a className="skip-link" href="#universe">Skip to our universe</a>
    <header className="header"><a href="#home" className="wordmark" aria-label="Floritech Inc. home"><Wordmark/></a><nav aria-label="Main navigation"><a href="#universe">Our universe <span>↗</span></a><a href="#vision">The vision</a><a href="#summit">Summit</a><a href="#contact" className="nav-contact">Let’s connect <span>↗</span></a></nav></header>
    <main>
      <section id="home" className="hero">
        <div className="hero-top"><span className="eyebrow"><i className="status-dot"/> PROMOTE THE BEST OF TECHNOLOGY INNOVATION</span><span className="hero-edition">EST. TOMORROW — 07.07.2030</span></div>
        <div className="hero-art"><NeuralCore world={0} paused={paused} hero/></div>
        <div className="orbital-label label-left"><span>01 / THE ORIGIN</span><span className="fine-line"/>NEURAL CORE</div>
        <div className="orbital-label label-right"><span>INTELLIGENCE</span><span className="fine-line"/>IN CONSTANT EVOLUTION</div>
        <div className="hero-title"><span className="eyebrow">FLORITECH.INC — THE NEXT ERA</span><h1>WE ENGINEER<br/>WHAT COMES<br/><em>NEXT.</em></h1><p>Artificial intelligence · Software · Data<br/>Energy · Health · Education</p><a href="#journey" className="hero-discover">Discover the vision <span className="circle-arrow">↗</span></a><div className="hero-launch"><span className="eyebrow">LAUNCHING</span><time dateTime="2030-07-07">07.07.2030</time></div></div>
        <div className="hero-bottom"><a className="explore" href="#universe"><span className="circle-arrow">↓</span><span>Explore our universe<small>SCROLL TO DISCOVER</small></span></a><p>Intelligence at the core.<br/>Possibilities in every direction.</p><button className="motion-control" onClick={() => setPaused(!paused)} aria-pressed={paused} aria-label={paused ? 'Enable animations' : 'Pause animations'}><span aria-hidden="true">{paused ? '▷' : 'Ⅱ'}</span> MOTION {paused ? 'OFF' : 'ON'}</button></div>
      </section>
      <div id="journey"><Transformation paused={paused}/></div><section id="vision" className="vision section-pad"><div className="section-label"><span>01 — OUR PHILOSOPHY</span><span>ONE CORE. INFINITE POSSIBILITIES.</span></div><h2>Different worlds.<br/>One <em>connected</em> vision.</h2><div className="vision-copy"><span className="tiny-cross">+</span><p>We believe the most meaningful progress happens where disciplines meet. Intelligence, energy, health, software and education — connected by a single ambition.</p><p className="muted">To build a smarter, greener and more human future. This is the universe we are imagining. And this is only the beginning.</p></div></section>
      <section id="universe" className="universe section-pad"><div className="section-label"><span>02 — EXPLORE THE WORLDS</span><span>FIVE WORLDS. EVERYTHING CONNECTS.</span></div><div className="universe-heading"><h2>Our universe<span className="blue-period">.</span></h2><p>Follow your curiosity.<br/>Discover what connects us.</p></div>
        <div className="world-explorer"><div className="world-tabs" role="tablist" aria-label="Floritech worlds" aria-orientation="vertical">{worlds.map((w, i) => <button key={w.name} id={`tab-${i}`} role="tab" aria-selected={world === i} aria-controls="world-panel" tabIndex={world === i ? 0 : -1} onClick={() => setWorld(i)} onKeyDown={e => { let next = i; if(e.key === 'ArrowDown') next = (i + 1) % 5; else if(e.key === 'ArrowUp') next = (i + 4) % 5; else if(e.key === 'Home') next = 0; else if(e.key === 'End') next = 4; else return; e.preventDefault(); setWorld(next); document.getElementById(`tab-${next}`)?.focus(); }}><span className="world-number">0{i + 1}</span><span>{w.name}<small>{w.tag}</small></span><span className="world-arrow">↗</span></button>)}</div>
        <div id="world-panel" className="world-panel" role="tabpanel" aria-labelledby={`tab-${world}`} tabIndex={0}><div className="world-art"><NeuralCore world={world} paused={paused}/></div><div className="world-caption"><span className="eyebrow">{selected.sub}</span><h3>{selected.line}</h3><p>{selected.text}</p></div><span className="world-coordinate">FL / 0{world + 1}</span></div></div>
      </section>
      <section className="connection section-pad"><div className="section-label"><span>03 — THE CONNECTION</span><span>BEYOND BOUNDARIES</span></div><div className="connection-layout"><div><h2>Nothing exists<br/>in <em>isolation.</em></h2><p>Intelligence informs energy. Software connects care. Education empowers the people behind it all.</p><p className="muted">Different expressions of the same idea:<br/>technology should move humanity forward.</p></div><div className="constellation" aria-label="Intelligence connects Energy, Health, Software and Academy"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="constellation-core"><BrainMark/><small>INTELLIGENCE</small></span><span className="node n1">ENERGY</span><span className="node n2">HEALTH</span><span className="node n3">SOFTWARE</span><span className="node n4">ACADEMY</span></div></div></section>
      <section id="future" className="future section-pad"><div className="section-label"><span>04 — THE NEXT CHAPTER</span><span><i className="status-dot"/> IN THE MAKING</span></div><h2>The future is not predicted.<br/>It is <em>engineered.</em></h2><div className="launch-row"><div><span className="eyebrow">OUR NEXT ERA BEGINS</span><p className="launch-date">07.07.2030</p></div><Countdown/></div><div className="contact-row"><p>A shared vision starts with a conversation.</p><a href="mailto:hello@floritech-inc.com">Let’s shape what comes next <span>↗</span></a></div></section>
    <Partners/><Summit/><Contact/><SummitDestinations/></main><footer><a href="#home" className="wordmark" aria-label="Floritech Inc. home"><Wordmark/></a><span>© {new Date().getFullYear()} Floritech Inc.</span><a href="mailto:hello@floritech-inc.com">hello@floritech-inc.com ↗</a><a href="#home">Back to the core ↑</a></footer>
  </>;
}
