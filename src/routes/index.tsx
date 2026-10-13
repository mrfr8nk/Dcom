import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState, type ChangeEvent, type CSSProperties, type FormEvent } from 'react';
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail, MapPin, Code2, Menu, X, Download, Globe, Bot, Briefcase, Copy, Check, MessageCircle, Activity, Sparkles, GraduationCap, Database, Layers } from 'lucide-react';
import { Button } from '@/components/ui/button';
import glassArt from '@/assets/liquid-glass.jpg';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Darrell Mucheri — Full-Stack Developer' },
    { name: 'description', content: 'Darrell Mucheri is a full-stack developer and Synapex founder in Harare, Zimbabwe, building complete web systems, AI products and automation — from St. Mary’s High School to Fundo AI.' },
    { property: 'og:title', content: 'Darrell Mucheri — Full-Stack Developer' },
    { property: 'og:description', content: 'Complete web systems, AI products and automation, built end to end. See Darrell Mucheri’s work and get in touch.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:url', content: 'https://darrellmucheri.com/' },
    { property: 'og:image', content: 'https://darrellmucheri.com/og-image.jpg' },
    { name: 'twitter:image', content: 'https://darrellmucheri.com/og-image.jpg' },
    { name: 'keywords', content: 'Darrell Mucheri, full-stack developer Zimbabwe, Harare web developer, Synapex Developers, web applications, AI products, WhatsApp bot developer, portfolio' },
  ],
  links: [{ rel: 'canonical', href: 'https://darrellmucheri.com/' }],
  scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Darrell Mucheri', url: 'https://darrellmucheri.com', image: 'https://darrellmucheri.com/og-image.jpg', jobTitle: 'Full-Stack Developer', email: 'mailto:darrelmucheri@gmail.com', worksFor: { '@type': 'Organization', name: 'Synapex Developers', url: 'https://synapex.co.zw' }, address: { '@type': 'PostalAddress', addressLocality: 'Harare', addressCountry: 'ZW' }, sameAs: ['https://github.com/mrfr8nk', 'https://www.linkedin.com/in/darrell-mucheri-aa5969301', 'https://x.com/mrfr4nkofc'], knowsAbout: ['JavaScript', 'TypeScript', 'Node.js', 'React', 'Python', 'PostgreSQL', 'Full-stack web development', 'AI products', 'WhatsApp automation'] }) }],
  }),
  component: Portfolio,
});

const github = 'https://github.com/mrfr8nk';
const email = 'darrelmucheri@gmail.com';
const linkedin = 'https://www.linkedin.com/in/darrell-mucheri-aa5969301';
const resume = '/darrell-mucheri-resume.pdf';
const skills = [
  { name: 'JavaScript', level: 92 }, { name: 'TypeScript', level: 85 }, { name: 'Node.js', level: 88 },
  { name: 'React', level: 82 }, { name: 'Python', level: 80 }, { name: 'HTML & CSS', level: 94 },
  { name: 'Git & GitHub', level: 87 }, { name: 'Databases & APIs', level: 84 }, { name: 'AI integration', level: 82 }, { name: 'WhatsApp automation (Baileys)', level: 90 },
];
const skillGroups = [
  { title: 'Languages', icon: Code2, tone: 'mint', names: ['JavaScript', 'TypeScript', 'Python'] },
  { title: 'Front end', icon: Layers, tone: 'sky', names: ['React', 'HTML & CSS'] },
  { title: 'Back end & data', icon: Database, tone: 'sky', names: ['Node.js', 'Databases & APIs'] },
  { title: 'Tools & automation', icon: Bot, tone: 'lilac', names: ['Git & GitHub', 'AI integration', 'WhatsApp automation (Baileys)'] },
];
const skillMarks: Record<string, string> = { JavaScript: 'JS', TypeScript: 'TS', Python: 'Py', React: 'Re', 'HTML & CSS': '</>', 'Node.js': 'N', 'Databases & APIs': 'DB', 'Git & GitHub': 'Git', 'AI integration': 'AI', 'WhatsApp automation (Baileys)': 'WA' };
const ticker = ['JavaScript', 'TypeScript', 'Node.js', 'React', 'Python', 'HTML & CSS', 'PostgreSQL', 'REST APIs', 'Git & GitHub', 'Baileys', 'AI / LLMs', 'Vite', 'Tailwind CSS', 'Deployment', 'Automation'];
const services = [
  { icon: Globe, title: 'Full-stack web apps', text: 'Complete products — front end, back end, database and deployment — designed, built and shipped end to end.' },
  { icon: Briefcase, title: 'Systems for schools & business', text: 'Websites and management systems for real organisations, like St. Mary’s High School and Fundo AI.' },
  { icon: Bot, title: 'Automation & AI tools', text: 'WhatsApp bots for OTPs, notifications and customer conversations, plus AI-powered products built on LLMs.' },
];
const experience = [
  { when: 'NOW', role: 'Founder & Full-Stack Developer', org: 'Synapex Developers', text: 'Building complete systems, websites, AI tools and automation for clients.' },
  { when: '2026', role: 'Chitungwiza Organiser', org: 'Hack Club', text: 'Organising and supporting a community of young builders.' },
  { when: '2025', role: 'Alumnus', org: 'Ghetto Coders', text: 'Completed a hands-on software development programme.' },
];
const projects: { name: string; category: string; description: string; tags: string[]; url?: string; repo?: string; visual: string }[] = [
  { name: 'Fundo AI', category: 'FULL-STACK / AI PRODUCT', description: 'An AI study companion used by 2,000+ students across Zimbabwe. It turns past papers and topics into notes, quizzes and chat sessions.', tags: ['AI', 'Full-Stack', 'Node.js'], url: 'https://fundoai.synapex.co.zw', visual: 'ai' },
  { name: 'St. Mary’s High School', category: 'FULL-STACK / EDUCATION', description: 'The complete website for St. Mary’s High School, Harare — a 63-year institution of 1,261 students. Admissions, history and school life, shipped end to end.', tags: ['Full-Stack', 'React', 'Web Design'], url: 'https://stmarys.synapex.co.zw', visual: 'school' },
  { name: 'WA-OTP-BOT', category: 'AUTOMATION / MESSAGING', description: 'Connecting websites with WhatsApp. A Baileys-powered bot that delivers one-time passwords for third-party platforms.', tags: ['JavaScript', 'Baileys', 'Node.js'], repo: 'WA-OTP-BOT', visual: 'bot' },
  { name: 'Zero-Ping', category: 'DEVELOPER TOOLS / MONITORING', description: 'A little peace of mind for your deployments. Regular ping requests keep free hosted instances awake and online.', tags: ['JavaScript', 'Monitoring', 'Automation'], repo: 'Zero-Ping', visual: 'ping' },
  { name: 'Panorama Maths', category: 'WEB DEVELOPMENT / EDUCATION', description: 'Bringing learning online. A web experience for Panorama Maths Tutors, connecting students with maths tutoring.', tags: ['TypeScript', 'Web Development'], repo: 'Panorama-Maths-Tutors', visual: 'maths' },
];

function ProjectVisual({ type, index }: { type: string; index: number }) {
  const captions: Record<string, string> = { ai: 'LEARNING, SUPERCHARGED', school: 'A LEGACY, ONLINE', bot: 'CONNECTED BY CODE', ping: 'ALWAYS IN THE LOOP', maths: 'A NEW WAY TO LEARN' };
  return <div className={`project-visual visual-${type}`} aria-hidden="true">
    <span className="visual-caption">{captions[type]}</span>
    {type === 'ai' ? <div className="ai-graphic"><span className="ai-orb"><Sparkles size={26} /></span><div className="ai-lines"><i /><i /><i /></div><div className="ai-card"><small>AI TUTOR</small><strong>Quiz · Notes · Chat</strong></div></div>
      : type === 'school' ? <div className="school-graphic"><span className="school-badge"><GraduationCap size={26} /></span><div><strong>EST. 1962</strong><small>1,261 STUDENTS · 55 FACULTY</small></div></div>
      : type === 'bot' ? <div className="bot-graphic"><div className="bot-node"><MessageCircle size={29} /></div><div className="bot-connection" /><div className="otp-node"><small>ONE-TIME PASSWORD</small><strong>• • • • • •</strong></div><div className="bot-connection" /><div className="bot-node"><Code2 size={27} /></div></div>
      : type === 'ping' ? <div className="ping-graphic"><div className="ping-top"><span>ZERO / PING</span><Activity size={15} /></div><div className="ping-bars">{Array.from({ length: 28 }, (_, i) => <i key={i} />)}</div><div className="ping-bottom"><span>KEEP THINGS RUNNING.</span><span>↗</span></div></div>
        : <div className="math-graphic"><span>ƒ</span><div><strong>Panorama</strong><small>MATHEMATICS, CONNECTED.</small></div></div>}
    <span className="visual-number">0{index + 1} / SELECTED WORK</span>
  </div>;
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('.nav-wrap')) setMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', dismiss); document.removeEventListener('keydown', escape); };
  }, [menuOpen]);
  useEffect(() => {
    const reveals = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveals.unobserve(entry.target); } }), { threshold: .1 });
    document.querySelectorAll('.reveal').forEach(el => reveals.observe(el));
    const sections = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-15% 0px -60% 0px' });
    document.querySelectorAll('main > section[id]').forEach(el => sections.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { reveals.disconnect(); sections.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); setCopyError(false); window.setTimeout(() => setCopied(false), 3000); }
    catch { setCopyError(true); }
  }
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);
  const updateForm = (key: 'name' | 'email' | 'message') => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setForm(f => ({ ...f, [key]: e.target.value })); setFormSent(false); };
  function submitMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = form.name.trim(), from = form.email.trim(), message = form.message.trim();
    if (!name || !from || !message) { setFormError('Please fill in your name, email and message.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) { setFormError('That email address doesn’t look right.'); return; }
    setFormError('');
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${from})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setFormSent(true);
  }
  return <>
    <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}><div className="navbar shell">
      <a className="wordmark" href="#home" aria-label="Darrell home"><span className="brand-symbol">✳</span> darrell<small>.</small></a>
      <nav id="main-navigation" className={`nav-links ${menuOpen ? 'menu-open' : ''}`} aria-label="Main navigation">{['home', 'work', 'services', 'skills', 'experience', 'about', 'contact'].map(section => <a key={section} href={`#${section}`} onClick={() => setMenuOpen(false)} className={active === section ? 'active' : ''}>{section.charAt(0).toUpperCase() + section.slice(1)}</a>)}</nav>
      <Button asChild variant="glass" className="nav-contact"><a href={`mailto:${email}`}>Let’s talk <ArrowUpRight size={14} /></a></Button>
      <Button variant="glass" size="icon" className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
    </div></header>
    <main>
      <section id="home" className="hero">
        <img src={glassArt} width={1920} height={1088} alt="Sculptural flowing mint-green glass ribbon" className="hero-art" fetchPriority="high" />
        <div className="hero-content shell intro">
          <div className="hero-kicker"><span className="status-dot" /> Curious mind. Constantly building.</div>
          <h1>Darrell<span>Mucheri.</span></h1>
          <div className="hero-role">Full-Stack Developer <span className="role-sep">/</span> Builder <span className="role-sep">/</span> Curious human</div>
          <p className="hero-description">Turning the “what if” into what’s next.<br />I design, build and ship complete systems — front end, back end and everything in between.</p>
          <div className="hero-actions"><Button asChild variant="mint"><a href="#work">Explore my work <ArrowUpRight /></a></Button><Button asChild variant="glass"><a href={resume} download>Download résumé <Download /></a></Button></div>
          <div className="hero-socials"><a href={github} target="_blank" rel="noreferrer" aria-label="Darrell on GitHub" title="GitHub"><Github size={17} /></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="Darrell on LinkedIn" title="LinkedIn"><Linkedin size={16} /></a><a href={`mailto:${email}`} aria-label="Email Darrell" title="Email"><Mail size={17} /></a><span /><a href="https://x.com/mrfr4nkofc" target="_blank" rel="noreferrer" aria-label="Darrell on X" title="X"><X size={16} /></a></div>
        </div>
        <div className="floating-note"><Code2 size={23} /><div><strong>Always learning. Always shipping.</strong><span>From Harare, with curiosity.</span></div></div>
        <div className="hero-bottom shell"><p><MapPin size={12} /> Harare, Zimbabwe <span>·</span> Building beyond borders</p><a className="scroll-link" href="#work">A little further down <ArrowDown size={13} /></a></div>
      </section>
      <div className="tech-strip" aria-label="Technologies I work with"><div className="marquee"><div className="marquee-track">{[...ticker, ...ticker].map((item, i) => <span key={i} className="marquee-item"><span className="brand-symbol">✳</span>{item}</span>)}</div></div></div>
      <section id="work" className="section shell">
        <div className="section-heading reveal"><div><div className="eyebrow">SELECTED WORK</div><h2>A few things I’ve built.</h2><p>Ideas turned into code. Code turned into something useful.</p></div><a href={`${github}?tab=repositories`} className="text-link" target="_blank" rel="noreferrer">All projects on GitHub <ArrowUpRight size={15} /></a></div>
        <div className="project-grid">{projects.map((project, i) => <a key={project.name} className="project-card reveal" href={project.url ?? `${github}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><ProjectVisual type={project.visual} index={i} /><div className="project-copy"><div className="project-topline"><span className="project-category">{project.category}</span><ArrowUpRight size={16} className="text-muted-foreground" /></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></a>)}</div>
      </section>
      <section id="services" className="section shell"><div className="section-heading reveal"><div><div className="eyebrow">WHAT I DO</div><h2>How I can help.</h2><p>From idea to shipped product, with care at every step.</p></div></div><div className="service-grid">{services.map(({ icon: Icon, title, text }) => <div key={title} className="service-card reveal"><span className="service-icon"><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></div>)}</div></section>
      <section id="skills" className="section shell skills-section">
        <div className="section-heading reveal"><div><div className="eyebrow">TECH STACK & SKILLS</div><h2>What I build with<span className="text-primary">.</span></h2><p>From the first interface to the last deployment.</p></div><span className="stack-signature"><Code2 size={16} /> End to end.</span></div>
        <div className="skills-grid">{skillGroups.map(({ title, icon: Icon, tone, names }, groupIndex) => <div key={title} className={`skill-group skill-tone-${tone}`}>
          <div className="skill-group-heading reveal"><span><Icon size={18} />{title}</span><small>0{groupIndex + 1}</small></div>
          <div className="skill-rows">{names.map((name, i) => {
            const skill = skills.find(item => item.name === name);
            if (!skill) return null;
            return <div key={name} className="skill-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="skill-mark" aria-hidden="true">{skillMarks[name]}</span>
              <div className="skill-detail"><div className="skill-top"><span className="skill-name">{name}</span><span className="skill-pct">{skill.level}<small>%</small></span></div><div className="skill-track" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.level}><div className="skill-fill" style={{ '--level': `${skill.level}%` } as CSSProperties} /></div></div>
            </div>;
          })}</div>
        </div>)}</div>
      </section>
      <section id="experience" className="section shell"><div className="section-heading reveal"><div><div className="eyebrow">EXPERIENCE</div><h2>Where I’ve been building.</h2><p>A short timeline. The full story is in my résumé.</p></div><Button asChild variant="mint"><a href={resume} download>Download résumé <Download /></a></Button></div><ol className="timeline">{experience.map(item => <li key={item.org} className="timeline-item reveal"><span className="timeline-when">{item.when}</span><div><h3><Briefcase size={15} /> {item.role} <span>· {item.org}</span></h3><p>{item.text}</p></div></li>)}</ol></section>
      <section id="about" className="section about-section"><div className="shell about-layout"><div className="about-heading reveal"><div className="eyebrow">BEYOND THE CODE</div><h2>Driven by curiosity.<br />Built on <span>possibility.</span></h2></div><div className="about-copy reveal"><p>I’m Darrell, a full-stack developer based in <strong>Harare, Zimbabwe</strong> and the founder of <a href="https://synapex.co.zw" target="_blank" rel="noreferrer" className="text-primary">Synapex Developers</a>. I’m fascinated by the why and how behind things — and even more excited to build what comes next.</p><p>My work is full-stack: complete systems for schools and businesses like <a href="https://stmarys.synapex.co.zw" target="_blank" rel="noreferrer" className="text-primary">St. Mary’s High School</a> and <a href="https://fundoai.synapex.co.zw" target="_blank" rel="noreferrer" className="text-primary">Fundo AI</a>, WhatsApp automation, and developer tools. Beyond the browser, I’m exploring Android development and machine learning, and helping grow the local tech community.</p><div className="about-facts"><div><strong>Synapex</strong><span>FOUNDER & DEVELOPER</span></div><div><strong>Hack Club</strong><span>CHITUNGWIZA ORGANISER · 2026</span></div><div><strong>Ghetto Coders</strong><span>ALUMNUS · 2025</span></div><div><strong>Always a student</strong><span>LEARNING THE WHY’S & HOW’S</span></div></div></div></div></section>
      <section id="contact" className="contact-section"><div className="shell contact-layout reveal">
        <div><div className="eyebrow">LET’S MAKE SOMETHING</div><h2>Good things start<br />with a conversation.</h2><p>A project, a collaboration, or just a hello. Tell me what you’re thinking — I’m all ears.</p><div className="contact-actions"><Button asChild variant="mint"><a href={`mailto:${email}`}>Say hello <ArrowUpRight /></a></Button><Button variant="glass" size="icon" className="rounded-full size-12" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'} title={copied ? 'Email copied' : 'Copy email address'}>{copied ? <Check /> : <Copy />}</Button></div><p className="copy-status" role="status">{copied ? 'Email address copied.' : copyError ? email : ''}</p></div>
        <form className="contact-form" onSubmit={submitMessage} noValidate aria-label="Contact form">
          <div className="form-row">
            <label>Name<input type="text" name="name" value={form.name} maxLength={100} placeholder="Your name" onChange={updateForm('name')} required /></label>
            <label>Email<input type="email" name="email" value={form.email} maxLength={255} placeholder="you@example.com" onChange={updateForm('email')} required /></label>
          </div>
          <label>Message<textarea name="message" rows={5} value={form.message} maxLength={1000} placeholder="What would you like to build?" onChange={updateForm('message')} required /></label>
          {formError && <p className="form-status form-error" role="alert">{formError}</p>}
          <div className="form-foot"><Button type="submit" variant="mint">Send message <ArrowUpRight /></Button><p className="form-status" role="status">{formSent ? 'Your email app opened with the message ready to send.' : ''}</p></div>
        </form>
      </div></section>
    </main>
    <footer className="site-footer">
      <div className="shell footer-cta reveal"><h2>Have an idea?<br /><span>Let’s build it.</span></h2><Button asChild variant="mint"><a href={`mailto:${email}`}>Start a conversation <ArrowUpRight /></a></Button></div>
      <div className="shell footer-grid">
        <div className="footer-brand"><a className="wordmark" href="#home" aria-label="Darrell home"><span className="brand-symbol">✳</span> darrell<small>.</small></a><p>Full-stack developer & founder of Synapex Developers — building complete systems, AI products and useful tools from Harare, Zimbabwe.</p><div className="footer-socials"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15} /></a><a href="https://x.com/mrfr4nkofc" target="_blank" rel="noreferrer" aria-label="X"><X size={15} /></a><a href={`mailto:${email}`} aria-label="Email"><Mail size={16} /></a></div></div>
        <nav className="footer-col" aria-label="Footer navigation"><h4>Explore</h4>{['work', 'services', 'skills', 'experience', 'about', 'contact'].map(s => <a key={s} href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>)}</nav>
        <div className="footer-col"><h4>Resources</h4><a href={resume} download>Download résumé</a><a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">All projects</a><a href="https://synapex.co.zw" target="_blank" rel="noreferrer">Synapex Developers</a></div>
        <div className="footer-col"><h4>Get in touch</h4><a href={`mailto:${email}`}>{email}</a><span className="footer-meta"><MapPin size={12} /> Harare, Zimbabwe</span><span className="footer-meta"><span className="status-dot" /> Open to new projects</span></div>
      </div>
      <div className="shell footer-bottom"><span>© 2026 Darrell Mucheri. All rights reserved.</span><span>Made with intent. And a little curiosity.</span><a className="text-link" href="#home">Back to top <ArrowUpRight size={11} /></a></div>
    </footer>
  </>;
}
