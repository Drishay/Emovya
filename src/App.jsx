import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Check,
  ChevronDown,
  Compass,
  Heart,
  Leaf,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

const emotions = [
  { name: 'Joy', color: '#E8C77D', detail: 'Lightness, connection, possibility', angle: -90 },
  { name: 'Surprise', color: '#DDAE9C', detail: 'The unexpected, curiosity, wonder', angle: -30 },
  { name: 'Fear', color: '#A8B9A2', detail: 'Uncertainty, protection, anticipation', angle: 30 },
  { name: 'Sadness', color: '#9EAFBE', detail: 'Loss, longing, tenderness', angle: 90 },
  { name: 'Disgust', color: '#B8B59A', detail: 'Aversion, boundaries, discomfort', angle: 150 },
  { name: 'Anger', color: '#CE9384', detail: 'Friction, injustice, unmet needs', angle: 210 },
];

function EmotionWheel() {
  const [active, setActive] = useState(null);

  return (
    <div className="wheel-card" aria-label="Explore six core emotion categories">
      <div className="wheel-topline">
        <span className="eyebrow"><span className="eyebrow-dot" /> A starting point for self-discovery</span>
        <span className="wheel-index">01 / 06</span>
      </div>
      <div className="wheel-stage">
        <div className="wheel-orbit orbit-one" />
        <div className="wheel-orbit orbit-two" />
        <div className="wheel-center">
          <span className="center-spark"><Sparkles size={17} strokeWidth={1.5} /></span>
          <span className="center-title">Your inner<br />landscape</span>
          <span className="center-caption">six ways in</span>
        </div>
        {emotions.map((emotion, index) => (
          <button
            className={`emotion-node node-${index} ${active === emotion.name ? 'is-active' : ''}`}
            key={emotion.name}
            onClick={() => setActive(active === emotion.name ? null : emotion.name)}
            aria-pressed={active === emotion.name}
            style={{ '--emotion-color': emotion.color }}
          >
            <span className="node-dot" />
            <span className="node-label">{emotion.name}</span>
          </button>
        ))}
        <span className="wheel-decoration decoration-one">feel</span>
        <span className="wheel-decoration decoration-two">notice</span>
      </div>
      <div className="wheel-bottom">
        <div className="wheel-note">
          <span className="note-icon"><Compass size={16} /></span>
          <span>{active ? <><strong>{active}.</strong> {emotions.find((item) => item.name === active)?.detail}</> : <>Every emotion has something to tell us. Start by getting curious.</>}</span>
        </div>
        <a className="text-link" href="#learning">Explore the wheel <ArrowUpRight size={15} /></a>
      </div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Emovya home">
          emovya<span className="brand-period">.</span>
        </a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#learning" onClick={closeMenu}>Learn</a>
          <a href="#emotion-ai" onClick={closeMenu}>Emotion AI</a>
          <a href="#reflections" onClick={closeMenu}>Reflections</a>
          <a className="nav-cta" href="#emotion-ai" onClick={closeMenu}>Explore your emotions <ArrowUpRight size={15} /></a>
        </nav>
      </div>
    </header>
  );
}

function App() {
  return (
    <>
      <Header />
      <main id="home">
        <section className="hero section-shell">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> A little closer to understanding yourself</div>
            <h1>Understand what<br />you're <em>feeling.</em></h1>
            <p className="hero-description">You don't need the perfect words. Start with what's on your mind, explore the emotions behind it, and discover a gentler way to respond.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#emotion-ai">Try the Emotion AI <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="#learning">Explore emotions <ArrowDownRight size={17} /></a>
            </div>
            <div className="hero-reassurance"><span className="reassurance-icon"><Heart size={14} /></span> A space to pause, notice and understand.</div>
          </div>
          <div className="hero-visual">
            <div className="visual-wash wash-one" />
            <div className="visual-wash wash-two" />
            <EmotionWheel />
            <span className="visual-caption caption-left">there is more<br />beneath the surface</span>
            <span className="visual-caption caption-right">take a moment<br />to notice</span>
          </div>
          <div className="hero-bottom-mark"><span>01</span><span className="mark-line" /><span>Begin wherever you are</span></div>
        </section>

        <section className="intro-strip">
          <div className="section-shell intro-inner">
            <p>Sometimes, naming what we feel<br /><em>is where understanding begins.</em></p>
            <span className="intro-aside">A thoughtful space for emotional awareness<br />and everyday reflection.</span>
          </div>
        </section>

        <section className="how-section section-shell" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow"><span className="eyebrow-dot" /> A simple place to begin</span>
            <h2>Three small steps.<br /><em>A little more clarity.</em></h2>
            <p>No labels to get right. No need to have it all figured out. Just a moment to check in with yourself.</p>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">01 / EXPRESS</span>
              <div className="step-icon icon-peach"><MessageCircle size={22} strokeWidth={1.5} /></div>
              <h3>Put it into words.</h3>
              <p>Write freely about a moment, a thought, or something you can't quite explain.</p>
              <span className="step-foot">Start anywhere <ArrowUpRight size={14} /></span>
            </article>
            <article className="step-card step-card-featured">
              <span className="step-number">02 / UNDERSTAND</span>
              <div className="step-icon icon-sage"><Brain size={22} strokeWidth={1.5} /></div>
              <h3>Explore what may be there.</h3>
              <p>AI looks for emotional signals in your words and helps make sense of the patterns.</p>
              <span className="step-foot">Stay curious <ArrowUpRight size={14} /></span>
            </article>
            <article className="step-card">
              <span className="step-number">03 / REFLECT</span>
              <div className="step-icon icon-blue"><Leaf size={22} strokeWidth={1.5} /></div>
              <h3>Find a way forward.</h3>
              <p>Explore gentle prompts and practical ways to pause, reflect and respond.</p>
              <span className="step-foot">One step at a time <ArrowUpRight size={14} /></span>
            </article>
          </div>
        </section>

        <section className="learning-section" id="learning">
          <div className="section-shell learning-layout">
            <div className="learning-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> The learning space</span>
              <h2>Get to know the<br /><em>language of emotions.</em></h2>
              <p>Emotions can be layered, surprising and sometimes hard to name. Explore what they mean, how they show up, and how they connect.</p>
              <a className="button button-outline" href="#emotion-wheel">Explore the learning hub <ArrowUpRight size={16} /></a>
              <div className="learning-footnote"><BookOpen size={15} /> Learn at your own pace, without the pressure.</div>
            </div>
            <div className="learning-art" id="emotion-wheel">
              <div className="art-ring ring-large" />
              <div className="art-ring ring-small" />
              <div className="art-leaf leaf-a" />
              <div className="art-leaf leaf-b" />
              <div className="art-center"><span>feelings<br /><em>have</em><br />many shades</span></div>
              <span className="art-tag tag-a">curiosity</span>
              <span className="art-tag tag-b">awareness</span>
              <span className="art-tag tag-c">understanding</span>
              <span className="art-number">02</span>
            </div>
          </div>
        </section>

        <section className="ai-section section-shell" id="emotion-ai">
          <div className="ai-card">
            <div className="ai-card-copy">
              <span className="eyebrow"><span className="eyebrow-dot" /> Your space to express</span>
              <h2>What's been<br /><em>on your mind?</em></h2>
              <p>It can be a sentence, a story, or a feeling you can't quite name. Begin wherever you are.</p>
              <a className="button button-primary" href="#start-writing">Try the Emotion AI <ArrowUpRight size={17} /></a>
              <span className="ai-privacy"><ShieldCheck size={15} /> Your emotions deserve care and context.</span>
            </div>
            <div className="writing-preview" id="start-writing">
              <div className="writing-top"><span className="writing-dot" /><span className="writing-label">A moment to check in</span><span className="writing-time">take your time</span></div>
              <div className="writing-quote">“I've been trying so hard lately, but it feels like I'm not getting anywhere...”</div>
              <div className="writing-bottom"><span>There are no right words.</span><span className="writing-arrow"><ArrowUpRight size={17} /></span></div>
            </div>
          </div>
        </section>

        <section className="reflection-section section-shell" id="reflections">
          <div className="reflection-mark"><Heart size={19} strokeWidth={1.4} /></div>
          <span className="eyebrow">A gentle reminder</span>
          <h2>You are more than<br /><em>any one feeling.</em></h2>
          <p>Emotions are experiences, not definitions of who you are. Give yourself room to notice them, understand them, and let them change.</p>
          <a className="text-link" href="#home">Back to the beginning <ArrowUpRight size={15} /></a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-shell footer-main">
          <div className="footer-brand">
            <a className="brand" href="#home">emovya<span className="brand-period">.</span></a>
            <p>A little more understanding,<br />one moment at a time.</p>
          </div>
          <div className="footer-links">
            <a href="#learning">Learn</a>
            <a href="#emotion-ai">Emotion AI</a>
            <a href="#reflections">Reflections</a>
          </div>
          <div className="footer-disclaimer"><ShieldCheck size={17} /><p>Emovya offers AI-generated emotional insights for reflection and education. It does not diagnose mental-health conditions or replace professional care.</p></div>
        </div>
        <div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} Emovya</span><span>Understand · Reflect · Grow</span></div>
      </footer>
    </>
  );
}

export default App;