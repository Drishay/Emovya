import React, { useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, Brain, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Compass, Heart, Home, Leaf, LockKeyhole, LogIn,
  Menu, MessageCircle, Search, ShieldCheck, Sparkles, Sprout, UserRound,
  X, Bookmark, Clock3, Send, RefreshCw, Lightbulb, Activity, Smile,
} from 'lucide-react';

const EMOTIONS = [
  { name: 'Joy', color: '#E8C77D', description: 'A sense of pleasure, connection, or possibility.', triggers: 'Meaningful moments, connection, progress, play, or something you value.', body: 'You might notice energy, warmth, a smile, or a sense of openness.', related: ['Contentment', 'Gratitude', 'Excitement'], response: 'Pause to notice what feels good. You might want to savour the moment or share it with someone.' },
  { name: 'Sadness', color: '#9EAFBE', description: 'An emotional response that can accompany loss, disappointment, or unmet hopes.', triggers: 'Change, loss, loneliness, disappointment, or something important not going as hoped.', body: 'You might notice low energy, heaviness, tears, or a wish to withdraw.', related: ['Grief', 'Loneliness', 'Disappointment'], response: 'Allow some space for the feeling. A small supportive activity or connection with someone trusted may help.' },
  { name: 'Anger', color: '#CE9384', description: 'A response that can arise when something feels unfair, threatening, or obstructive.', triggers: 'Unfairness, crossed boundaries, frustration, or feeling unheard.', body: 'You might notice tension, warmth, a faster heartbeat, or an urge to act.', related: ['Irritation', 'Frustration', 'Resentment'], response: 'Pause before reacting. Creating a little distance can help you identify what matters and choose how to communicate.' },
  { name: 'Fear', color: '#A8B9A2', description: 'A protective response to a possible threat or uncertainty.', triggers: 'Perceived danger, uncertainty, unfamiliar situations, or anticipation of a difficult outcome.', body: 'You might notice alertness, a racing heart, shallow breathing, or muscle tension.', related: ['Worry', 'Anxiety', 'Nervousness'], response: 'Try grounding in the present. Separate what you know from what you are imagining, then identify one manageable next step.' },
  { name: 'Disgust', color: '#B8B59A', description: 'An aversive response that can help us move away from something experienced as unpleasant or unacceptable.', triggers: 'Unpleasant sensory experiences, perceived contamination, or violations of personal values.', body: 'You might notice turning away, nausea, a facial reaction, or a wish to create distance.', related: ['Aversion', 'Distaste', 'Contempt'], response: 'Notice what boundary or value may be involved. If possible, create appropriate distance and reflect once you feel settled.' },
  { name: 'Surprise', color: '#DDAE9C', description: 'A brief response to something unexpected, whether positive, neutral, or negative.', triggers: 'Unexpected news, sudden changes, discoveries, or events that break an expectation.', body: 'You might notice a pause, widened attention, a quick breath, or a moment of uncertainty.', related: ['Amazement', 'Confusion', 'Wonder'], response: 'Give yourself a moment to take in what happened before deciding what it means or how to respond.' },
];

const LEARNING_TOPICS = [
  { title: 'What are emotions?', category: 'Foundations', read: '4 min', body: 'Emotions are responses that help us notice what matters in a situation. They can involve changes in attention, thoughts, bodily sensations, and action tendencies. They are influenced by context, learning, culture, and individual experience.' },
  { title: 'Emotion vs. feeling', category: 'Foundations', read: '3 min', body: 'The words are often used interchangeably. One useful distinction is that an emotion can include coordinated bodily and action responses, while a feeling is the personally experienced, conscious part of that process. Different fields use these terms differently.' },
  { title: 'How emotions form', category: 'Understanding', read: '5 min', body: 'A situation does not always lead to the same emotional response. How we interpret an event, what we remember, our needs, and the context can all shape what follows. A response may include emotion, bodily changes, and behavior—and these can influence one another.' },
  { title: 'Thoughts and emotions', category: 'Understanding', read: '4 min', body: 'Thoughts and emotions can affect each other. An interpretation may shape how a situation feels, while an emotional state can influence what we notice and remember. This relationship is interactive, not a simple one-way chain.' },
  { title: 'Emotional awareness', category: 'Reflection', read: '3 min', body: 'Emotional awareness begins with noticing what is happening without immediately judging it. You might check the situation, your thoughts, bodily sensations, and urges. Naming an emotion is a useful starting point, not a requirement.' },
  { title: 'Regulation is not suppression', category: 'Reflection', read: '4 min', body: 'Regulation means responding to emotions in ways that fit your needs and situation. It does not mean pretending not to feel. Options can include pausing, shifting attention, seeking support, changing a situation, or expressing a feeling constructively.' },
];

const QUIZ = [
  { q: 'A person worked hard toward a goal but did not get the result they hoped for. Which feeling might fit?', a: ['Disappointment', 'Surprise only', 'Disgust'], correct: 0, why: 'Disappointment can arise when an outcome falls short of an important expectation. Other feelings may also be present.' },
  { q: 'Which statement about emotions is most accurate?', a: ['One situation always causes one fixed emotion', 'Context and interpretation can shape emotional responses', 'Emotions never affect behavior'], correct: 1, why: 'Emotional responses can be influenced by context, interpretation, memory, needs, and other factors.' },
  { q: 'What is a useful first step when a feeling is intense?', a: ['Judge yourself for having it', 'Pause and notice what is happening', 'Assume the first thought is a fact'], correct: 1, why: 'Pausing and noticing can create space to understand the situation before choosing a response.' },
];

function Wheel({ compact = false, selected, onSelect }) {
  return <div className={`emotion-wheel ${compact ? 'wheel-compact' : ''}`} aria-label="Six emotion categories">
    <div className="wheel-ring ring-a"/><div className="wheel-ring ring-b"/>
    <div className="wheel-core"><Sparkles size={18}/><strong>Explore<br/>your emotions</strong><small>start with curiosity</small></div>
    {EMOTIONS.map((e, i) => <button key={e.name} className={`wheel-node wheel-node-${i} ${selected === e.name ? 'selected' : ''}`} style={{'--emotion':e.color}} onClick={() => onSelect(e.name)} aria-pressed={selected === e.name}>
      <span className="wheel-node-dot"/><span>{e.name}</span>
    </button>)}
  </div>;
}

function App() {
  const [page, setPage] = useState('Home');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedEmotion, setSelectedEmotion] = useState('Joy');
  const [topic, setTopic] = useState(0);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [saved, setSaved] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [authMode, setAuthMode] = useState('Login');

  const go = (next) => { setPage(next); setMobileMenu(false); window.scrollTo({top:0,behavior:'smooth'}); };
  const activeEmotion = EMOTIONS.find(e => e.name === selectedEmotion) || EMOTIONS[0];
  const filteredTopics = useMemo(() => LEARNING_TOPICS.filter(t => (category === 'All' || t.category === category) && t.title.toLowerCase().includes(query.toLowerCase())), [category, query]);

  const analyze = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    const lower = query.toLowerCase();
    const matches = [
      {name:'Disappointment', keys:['failed','fail','expected','useless','not enough','didn\'t work','did not work','rejected']},
      {name:'Anxiety', keys:['worried','worry','nervous','uncertain','afraid','what if','stress','pressure']},
      {name:'Sadness', keys:['sad','lonely','miss','loss','empty','cry','hurt','down']},
      {name:'Frustration', keys:['frustrat','annoy','stuck','angry','unfair','irritat']},
      {name:'Joy', keys:['happy','excited','grateful','proud','good news','love']},
    ].map(x => ({...x, score:x.keys.filter(k=>lower.includes(k)).length}));
    matches.sort((a,b)=>b.score-a.score);
    const primary = matches[0].score ? matches[0].name : 'Mixed or unclear signals';
    const secondary = matches.slice(1).filter(x=>x.score>0).slice(0,2).map(x=>x.name);
    setAnalysis({text:query,primary,secondary,created:new Date().toLocaleString(),preview:true});
    go('Result');
  };

  const saveReflection = () => {
    if (!analysis) return;
    setSaved(prev => [{...analysis,id:Date.now()},...prev]);
  };

  const nav = ['Home','Learn','Emotion AI','Reflections'];
  return <div className="app-shell">
    <header className="topbar"><div className="topbar-inner">
      <button className="wordmark" onClick={()=>go('Home')}>emovya<span>.</span></button>
      <button className="mobile-toggle" onClick={()=>setMobileMenu(v=>!v)} aria-label="Toggle navigation">{mobileMenu?<X/>:<Menu/>}</button>
      <nav className={mobileMenu?'nav-links open':'nav-links'}>{nav.map(n=><button key={n} className={page===n?'active':''} onClick={()=>go(n)}>{n}</button>)}</nav>
      <div className="nav-actions"><button className="nav-login" onClick={()=>{setAuthMode('Login');go('Login')}}>Log in</button><button className="nav-signup" onClick={()=>{setAuthMode('Sign up');go('Sign up')}}>Get started <ArrowUpRight size={14}/></button></div>
    </div></header>

    {page==='Home' && <main>
      <section className="home-hero page-wrap">
        <div className="hero-content"><div className="kicker"><span/> A space for emotional understanding</div><h1>Understand what<br/>you're <em>feeling.</em></h1>
          <p className="hero-lead">You don't need the perfect words. Start with what's on your mind, explore the emotions behind it, and discover a gentler way to respond.</p>
          <div className="hero-buttons"><button className="btn-primary" onClick={()=>go('Emotion AI')}>Try the Emotion AI <ArrowUpRight size={16}/></button><button className="btn-text" onClick={()=>go('Learn')}>Explore emotions <ArrowRight size={16}/></button></div>
          <div className="hero-reassure"><Heart size={15}/> A place to pause, notice and understand.</div>
        </div>
        <div className="hero-art"><div className="art-backdrop"/><Wheel selected={selectedEmotion} onSelect={setSelectedEmotion}/><p className="art-caption">Every emotion has something to tell us.</p></div>
        <div className="hero-index"><span>01</span><i/> Begin wherever you are</div>
      </section>
      <section className="intro-band"><div className="page-wrap intro-inner"><h2>Sometimes, naming what we feel<br/><em>is where understanding begins.</em></h2><p>A thoughtful space for emotional awareness<br/>and everyday reflection.</p></div></section>
      <section className="page-wrap section-block"><div className="section-intro"><div className="kicker"><span/> A simple place to begin</div><h2>Three small steps.<br/><em>A little more clarity.</em></h2><p>No labels to get right. No need to have it all figured out. Just a moment to check in with yourself.</p></div>
        <div className="steps-grid">{[{n:'01 / EXPRESS',icon:<MessageCircle/>,title:'Put it into words.',body:'Write freely about a moment, a thought, or something you cannot quite explain.',tone:'peach'},{n:'02 / UNDERSTAND',icon:<Brain/>,title:'Explore what may be there.',body:'Explore possible emotional signals in your words and make sense of the patterns.',tone:'sage'},{n:'03 / REFLECT',icon:<Leaf/>,title:'Find a way forward.',body:'Consider gentle prompts and practical ways to pause, reflect and respond.',tone:'blue'}].map(s=><article className="step-card" key={s.n}><small>{s.n}</small><div className={`step-icon ${s.tone}`}>{s.icon}</div><h3>{s.title}</h3><p>{s.body}</p></article>)}</div>
      </section>
      <section className="learning-band"><div className="page-wrap split-section"><div><div className="kicker"><span/> The learning space</div><h2>Get to know the<br/><em>language of emotions.</em></h2><p>Emotions can be layered, surprising and sometimes hard to name. Explore what they mean, how they show up, and how they connect.</p><button className="btn-outline" onClick={()=>go('Learn')}>Explore the Learning Hub <ArrowUpRight size={16}/></button></div><div className="learning-art"><div className="leaf-shape"/><div className="learning-orbit"><span>curiosity</span><strong>feelings<br/><em>have</em><br/>many shades</strong><small>awareness · understanding</small></div></div></div></section>
      <section className="page-wrap ai-promo"><div><div className="kicker"><span/> Your space to express</div><h2>What's been<br/><em>on your mind?</em></h2><p>It can be a sentence, a story, or a feeling you cannot quite name. Begin wherever you are.</p><button className="btn-primary" onClick={()=>go('Emotion AI')}>Open Emotion AI <ArrowUpRight size={16}/></button></div><div className="quote-card"><small><span/> A moment to check in</small><blockquote>“I've been trying so hard lately, but it feels like I'm not getting anywhere...”</blockquote><footer>There are no right words.</footer></div></section>
      <section className="reminder"><div className="reminder-icon"><Heart/></div><div className="kicker">A gentle reminder</div><h2>You are more than<br/><em>any one feeling.</em></h2><p>Emotions are experiences, not definitions of who you are. Give yourself room to notice them, understand them, and let them change.</p><button className="btn-text" onClick={()=>go('Learn')}>Learn about emotions <ArrowRight size={16}/></button></section>
    </main>}

    {page==='Learn' && <main className="page-wrap interior-page">
      <div className="page-heading"><div className="kicker"><span/> The Learning Hub</div><h1>Explore the<br/><em>language of emotions.</em></h1><p>A starting place to understand what emotions are, how they may show up, and how they connect to everyday experiences.</p></div>
      <section className="learn-layout"><div className="learn-wheel-panel"><div className="panel-heading"><div><small>EXPLORE THE EMOTION WHEEL</small><h2>Six broad emotion families</h2></div><Compass size={21}/></div><Wheel compact selected={selectedEmotion} onSelect={setSelectedEmotion}/><div className="emotion-detail" style={{'--emotion':activeEmotion.color}}><div className="detail-heading"><span className="detail-dot"/><h3>{activeEmotion.name}</h3></div><p>{activeEmotion.description}</p><div className="detail-grid"><div><small>WHAT MAY TRIGGER IT</small><p>{activeEmotion.triggers}</p></div><div><small>HOW IT MAY FEEL</small><p>{activeEmotion.body}</p></div><div><small>RELATED EMOTIONS</small><p>{activeEmotion.related.join(' · ')}</p></div><div><small>A WAY TO RESPOND</small><p>{activeEmotion.response}</p></div></div></div></div>
      <div className="learn-library"><div className="panel-heading"><div><small>BUILD YOUR UNDERSTANDING</small><h2>Emotions, explained</h2></div><BookOpen size={22}/></div><div className="library-tools"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search learning topics"/></div><div className="category-tabs">{['All','Foundations','Understanding','Reflection'].map(c=><button key={c} className={category===c?'chosen':''} onClick={()=>setCategory(c)}>{c}</button>)}</div></div><div className="topic-list">{filteredTopics.map(t=>{const index=LEARNING_TOPICS.indexOf(t);return <button className={topic===index?'topic-row selected-topic':'topic-row'} key={t.title} onClick={()=>setTopic(index)}><span className="topic-number">0{index+1}</span><span className="topic-info"><small>{t.category} · {t.read}</small><strong>{t.title}</strong></span><ArrowUpRight size={17}/></button>})}</div>{filteredTopics.length===0&&<p className="empty-note">No topics match that search.</p>}<article className="topic-reader"><div className="kicker"><span/> A closer look</div><h3>{LEARNING_TOPICS[topic].title}</h3><p>{LEARNING_TOPICS[topic].body}</p><span className="reader-note"><Lightbulb size={15}/> Take what feels useful; emotional experiences differ from person to person.</span></article></div></section>
      <section className="formation-section"><div className="kicker"><span/> A useful way to think about it</div><h2>How emotions may take shape</h2><div className="formation-flow">{['Situation / event','Interpretation','Emotional response','Physical response','Behavior'].map((x,i)=><React.Fragment key={x}><div className="flow-step"><small>0{i+1}</small><strong>{x}</strong></div>{i<4&&<ArrowRight className="flow-arrow" size={17}/>}</React.Fragment>)}</div><p>This is a simplified learning model, not a fixed sequence. These parts can influence one another and context matters.</p></section>
      <section className="quiz-card"><div><div className="kicker"><span/> Check what you've learned</div><h2>A little emotion<br/><em>knowledge check.</em></h2><p>A short quiz to reinforce the ideas in this learning space. It is not a test of your personality or emotional state.</p></div><div className="quiz-box">{quizDone?<><div className="quiz-count">QUIZ COMPLETE</div><h3>{quizScore} / {QUIZ.length} correct</h3><p>{quizScore===QUIZ.length?'Great work. You have a strong grasp of these ideas.':'Good start. Review the explanations and give it another try.'}</p><button className="btn-outline" onClick={()=>{setQuizIndex(0);setQuizAnswer(null);setQuizScore(0);setQuizDone(false)}}><RefreshCw size={15}/> Try again</button></>:<><div className="quiz-count">QUESTION {quizIndex+1} OF {QUIZ.length}</div><h3>{QUIZ[quizIndex].q}</h3><div className="quiz-options">{QUIZ[quizIndex].a.map((a,i)=><button key={a} disabled={quizAnswer!==null} className={quizAnswer===i?(i===QUIZ[quizIndex].correct?'correct':'incorrect'):''} onClick={()=>{setQuizAnswer(i);if(i===QUIZ[quizIndex].correct)setQuizScore(s=>s+1)}}>{a}{quizAnswer===i&&<Check size={15}/>}</button>)}</div>{quizAnswer!==null&&<div className="quiz-feedback"><p>{QUIZ[quizIndex].why}</p><button className="btn-text" onClick={()=>{if(quizIndex===QUIZ.length-1)setQuizDone(true);else setQuizIndex(i=>i+1);setQuizAnswer(null)}}>{quizIndex===QUIZ.length-1?'See result':'Next question'} <ArrowRight size={15}/></button></div>}</>}</div></section>
    </main>}

    {page==='Emotion AI' && <main className="page-wrap interior-page ai-page"><div className="page-heading centered"><div className="kicker"><span/> Emotion AI</div><h1>Start with what's<br/><em>on your mind.</em></h1><p>You don't need to explain it perfectly. Write a little or a lot. We'll explore the emotional signals that may be present in your words.</p></div><div className="analyzer-layout"><form className="analyzer-card" onSubmit={analyze}><div className="analyzer-top"><div><small>YOUR PRIVATE SPACE TO EXPRESS</small><h2>What's happening?</h2></div><MessageCircle size={22}/></div><textarea value={query} onChange={e=>setQuery(e.target.value)} placeholder="I've been feeling..." maxLength={2000}/><div className="textarea-footer"><span>{query.length} / 2,000 characters</span><button className="btn-primary" type="submit" disabled={!query.trim()}>Explore possible signals <ArrowUpRight size={16}/></button></div><div className="privacy-line"><ShieldCheck size={15}/> This frontend preview processes text locally. No backend or AI model is connected yet.</div></form><aside className="analyzer-aside"><div className="aside-icon"><Sprout/></div><h3>There are no right words.</h3><p>Try describing a situation, what went through your mind, or how it felt in your body. You can begin with one sentence.</p><div className="prompt-suggestions"><small>NEED A STARTING POINT?</small>{['Something has been on my mind lately…','I felt different after…','I am finding it hard to…'].map(s=><button key={s} onClick={()=>setQuery(s)}>{s}<ArrowUpRight size={14}/></button>)}</div></aside></div><p className="ai-disclaimer"><ShieldCheck size={16}/> Emovya is for education and reflection. It does not diagnose mental-health conditions or replace professional care.</p></main>}

    {page==='Result' && analysis && <main className="page-wrap interior-page result-page"><button className="back-link" onClick={()=>go('Emotion AI')}><ChevronLeft size={16}/> Back to your words</button><div className="page-heading centered"><div className="kicker"><span/> A moment to understand</div><h1>What your words<br/><em>may be expressing.</em></h1><p>This is a lightweight interface preview, not a real model prediction.</p></div><div className="result-card"><div className="result-label">POSSIBLE PRIMARY SIGNAL</div><div className="result-emotion"><span className="result-orb"/><h2>{analysis.primary}</h2></div><p className="result-explain">Your text includes language that may be associated with {analysis.primary.toLowerCase()}. A word-based demo rule produced this preview; it cannot understand full context or reliably identify your emotional state.</p><div className="result-secondary"><small>OTHER SIGNALS IN THIS DEMO</small><div>{analysis.secondary.length?analysis.secondary.map(s=><span key={s}>{s}</span>):<span>No clear additional signal</span>}</div></div><blockquote>“{analysis.text}”</blockquote><div className="result-actions"><button className="btn-primary" onClick={saveReflection}><Bookmark size={15}/> Save this reflection</button><button className="btn-outline" onClick={()=>go('Emotion AI')}>Try another <RefreshCw size={15}/></button></div><p className="preview-warning">Demo only · These labels are generated by simple keyword matching, not an AI emotion model. Do not rely on this output.</p></div><section className="reflection-prompt"><h2>A gentle question to consider</h2><p>What part of this situation feels most important to you right now?</p></section></main>}

    {page==='Reflections' && <main className="page-wrap interior-page"><div className="page-heading"><div className="kicker"><span/> Your reflection space</div><h1>Make room to<br/><em>look back.</em></h1><p>Keep moments you want to revisit. Your reflections can help you notice what mattered to you at a particular time.</p></div><div className="reflection-notice"><ShieldCheck size={18}/><p>This version stores reflections only in the current page session. They are not saved to an account or database yet.</p></div>{saved.length===0?<div className="empty-reflections"><div className="empty-icon"><Bookmark/></div><h2>No saved reflections yet.</h2><p>When you explore a result, you can save it here to revisit during this session.</p><button className="btn-primary" onClick={()=>go('Emotion AI')}>Start a reflection <ArrowUpRight size={15}/></button></div>:<div className="saved-list">{saved.map(s=><article className="saved-card" key={s.id}><div className="saved-meta"><span><Clock3 size={14}/> {s.created}</span><span>DEMO PREVIEW</span></div><h3>{s.primary}</h3><p>{s.text}</p><button className="btn-text" onClick={()=>{setAnalysis(s);go('Result')}}>Open reflection <ArrowRight size={15}/></button></article>)}</div>}</main>}

    {(page==='Login'||page==='Sign up') && <main className="page-wrap auth-page"><div className="auth-card"><div className="kicker"><span/> Your Emovya space</div><h1>{authMode==='Login'?'Welcome back.':'A space of your own.'}</h1><p>{authMode==='Login'?'Sign in to revisit your saved reflections.':'Create an account to keep your reflections together.'}</p><form onSubmit={e=>{e.preventDefault();alert('Authentication is not connected yet. This is a frontend preview.')}}>{authMode==='Sign up'&&<label>Your name<input required placeholder="Name"/></label>}<label>Email address<input required type="email" placeholder="you@example.com"/></label><label>Password<input required type="password" placeholder="Enter your password"/></label>{authMode==='Sign up'&&<label>Confirm password<input required type="password" placeholder="Repeat your password"/></label>}<button className="btn-primary" type="submit">{authMode==='Login'?'Log in':'Create account'} <ArrowUpRight size={15}/></button></form><div className="auth-switch">{authMode==='Login'?"New to Emovya?":"Already have an account?"} <button onClick={()=>setAuthMode(authMode==='Login'?'Sign up':'Login')}>{authMode==='Login'?'Create an account':'Log in'}</button></div><small className="auth-demo"><LockKeyhole size={13}/> Authentication will be connected to the Flask backend in a later phase.</small></div></main>}

    <footer className="footer"><div className="page-wrap footer-main"><div><button className="wordmark" onClick={()=>go('Home')}>emovya<span>.</span></button><p>A little more understanding,<br/>one moment at a time.</p></div><div className="footer-nav"><button onClick={()=>go('Learn')}>Learn</button><button onClick={()=>go('Emotion AI')}>Emotion AI</button><button onClick={()=>go('Reflections')}>Reflections</button></div><div className="footer-disclaimer"><ShieldCheck size={17}/><p>Emovya offers AI-generated emotional insights for reflection and education. It does not diagnose mental-health conditions or replace professional care.</p></div></div><div className="page-wrap footer-bottom"><span>© {new Date().getFullYear()} Emovya</span><span>Understand · Reflect · Grow</span></div></footer>
  </div>;
}

export default App;
