import { FormEvent, useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  Asterisk,
  Check,
  ChevronDown,
  Instagram,
  Layers3,
  Linkedin,
  Menu,
  MonitorSmartphone,
  MousePointer2,
  PenTool,
  Send,
  Settings2,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';

const brandAsset = '/viber_image_2026-11-25_10-51-49-365.png';

const portfolio = [
  {
    number: '01',
    title: 'Obsidian House',
    category: 'Digital Experience',
    description: 'A dark, editorial home for a new generation of architecture.',
    tags: ['Strategy', 'Web design', 'Development'],
    image: 'https://images.pexels.com/photos/29370764/pexels-photo-29370764.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'warm',
  },
  {
    number: '02',
    title: 'After Hours',
    category: 'Brand Platform',
    description: 'A cinematic digital identity for a culture-led creative space.',
    tags: ['Direction', 'UI/UX', 'Motion'],
    image: 'https://images.pexels.com/photos/4123585/pexels-photo-4123585.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'blue',
  },
  {
    number: '03',
    title: 'Form / Function',
    category: 'Product Interface',
    description: 'A calm, considered interface for objects made to last.',
    tags: ['E-commerce', 'Design system', 'Build'],
    image: 'https://images.pexels.com/photos/7828655/pexels-photo-7828655.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tone: 'cream',
  },
];

const services = [
  { icon: MonitorSmartphone, title: 'Website Development', text: 'Modern, responsive and high-performance websites made to move at the speed of your ambition.' },
  { icon: PenTool, title: 'UI/UX Design', text: 'Beautiful, intuitive interfaces that give every click a clear purpose and every brand a distinct voice.' },
  { icon: MousePointer2, title: 'Landing Pages', text: 'Focused digital spaces designed to turn attention into action without sacrificing personality.' },
  { icon: ShoppingBag, title: 'E-commerce Development', text: 'Thoughtful storefronts and shopping experiences that make choosing, buying and returning feel effortless.' },
  { icon: Layers3, title: 'Website Redesign', text: 'A sharper digital presence for brands that have outgrown the way they currently show up.' },
  { icon: Settings2, title: 'Website Maintenance', text: 'Ongoing care, updates and optimization that keeps your most important digital asset working hard.' },
];

const process = [
  { number: '01', title: 'Discovery', text: "We get close to the problem, understand your world and define what success should feel like." },
  { number: '02', title: 'Design', text: 'We shape a visual direction and experience that feels unmistakably yours.' },
  { number: '03', title: 'Development', text: 'We turn the considered design into a fast, flexible and fully functional website.' },
  { number: '04', title: 'Launch', text: 'We test every detail, tune the final moments and put your new presence into the world.' },
];

function BrandMark({ dark = false }: { dark?: boolean }) {
  return (
    <a className={`brand-lockup ${dark ? 'brand-lockup-dark' : ''}`} href="#home" aria-label="Duacon Studio home">
      <span className="brand-name">DUACON <em>STUDIO</em></span>
    </a>
  );
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 32);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();

  if (!form.current) return;

  setSending(true);
  setError('');

  try {
    await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form.current,
      {
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      }
    );

    form.current.reset();
    setSubmitted(true);
  } catch (err) {
    console.error('Email sending failed:', err);
    setError('Something went wrong. Please try again or email us directly.');
  } finally {
    setSending(false);
  }
};

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className={`site-header ${isScrolled ? 'site-header-scrolled' : ''}`}>
        <BrandMark />
        <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Our work</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />
          <div className="hero-grid" />
          <div className="hero-content page-width">
            <div className="hero-kicker"><span className="kicker-line" /> Independent web studio <span className="kicker-year">Est. 2026</span></div>
            <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
              We build <span>digital</span><br /> experiences.
            </motion.h1>
            <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>
              <p className="hero-intro">Duacon Studio is a creative web development team building modern, high-performance websites and digital experiences that help businesses stand out.</p>
              <div className="hero-actions">
                <a className="button button-light" href="#contact">Let&apos;s work together <ArrowUpRight size={17} /></a>
                <a className="text-link text-link-light" href="#work">Explore our work <span className="link-arrow">↘</span></a>
              </div>
            </motion.div>
            <div className="hero-side-note"><span>Scroll to explore</span><ChevronDown size={16} /></div>
          </div>
          <div className="hero-brand-card">
            <div className="card-label"><Asterisk size={16} /> The studio behind the screen</div>
          </div>
        </section>

        <section className="statement-section page-width" id="about">
          <Reveal className="section-eyebrow"><span>01</span> About the studio</Reveal>
          <div className="statement-layout">
            <Reveal><h2>Small team.<br /><em>Big digital</em><br /> ambitions.</h2></Reveal>
            <Reveal className="statement-copy" delay={0.1}>
              <p className="large-copy">We believe the best digital work happens when good ideas meet great craft.</p>
              <p>Duacon Studio is a small, focused team of web developers and designers who care about the details people feel, even when they can&apos;t quite name them. We make digital experiences that are clear, expressive and built to last.</p>
              <a className="text-link" href="#contact">More about our approach <span className="link-arrow">↗</span></a>
            </Reveal>
          </div>
          <div className="principles-row">
            {['Creativity meets technology', 'Attention to every detail', 'Built with purpose'].map((item, index) => (
              <Reveal className="principle" delay={index * 0.08} key={item}><span>0{index + 1}</span><strong>{item}</strong></Reveal>
            ))}
          </div>
        </section>

        <section className="services-section section-dark" id="services">
          <div className="page-width">
            <Reveal className="section-eyebrow section-eyebrow-light"><span>02</span> What we do</Reveal>
            <div className="section-heading-row">
              <Reveal><h2>Built for <em>attention.</em><br />Made for <em>impact.</em></h2></Reveal>
              <Reveal delay={0.1}><p>From first sketch to final line of code, we combine strategy, design and technology to create work that earns its place in the world.</p></Reveal>
            </div>
            <div className="services-grid">
              {services.map(({ icon: Icon, title, text }, index) => (
                <Reveal className="service-card" delay={index * 0.05} key={title}>
                  <div className="service-card-top"><span className="service-number">0{index + 1}</span><Icon size={22} strokeWidth={1.5} /></div>
                  <h3>{title}</h3><p>{text}</p><span className="service-arrow"><ArrowUpRight size={17} /></span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="work-section page-width" id="work">
          <Reveal className="section-eyebrow"><span>03</span> Selected work</Reveal>
          <div className="section-heading-row work-heading">
            <Reveal><h2>A few things<br /><em>we&apos;ve made.</em></h2></Reveal>
            <Reveal delay={0.1}><p>Concept projects, real thinking and a glimpse into how we turn a blank canvas into a digital presence with character.</p></Reveal>
          </div>
          <Reveal className="work-footer"><span>More work coming soon</span><div className="work-dash" /></Reveal>
        </section>

        <section className="difference-section section-cream">
          <div className="page-width difference-layout">
            <Reveal className="section-eyebrow"><span>04</span> The Duacon difference</Reveal>
            <Reveal className="difference-statement"><h2>Good work is in<br /><em>the details.</em></h2><p>We keep things thoughtful, direct and close to the craft. No layers of process for process&apos;s sake. Just a clear point of view, a considered build and the care to make it feel right.</p></Reveal>
            <div className="difference-grid">
              {['Clean, modern code', 'Custom solutions', 'Responsive by nature', 'Fast and optimized', 'Direct communication', 'Committed to quality'].map((item, index) => <Reveal className="difference-item" delay={index * 0.05} key={item}><span className="check-circle"><Check size={13} /></span><span>{item}</span></Reveal>)}
            </div>
          </div>
        </section>

        <section className="process-section page-width">
          <Reveal className="section-eyebrow"><span>05</span> How we work</Reveal>
          <div className="section-heading-row process-heading"><Reveal><h2>From first thought<br />to <em>final form.</em></h2></Reveal><Reveal delay={0.1}><p>A straightforward process, built around collaboration. You&apos;ll always know where we are, what&apos;s next and why it matters.</p></Reveal></div>
          <div className="process-list">
            {process.map((step, index) => <Reveal className="process-step" delay={index * 0.08} key={step.number}><span className="process-number">{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUpRight className="process-icon" size={19} /></Reveal>)}
          </div>
        </section>

        <section className="contact-section section-dark" id="contact">
          <div className="page-width">
            <Reveal className="section-eyebrow section-eyebrow-light"><span>06</span> Start something good</Reveal>
            <div className="contact-heading"><Reveal><h2>Have a project<br /><em>in mind?</em></h2></Reveal><Reveal delay={0.1}><p>Let&apos;s turn your idea into something exceptional.</p></Reveal></div>
            <div className="contact-grid">
              <div className="contact-details"><p className="contact-note">Tell us a little about what you&apos;re building, where you are in the process and what you&apos;d like to make possible.</p><a className="email-link" href="mailto:duaconstudios@gmail.com">duaconstudios@gmail.com <ArrowUpRight size={17} /></a><div className="social-links"><a href="https://www.instagram.com/stojanovicch.n/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a></div></div>
              <form ref={form} className="contact-form" onSubmit={handleSubmit}>
                {submitted ? <div className="form-success"><span className="success-icon"><Check size={19} /></span><h3>Thanks for reaching out.</h3><p>Your message is in. We&apos;ll be in touch soon.</p><button type="button" className="text-link text-link-light" onClick={() => setSubmitted(false)}>Send another message <span className="link-arrow">↗</span></button></div> : <><div className="form-row"><label>Your name<input required name="name" type="text" placeholder="Jane Smith" /></label><label>Email address<input required name="email" type="email" placeholder="jane@company.com" /></label></div><label>What can we help with?<select name="projectType" defaultValue=""><option value="" disabled>Select a project type</option><option>Website development</option><option>UI/UX design</option><option>Landing page</option><option>E-commerce development</option><option>Something else</option></select></label><label>Tell us about it<textarea required name="message" rows={4} placeholder="A few words about your project, timeline or big idea..." /></label><button
  className="button button-submit"
  type="submit"
  disabled={sending}
>
  {sending ? 'Sending...' : 'Send enquiry'}
  <Send size={16} />
</button>{error && <p className="form-error">{error}</p>}</>}
              </form>
            </div>
            <footer className="site-footer"><BrandMark dark /><span>Crafting the web, one line at a time.</span><span>© 2026 Duacon Studio</span></footer>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
