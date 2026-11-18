import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { getSiteContent } from '@/lib/content.functions';
import { useEffect, useState, type ChangeEvent, type CSSProperties, type FormEvent } from 'react';
import { ArrowUpRight, ArrowDown, Github, Linkedin, Mail, MapPin, Code2, Menu, X, Download, Globe, Bot, Briefcase, Copy, Check, MessageCircle, Activity, Sparkles, GraduationCap, Database, Layers, Palette, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import workspaceArt from '@/assets/developer-workspace.jpg';
import { ArcText } from '@/components/arc-text';
import { MediaImage } from '@/components/media-image';
import { SiteLoading } from '@/components/site-loading';

const siteQuery = queryOptions({ queryKey: ['site-content'], queryFn: () => getSiteContent() });

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Darrell Mucheri — Full-Stack Developer' },
    { name: 'description', content: 'Darrell Mucheri is a full-stack developer and Synapex founder in Harare, Zimbabwe, building complete web systems, AI products and automation — from St. Mary’s High School to Fundo AI.' },
    { property: 'og:title', content: 'Darrell Mucheri — Full-Stack Developer' },
    { property: 'og:description', content: 'Complete web systems, AI products and automation, built end to end. See Darrell Mucheri’s work and get in touch.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { property: 'og:url', content: 'https://darrellmucheri.com/' },
    { name: 'keywords', content: 'Darrell Mucheri, full-stack developer Zimbabwe, Harare web developer, Synapex Developers, web applications, AI products, WhatsApp bot developer, portfolio' },
  ],
  links: [{ rel: 'canonical', href: 'https://darrellmucheri.com/' }],
  scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Darrell Mucheri', url: 'https://darrellmucheri.com', image: 'https://darrellmucheri.com/og-image.jpg', jobTitle: 'Full-Stack Developer', email: 'mailto:darrelmucheri@gmail.com', worksFor: { '@type': 'Organization', name: 'Synapex Developers', url: 'https://synapex.co.zw' }, address: { '@type': 'PostalAddress', addressLocality: 'Harare', addressCountry: 'ZW' }, sameAs: ['https://github.com/mrfr8nk', 'https://www.linkedin.com/in/darrell-mucheri-aa5969301', 'https://x.com/mrfr4nkofc'], knowsAbout: ['JavaScript', 'TypeScript', 'Node.js', 'React', 'Python', 'PostgreSQL', 'Full-stack web development', 'AI products', 'WhatsApp automation'] }) }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteQuery),
  pendingComponent: () => <SiteLoading />,
  pendingMs: 150,
  component: Portfolio,
});

const github = 'https://github.com/mrfr8nk';
const email = 'darrelmucheri@gmail.com';
const linkedin = 'https://www.linkedin.com/in/darrell-mucheri-aa5969301';
const skillGroups = [
  { title: 'Languages', icon: Code2, tone: 'blue', names: ['JavaScript', 'TypeScript', 'Python'] },
  { title: 'Front end', icon: Layers, tone: 'sky', names: ['React', 'HTML & CSS'] },
  { title: 'Back end & data', icon: Database, tone: 'sky', names: ['Node.js', 'Databases & APIs'] },
  { title: 'Tools & automation', icon: Bot, tone: 'silver', names: ['Git & GitHub', 'AI integration', 'WhatsApp automation (Baileys)'] },
  { title: 'Graphic design', icon: Palette, tone: 'silver', names: [] as string[] },
];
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
  const { data: { projects, skills, designs, resume, posts } } = useSuspenseQuery(siteQuery);
  const designTypes = ['All', ...Array.from(new Set(designs.map(d => d.category)))];
  const [designFilter, setDesignFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const shownDesigns = designs.filter(d => designFilter === 'All' || d.category === designFilter);
  useEffect(() => {
    if (lightbox === null) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(null); if (e.key === 'ArrowRight') setLightbox(i => i === null ? i : (i + 1) % shownDesigns.length); if (e.key === 'ArrowLeft') setLightbox(i => i === null ? i : (i - 1 + shownDesigns.length) % shownDesigns.length); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [lightbox, shownDesigns.length]);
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
    const sections = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-15% 0px -60% 0px' });
    document.querySelectorAll('main > section[id]').forEach(el => sections.observe(el));
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--scroll-progress', max > 0 ? String(window.scrollY / max) : '0');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { sections.disconnect(); window.removeEventListener('scroll', onScroll); document.documentElement.style.setProperty('--scroll-progress', '0'); };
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
    <div className="scroll-progress" aria-hidden="true" />
    <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}><div className="navbar shell">
      <a className="wordmark" href="#home" aria-label="Darrell home"><Code2 className="brand-symbol" aria-hidden="true" /> darrell<small>.</small></a>
      <nav id="main-navigation" className={`nav-links ${menuOpen ? 'menu-open' : ''}`} aria-label="Main navigation">{['home', 'work', 'designs', 'skills', 'blog', 'about', 'contact'].map(section => <a key={section} href={`#${section}`} onClick={() => setMenuOpen(false)} className={active === section ? 'active' : ''}>{section.charAt(0).toUpperCase() + section.slice(1)}</a>)}</nav>
      <Button asChild variant="studio" className="nav-contact"><a href="#contact">Let’s talk <ArrowUpRight size={14} /></a></Button>
      <Button variant="glass" size="icon" className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
    </div></header>
    <main>
      <section id="home" className="hero">
        <MediaImage src={workspaceArt} width={1920} height={1088} alt="Minimal developer workstation with a silver monitor and mechanical keyboard" className="hero-art" fetchPriority="high" />
        <div className="hero-content shell intro">
          <div className="hero-kicker"><span className="status-dot" /> FULL-STACK DEVELOPER · HARARE, ZW</div>
          <h1><span className="hero-name-line"><span className="text-load">Darrell</span></span><span className="hero-name-line"><ArcText className="hero-name-accent"><span className="text-load">Mucheri<span className="name-period">.</span></span></ArcText></span></h1>
          <div className="hero-role"><span>Full-Stack Developer</span><span className="role-sep">/</span><span>Synapex Founder</span></div>
          <p className="hero-description">Considered design. Complete systems.<br />I turn ambitious ideas into things that work.</p>
          <div className="hero-actions"><Button asChild variant="studio"><a href="#work">Explore my work <ArrowUpRight /></a></Button><Button asChild variant="glass"><a href={resume} download>Download résumé <Download /></a></Button></div>
          <div className="hero-socials"><a href={github} target="_blank" rel="noreferrer" aria-label="Darrell on GitHub" title="GitHub"><Github size={17} /></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="Darrell on LinkedIn" title="LinkedIn"><Linkedin size={16} /></a><a href={`mailto:${email}`} aria-label="Email Darrell" title="Email"><Mail size={17} /></a><span /><a href="https://x.com/mrfr4nkofc" target="_blank" rel="noreferrer" aria-label="Darrell on X" title="X"><X size={16} /></a></div>
        </div>
        <div className="hero-bottom shell"><p><MapPin size={12} /> Based in Harare. Building everywhere.</p><a className="scroll-link" href="#work"><span className="scroll-indicator"><ArrowDown size={16} /></span> SCROLL TO EXPLORE</a></div>
      </section>
      <div className="tech-strip" aria-label="Technologies I work with"><div className="marquee"><div className="marquee-track">{[...ticker, ...ticker].map((item, i) => <span key={i} className="marquee-item"><span className="brand-symbol">✳</span>{item}</span>)}</div></div></div>
      <section id="work" className="section work-section"><div className="shell">
        <div className="section-heading reveal"><div><div className="eyebrow"><span>01 / SELECTED WORK</span><span>CODE → REAL WORLD</span></div><h2>A few things<br /><ArcText>I’ve built<span className="heading-period">.</span></ArcText></h2></div><a href={`${github}?tab=repositories`} className="text-link" target="_blank" rel="noreferrer">All projects on GitHub <ArrowUpRight size={15} /></a></div>
        <div className="project-grid">{projects.map((project, i) => <a key={project.id} className="project-card reveal" href={project.url ?? `${github}/${project.repo}`} target="_blank" rel="noreferrer" aria-label={`View ${project.name}`}><div className="project-copy"><div className="project-topline"><span className="project-index">{String(i + 1).padStart(2, '0')}</span><span className="project-category">{project.category}</span><ArrowUpRight size={24} className="project-arrow" /></div><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-open">View project <ArrowUpRight size={15} /></span></div>{project.image_url ? <div className="project-visual"><MediaImage src={project.image_url} alt={`${project.name} cover`} className="project-shot" loading="lazy" /></div> : <ProjectVisual type={project.visual} index={i} />}</a>)}</div>
      </div></section>
      <section id="designs" className="section shell">
        <div className="section-heading reveal"><div><div className="eyebrow">02 / VISUAL DESIGN</div><h2>Beyond the <ArcText>browser<span className="text-primary">.</span></ArcText></h2><p>Logos, flyers and brand identities. A different kind of building.</p></div><span className="stack-signature"><PenLine size={16} /> A visual point of view.</span></div>
        {designs.length > 0 ? <>
          <div className="design-filters reveal" role="tablist" aria-label="Filter designs">{designTypes.map(t => <Button key={t} type="button" variant="glass" role="tab" aria-selected={designFilter === t} className={designFilter === t ? 'active' : ''} onClick={() => setDesignFilter(t)}>{t}</Button>)}</div>
          <div className="design-grid">{shownDesigns.map((d, i) => <Button type="button" variant="ghost" key={d.id} className="design-tile reveal" style={{ transitionDelay: `${(i % 8) * 60}ms` }} onClick={() => setLightbox(i)} aria-label={`Open ${d.title}`}><MediaImage src={d.image_url} alt={d.title} loading="lazy" className="design-image" /><span className="design-meta"><small>{d.category}</small><strong>{d.title}</strong><ArrowUpRight size={18} /></span></Button>)}</div>
        </> : <div className="design-empty reveal"><Palette size={22} /><p>New logos and flyers are on the way.</p></div>}
      </section>
      <section id="services" className="section shell"><div className="section-heading reveal"><div><div className="eyebrow">03 / WHAT I DO</div><h2>From first idea.<br />To <ArcText>final deploy<span className="text-primary">.</span></ArcText></h2></div></div><div className="service-grid">{services.map(({ icon: Icon, title, text }, i) => <div key={title} className="service-card reveal"><div className="service-top"><span className="service-icon"><Icon size={24} /></span><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p><ArrowUpRight className="service-arrow" size={21} aria-hidden="true" /></div>)}</div></section>
      <section id="skills" className="section shell skills-section">
        <div className="section-heading reveal"><div><div className="eyebrow">04 / THE TOOLKIT</div><h2>What I <ArcText>build with<span className="text-primary">.</span></ArcText></h2><p>From the first interface to the last deployment.</p></div><span className="stack-signature"><Code2 size={16} /> End to end.</span></div>
        <div className="skills-grid">{skillGroups.map(({ title, icon: Icon, tone }, groupIndex) => ({ title, Icon, tone, groupIndex, list: skills.filter(sk => sk.group_title === title) })).filter(g => g.list.length).map(({ title, Icon, tone, groupIndex, list }) => <div key={title} className={`skill-group skill-tone-${tone} reveal`}>
          <div className="skill-group-heading reveal"><span><Icon size={18} />{title}</span><small>0{groupIndex + 1}</small></div>
          <div className="skill-rows">{list.map((skill, i) => {
            const name = skill.name;
            return <div key={name} className="skill-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="skill-mark" aria-hidden="true">{skill.mark || name.slice(0, 2)}</span>
              <div className="skill-detail"><div className="skill-top"><span className="skill-name">{name}</span><span className="skill-pct">{skill.level}<small>%</small></span></div><div className="skill-track" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.level}><div className="skill-fill" style={{ '--level': `${skill.level}%` } as CSSProperties} /></div></div>
            </div>;
          })}</div>
        </div>)}</div>
      </section>
      <section id="experience" className="section shell"><div className="section-heading reveal"><div><div className="eyebrow">05 / THE JOURNEY</div><h2>Always <ArcText>building<span className="text-primary">.</span></ArcText></h2><p>A short timeline. The full story is in my résumé.</p></div><Button asChild variant="glass"><a href={resume} download>Download résumé <Download /></a></Button></div><ol className="timeline">{experience.map(item => <li key={item.org} className="timeline-item reveal"><span className="timeline-when">{item.when}</span><div><h3><Briefcase size={15} /> {item.role} <span>· {item.org}</span></h3><p>{item.text}</p></div></li>)}</ol></section>
      <section id="blog" className="section shell">
        <div className="section-heading reveal"><div><div className="eyebrow">06 / FIELD NOTES</div><h2>Notes from <ArcText>the build<span className="text-primary">.</span></ArcText></h2><p>Stories, lessons and ideas from the things I make.</p></div><Link to="/blog" className="text-link">All posts <ArrowUpRight size={15} /></Link></div>
        {posts.length > 0 ? <div className="blog-grid">{posts.map(p => <Link key={p.id} to="/blog/$slug" params={{ slug: p.slug }} className="project-card blog-card reveal">{p.cover_url ? <MediaImage src={p.cover_url} alt="" className="blog-cover" loading="lazy" /> : <div className="blog-cover blog-cover-empty">✳</div>}<div className="project-copy"><div className="project-topline"><span className="project-category">{p.published_at ? new Date(p.published_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''}</span><ArrowUpRight size={16} /></div><h3>{p.title}</h3><p>{p.excerpt}</p></div></Link>)}</div> : <div className="design-empty reveal"><PenLine size={22} /><p>First posts coming soon.</p></div>}
      </section>
      <section id="about" className="section about-section"><div className="shell about-layout"><div className="about-heading reveal"><div className="eyebrow">07 / THE PERSON BEHIND IT</div><h2>Curiosity is<br />the <ArcText>constant.</ArcText></h2></div><div className="about-copy reveal"><p>I’m Darrell, a full-stack developer based in <strong>Harare, Zimbabwe</strong> and the founder of <a href="https://synapex.co.zw" target="_blank" rel="noreferrer">Synapex Developers</a>. I’m fascinated by the why and how behind things — and even more excited to build what comes next.</p><p>My work is full-stack: complete systems for schools and businesses like <a href="https://stmarys.synapex.co.zw" target="_blank" rel="noreferrer">St. Mary’s High School</a> and <a href="https://fundoai.synapex.co.zw" target="_blank" rel="noreferrer">Fundo AI</a>, WhatsApp automation, and developer tools. Beyond the browser, I’m exploring Android development and machine learning, and helping grow the local tech community.</p><div className="about-facts"><div><strong>Synapex</strong><span>FOUNDER & DEVELOPER</span></div><div><strong>Hack Club</strong><span>CHITUNGWIZA ORGANISER · 2026</span></div><div><strong>Ghetto Coders</strong><span>ALUMNUS · 2025</span></div><div><strong>Always a student</strong><span>LEARNING THE WHY’S & HOW’S</span></div></div></div></div></section>
      <section id="contact" className="contact-section"><div className="shell contact-layout reveal">
        <div><div className="eyebrow">08 / YOUR NEXT BIG THING</div><h2>Let’s make<br />it <ArcText className="text-primary">happen.</ArcText></h2><p>A project, a collaboration, or just a hello. Tell me what you’re thinking.</p><div className="contact-actions"><Button asChild variant="studio"><a href={`mailto:${email}`}>Say hello <ArrowUpRight /></a></Button><Button variant="glass" size="icon" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'} title={copied ? 'Email copied' : 'Copy email address'}>{copied ? <Check /> : <Copy />}</Button></div><p className="copy-status" role="status">{copied ? 'Email address copied.' : copyError ? email : ''}</p></div>
        <form className="contact-form" onSubmit={submitMessage} noValidate aria-label="Contact form">
          <div className="form-row">
            <label>Name<input type="text" name="name" value={form.name} maxLength={100} placeholder="Your name" onChange={updateForm('name')} required /></label>
            <label>Email<input type="email" name="email" value={form.email} maxLength={255} placeholder="you@example.com" onChange={updateForm('email')} required /></label>
          </div>
          <label>Message<textarea name="message" rows={5} value={form.message} maxLength={1000} placeholder="What would you like to build?" onChange={updateForm('message')} required /></label>
          {formError && <p className="form-status form-error" role="alert">{formError}</p>}
          <div className="form-foot"><Button type="submit" variant="studio">Send message <ArrowUpRight /></Button><p className="form-status" role="status">{formSent ? 'Your email app opened with the message ready to send.' : ''}</p></div>
        </form>
      </div></section>
    {lightbox !== null && shownDesigns[lightbox] && <div className="lightbox" role="dialog" aria-modal="true" aria-label={shownDesigns[lightbox].title} onClick={() => setLightbox(null)}>
      <figure onClick={e => e.stopPropagation()}><MediaImage className="lightbox-image" src={shownDesigns[lightbox].image_url} alt={shownDesigns[lightbox].title} /><figcaption><small>{shownDesigns[lightbox].category}</small><strong>{shownDesigns[lightbox].title}</strong>{shownDesigns[lightbox].description && <span>{shownDesigns[lightbox].description}</span>}</figcaption></figure>
      <Button variant="glass" size="icon" className="lightbox-close" aria-label="Close" onClick={() => setLightbox(null)}><X /></Button>
    </div>}
    </main>
    <footer className="site-footer">
      <div className="shell footer-cta reveal"><h2>Darrell Mucheri<span>.</span></h2><a className="footer-top" href="#home" aria-label="Back to top"><ArrowUpRight size={28} /></a></div>
      <div className="shell footer-grid">
        <div className="footer-brand"><a className="wordmark" href="#home" aria-label="Darrell home"><Code2 className="brand-symbol" aria-hidden="true" /> darrell<small>.</small></a><p>Full-stack developer & founder of Synapex Developers — building complete systems, AI products and useful tools from Harare, Zimbabwe.</p><div className="footer-socials"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={15} /></a><a href="https://x.com/mrfr4nkofc" target="_blank" rel="noreferrer" aria-label="X"><X size={15} /></a><a href={`mailto:${email}`} aria-label="Email"><Mail size={16} /></a></div></div>
        <nav className="footer-col" aria-label="Footer navigation"><h4>Explore</h4>{['work', 'designs', 'services', 'skills', 'experience', 'blog', 'about', 'contact'].map(s => <a key={s} href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>)}</nav>
        <div className="footer-col"><h4>Resources</h4><a href={resume} download>Download résumé</a><Link to="/blog">Blog</Link><a href={`${github}?tab=repositories`} target="_blank" rel="noreferrer">All projects</a><a href="https://synapex.co.zw" target="_blank" rel="noreferrer">Synapex Developers</a></div>
        <div className="footer-col"><h4>Get in touch</h4><a href={`mailto:${email}`}>{email}</a><span className="footer-meta"><MapPin size={12} /> Harare, Zimbabwe</span><span className="footer-meta"><span className="status-dot" /> Open to new projects</span></div>
      </div>
      <div className="shell footer-bottom"><span>© 2026 Darrell Mucheri. All rights reserved.</span><span>Made with intent. And a little curiosity. <Link to="/auth" className="admin-link">Admin</Link></span><a className="text-link" href="#home">Back to top <ArrowUpRight size={11} /></a></div>
    </footer>
  </>;
}
