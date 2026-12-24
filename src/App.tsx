import { useEffect, useState, type MouseEvent } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from './lib/supabase';
import AuthDialog from './components/AuthDialog';
import { ArrowRight, ArrowUpRight, BookOpen, Building2, CheckCircle2, GraduationCap, MapPin, ShieldCheck, Sparkles, Users, BriefcaseBusiness, Code2 } from 'lucide-react';

const features = [
  { icon: BriefcaseBusiness, title: 'Find attachment opportunities', text: 'Discover verified opportunities matched to your course, skills and preferred location.' },
  { icon: BookOpen, title: 'Manage your logbook', text: 'Record daily activities, practical skills and supervisor feedback in one secure place.' },
  { icon: GraduationCap, title: 'Build practical skills', text: 'Learn through courses, demonstrations, projects and industry-led training.' },
  { icon: Users, title: 'Coordinate assessments', text: 'Help institutions, lecturers and supervisors follow student progress and visits.' },
];

const steps = [
  ['01', 'Create your profile', 'Register as a student, institution, lecturer or company.'],
  ['02', 'Connect to opportunity', 'Find placements that fit your course and career direction.'],
  ['03', 'Learn and document', 'Keep your logbook, build skills and share progress with your supervisor.'],
];

function App() {
  const [authMode, setAuthMode] = useState<'signup' | 'login' | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setCurrentUser(data.session?.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setCurrentUser(session?.user ?? null));
    return () => listener.subscription.unsubscribe();
  }, []);
  const openSignup = (event: MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); setAuthMode('signup'); };
  const openLogin = (event: React.MouseEvent<HTMLAnchorElement>) => { event.preventDefault(); setAuthMode('login'); };
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Kenya Attachment Platform home">
          <img className="brand-logo" src={`${import.meta.env.BASE_URL}enemind-logo.webp`} alt="Enemind" />
        </a>
        <nav className="nav-links">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Platform features</a>
          <a href="#companies">For companies</a>
          <a href="#skills">Skills academy</a>
        </nav>
        <div className="nav-actions">
          <a className="login-link" href="#login" onClick={openLogin}>{currentUser ? 'Account' : 'Log in'}</a>
          <a className="button button-small" href="#signup" onClick={openSignup}>Get started <ArrowUpRight size={16} /></a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow"><Sparkles size={15} /> A connected future for work-based learning</div>
            <h1>From campus<br />to <span>career.</span></h1>
            <p className="hero-copy">One national platform connecting students, institutions and employers for industrial attachment, practical skills and career growth.</p>
            <div className="hero-actions">
              <a className="button" href="#signup" onClick={openSignup}>Explore the platform <ArrowRight size={17} /></a>
              <a className="text-link" href="#companies">I'm a company <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-trust">
              <span><CheckCircle2 size={16} /> Student-centred</span>
              <span><CheckCircle2 size={16} /> Institution-connected</span>
              <span><CheckCircle2 size={16} /> Employer-ready</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="visual-card card-main">
              <div className="card-topline"><span className="live-dot" /> ATTACHMENT JOURNEY</div>
              <div className="journey-title">Your next chapter<br />starts here.</div>
              <div className="journey-progress"><span /></div>
              <div className="journey-meta"><span>Profile progress</span><strong>75%</strong></div>
              <div className="mini-opportunity">
                <div className="mini-icon"><Building2 size={19} /></div>
                <div><strong>Industrial placement</strong><small>Opportunities matched to you</small></div>
                <ArrowUpRight size={17} />
              </div>
            </div>
            <div className="floating-card floating-top"><span className="float-icon"><ShieldCheck size={18} /></span><span><strong>Verified pathways</strong><small>Trusted connections</small></span></div>
            <div className="floating-card floating-bottom"><span className="float-icon green"><BookOpen size={18} /></span><span><strong>Skills that matter</strong><small>Learn. Practise. Grow.</small></span></div>
            <div className="visual-caption"><MapPin size={14} /> Connecting opportunities across Kenya</div>
          </div>
        </section>

        <section className="audience-strip" aria-label="Platform users">
          <span>BUILT FOR THE WHOLE ATTACHMENT ECOSYSTEM</span>
          <div><GraduationCap /> Students</div><div><Building2 /> Institutions</div><div><BriefcaseBusiness /> Employers</div><div><Users /> Supervisors</div>
        </section>

        <section className="section features-section" id="features">
          <div className="section-heading">
            <span className="section-kicker">ONE CONNECTED PLATFORM</span>
            <h2>Everything your attachment journey needs.</h2>
            <p>Bring the people, tools and opportunities around practical learning into one organised experience.</p>
          </div>
          <div className="feature-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="feature-icon"><Icon size={22} /></div>
                <h3>{title}</h3><p>{text}</p><a href="#signup" onClick={openSignup}>Explore feature <ArrowUpRight size={15} /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow-section" id="how-it-works">
          <div className="workflow-inner">
            <div className="section-heading align-left">
              <span className="section-kicker">A CLEARER JOURNEY</span>
              <h2>Make every step<br />count.</h2>
              <p>From the first application to the final assessment, keep your attachment journey moving forward.</p>
            </div>
            <div className="steps-list">
              {steps.map(([number, title, text]) => <div className="step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="company-section" id="companies">
          <div className="company-copy">
            <span className="section-kicker">FOR EMPLOYERS & INDUSTRY</span>
            <h2>Bring your opportunities to the next generation.</h2>
            <p>Publish attachment vacancies, receive structured applications and work with institutions to support emerging talent.</p>
            <ul><li><CheckCircle2 /> Publish course-specific opportunities</li><li><CheckCircle2 /> Review and manage applications</li><li><CheckCircle2 /> Connect your website through our Company API</li></ul>
            <a className="button" href="#signup" onClick={openSignup}>Explore company portal <ArrowRight size={17} /></a>
          </div>
          <div className="api-panel">
            <div className="api-panel-head"><div><Code2 size={18} /> COMPANY API</div><span>INTEGRATION READY</span></div>
            <p className="api-title">Your careers page.<br /><strong>Connected to opportunity.</strong></p>
            <div className="code-window">
              <div className="code-dots"><i /><i /><i /><span>GET /v1/opportunities</span></div>
              <pre><code><span className="code-purple">fetch</span>(<span className="code-green">'https://api.example.ke/v1/opportunities'</span>, {'{'}{ '\n' }  headers: {'{'}{ '\n' }    <span className="code-blue">'Authorization'</span>: <span className="code-green">'Bearer YOUR_API_KEY'</span>{ '\n' }  {'}'}{ '\n'}{'}'});</code></pre>
            </div>
            <div className="api-note"><ShieldCheck size={17} /> Secure company access with scoped API keys and usage controls.</div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div><span className="section-kicker">SKILLS ACADEMY</span><h2>Learn it. Practise it.<br /><span>Prove it.</span></h2><p>Build practical, job-ready skills through guided learning, projects and industry mentorship.</p></div>
          <div className="skills-badge"><BookOpen size={24} /><span>Practical learning</span><strong>for every career path</strong></div>
        </section>

        <section className="cta-section" id="get-started">
          <div><span className="section-kicker">YOUR NEXT STEP STARTS HERE</span><h2>Let's build a stronger bridge<br />between learning and work.</h2></div>
          <a className="button button-light" href="mailto:hello@kenyaattachment.org">Get in touch <ArrowUpRight size={17} /></a>
        </section>
      </main>

      {authMode && <AuthDialog initialMode={authMode} onClose={() => setAuthMode(null)} />}
      <footer className="footer"><a className="brand" href="#"><span className="brand-mark"><GraduationCap size={22} /></span><span>Kenya<span className="brand-accent">Attach</span></span></a><p>Connecting education, industry and opportunity.</p><span>© {new Date().getFullYear()} Kenya Attachment Platform</span></footer>
    </div>
  );
}

export default App;