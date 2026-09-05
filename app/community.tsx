'use client';

import { useState, type FormEvent } from 'react';

const partners = ['LBASSUR', 'ACAB', 'Chariow', 'Spotify', 'Eranove', 'Wave', 'Flutterwave', 'MStudio', 'Itoju', 'Cookinito', 'Floritech Foundation', 'Memoria', 'Force-Citoyenne'];
const partnerLogos: Record<string, { file: string; treatment?: string }> = {
  LBASSUR: { file: 'lbassur.jpg', treatment: 'lbassur' },
  ACAB: { file: 'acab.png', treatment: 'acab' },
  Itoju: { file: 'itoju.png', treatment: 'itoju' },
  Chariow: { file: 'chariow.svg', treatment: 'grayscale' },
  Spotify: { file: 'spotify.png' },
  Eranove: { file: 'eranove.svg', treatment: 'white' },
  Wave: { file: 'wave.png', treatment: 'inverse' },
  Flutterwave: { file: 'flutterwave.svg' },
  MStudio: { file: 'mstudio.png', treatment: 'grayscale' },
};
const destinations = [
  ['bj', 'Benin'], ['tg', 'Togo'], ['ci', 'Côte d’Ivoire'], ['sn', 'Senegal'],
  ['cd', 'DR Congo · Kinshasa'], ['et', 'Ethiopia'], ['za', 'South Africa'], ['eg', 'Egypt'],
];

export function Partners() {
  const rows = [partners.slice(0, 7), partners.slice(7)];
  const partnerItem = (name: string, key: string) => {
    const logo = partnerLogos[name];
    return <li key={key}>{logo ? <img className={`partner-logo ${logo.treatment ? `partner-logo--${logo.treatment}` : ''}`} src={`/partners/${logo.file}`} alt={name} width={260} height={90} loading="lazy"/> : <span>{name}</span>}</li>;
  };
  return <section id="partners" className="partners section-pad">
    <div className="section-label"><span>05 — OUR PARTNERS</span><span>SHARED AMBITION</span></div>
    <div className="community-heading"><h2>Progress is a<br/><em>shared pursuit.</em></h2><p>The partners in our universe.</p></div>
    <div className="partner-marquee" aria-label="Our partners">{rows.map((row, index) => <div className={`partner-track partner-track--${index === 0 ? 'forward' : 'reverse'}`} key={index}><div className="partner-belt"><ul className="partner-copy">{row.map(name => partnerItem(name, name))}</ul><ul className="partner-copy" aria-hidden="true">{row.map(name => partnerItem(name, `${name}-copy`))}</ul></div></div>)}</div>
  </section>;
}

export function Summit() {
  return <section id="summit" className="summit section-pad">
    <div className="section-label"><span>06 — FLORITECH SUMMIT</span><span>FIRST EDITION / BENIN</span></div>
    <div className="summit-layout"><div><span className="eyebrow">THE CONVERSATION COMES TOGETHER</span><h2>One continent.<br/><em>What comes next.</em></h2><p>Our first Floritech Summit begins in Benin. A meeting point for the people shaping the future of technology.</p></div>
      <div className="summit-details"><span className="summit-year">2032</span><h3>Sofitel Cotonou Marina Hotel &amp; Spa</h3><p className="summit-dates"><time dateTime="2032-07-07">Wednesday, July 7</time><br/>— <time dateTime="2032-07-10">Saturday, July 10, 2032</time></p><p className="invitation-status"><i className="status-dot"/>Invitations coming soon</p><p className="muted">Invitation details will be announced here.</p><a className="community-link" href="#contact">Contact the Summit team <span>↗</span></a></div>
    </div>
  </section>;
}

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  async function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(data)) });
      if (response.status === 503) {
        const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nOrganization: ${data.get('organization') || '—'}\n\n${data.get('message')}`;
        window.location.href = `mailto:hello@floritech-inc.com?subject=${encodeURIComponent(`Floritech — ${data.get('subject')}`)}&body=${encodeURIComponent(body)}`;
        setStatus('idle');
        return;
      }
      if (!response.ok) throw new Error('Unable to send');
      form.reset();
      setStatus('sent');
    } catch { setStatus('error'); }
  }
  return <section id="contact" className="contact-section section-pad">
    <div className="section-label"><span>07 — LET’S CONNECT</span><span>A CONVERSATION STARTS HERE</span></div>
    <div className="contact-layout"><div><h2>What’s on<br/><em>your mind?</em></h2><p>A project, a partnership, or a question about the Summit. Tell us a little about it.</p><a className="community-link" href="mailto:hello@floritech-inc.com">hello@floritech-inc.com ↗</a></div>
    <form className="contact-form" onSubmit={sendEmail} onChange={() => setStatus('idle')}>
      <label className="form-trap" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label>
      <div className="form-pair"><label>Your name<input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" placeholder="Full name"/></label><label>Email address<input name="email" type="email" autoComplete="email" required maxLength={180} placeholder="you@example.com"/></label></div>
      <label>Organization <span className="muted">(optional)</span><input name="organization" autoComplete="organization" maxLength={150} placeholder="Company or organization"/></label>
      <label>I’d like to talk about<select name="subject" defaultValue="General enquiry"><option>General enquiry</option><option>A partnership</option><option>A project</option><option>Floritech Summit</option><option>Press & media</option></select></label>
      <label>Your message<textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Tell us about your idea or question."/></label>
      <p className="form-note" id="contact-help">Your message will be sent securely to the Floritech team.</p>
      <button type="submit" aria-describedby="contact-help" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send my message'} <span>↗</span></button>
      <p className={`form-feedback ${status === 'error' ? 'form-feedback--error' : ''}`} role="status">{status === 'sent' ? 'Thank you. Your message has been sent.' : status === 'error' ? 'The message could not be sent. Please try again or email hello@floritech-inc.com.' : ''}</p>
    </form></div>
  </section>;
}

export function SummitDestinations() {
  return <section className="destinations section-pad" aria-labelledby="destinations-title"><div className="destinations-heading"><div><span className="eyebrow">FLORITECH SUMMIT / ACROSS AFRICA</span><h2 id="destinations-title">Benin first. More horizons ahead.</h2></div><p>Further editions are planned across Africa.<br/>Dates and venues to be announced.</p></div><ul className="country-list">{destinations.map(([code, name], i) => <li key={code}><img src={`/flags/${code}.svg`} alt="" width={64} height={64} loading="lazy"/><span>{name}</span><small>{i === 0 ? '07–10 JUL 2032' : 'COMING NEXT'}</small></li>)}</ul></section>;
}
