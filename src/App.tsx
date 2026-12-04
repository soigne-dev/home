import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Container,
  Copy,
  Database,
  GitPullRequest,
  Lock,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { HeroBackdrop } from './components/HeroBackdrop';

const GITHUB_URL = 'https://github.com/soigne-dev/soigne-ci';
const NPM_URL = 'https://www.npmjs.com/package/soigne-ci';

const LANGUAGES = [
  { name: 'JavaScript / TypeScript', exts: '.js, .ts, .jsx, .tsx', check: 'node --check', test: 'npm test -- --bail' },
  { name: 'Python', exts: '.py', check: 'python -m py_compile', test: 'pytest -x' },
  { name: 'Go', exts: '.go', check: 'go vet', test: 'go test ./... -failfast' },
  { name: 'Rust', exts: '.rs', check: 'cargo check', test: 'cargo test' },
  { name: 'Java', exts: '.java', check: 'javac', test: 'mvn test' },
];

const INIT_SNIPPET = `# 1. Generate soigne.config.json (auto-creates encryptionKey)
npx soigne-ci init

# 2. Boot backend, frontend & Postgres schema
npx soigne-ci`;

const PROD_SNIPPET = `# Custom ports or production reverse-proxy domain
npx soigne-ci --ui-port 8080 --api-port 4000 --api-url https://soigne.company.com/api`;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <button type="button" className="copy-btn" onClick={handleCopy}>
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function App() {
  const [failoverSimulated, setFailoverSimulated] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow" aria-hidden="true" />

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#" className="brand">
            <img src="./GitHeal_AI_Health_Logo.png" alt="Soigné logo" />
            <span>Soigné</span>
            <span className="brand-pill">npm: soigne-ci</span>
          </a>

          <nav className="nav-links">
            <a href="#architecture">Pipeline</a>
            <a href="#gemini">Gemini BYOK</a>
            <a href="#features">Features</a>
            <a href="#languages">Languages</a>
            <a href="#quickstart">Quickstart</a>
          </nav>

          <div className="nav-actions">
            <a href={NPM_URL} target="_blank" rel="noreferrer" className="nav-npm">
              npm i soigne-ci
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="nav-github">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Pure Editorial Centered Hero */}
        <section className="hero">
          <HeroBackdrop />
          <div className="container hero-container">
            <div className="hero-eyebrow hero-animate">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>NOW ON NPM: NPX SOIGNE-CI • GEMINI BYOK • MIT</span>
            </div>

            <h1 className="hero-animate hero-delay-1">
              Broken builds,{' '}
              <span className="hero-h1-sub">healed in isolation.</span>
            </h1>

            <p className="hero-sub hero-animate hero-delay-2">
              Run <code className="inline-code">npx soigne-ci init</code> and{' '}
              <code className="inline-code">npx soigne-ci</code> on your own server. Soigné
              watches your GitHub Organization workflows, patches failures with your Gemini key,
              verifies inside isolated Docker containers, and opens reviewable Draft PRs.
            </p>

            <div className="hero-cta-row hero-animate hero-delay-3">
              <a href="#quickstart" className="btn-primary">
                npx soigne-ci init
                <ArrowRight size={15} />
              </a>
              <a href={NPM_URL} target="_blank" rel="noreferrer" className="btn-ghost">
                View on npm
              </a>
            </div>

            <div className="hero-metrics hero-animate hero-delay-4">
              <div className="hero-metric">
                <div className="hero-metric-val">AES-256-GCM</div>
                <div className="hero-metric-lbl">Encrypted BYOK Vault</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val">--network none</div>
                <div className="hero-metric-lbl">512MB Isolated Sandboxes</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val">Zero Brokers</div>
                <div className="hero-metric-lbl">Postgres-Only Queue</div>
              </div>
              <div className="hero-metric">
                <div className="hero-metric-val">Draft PRs Only</div>
                <div className="hero-metric-lbl">Protected Main Branches</div>
              </div>
            </div>
          </div>
        </section>

        {/* Animated Closed-Loop Architecture */}
        <section id="architecture" className="section section-alt">
          <div className="container">
            <div className="section-head reveal">
              <div className="kicker">Closed-Loop Pipeline</div>
              <h2>From Broken Webhook to Verified Draft PR</h2>
              <p>
                Every repair passes deterministic guardrails and up to 3 isolated compiler-feedback
                retries before touching GitHub.
              </p>
            </div>
            <ArchitectureFlow />
          </div>
        </section>

        {/* Interactive Google Gemini BYOK & Failover */}
        <section id="gemini" className="section">
          <div className="container">
            <div className="gemini-grid reveal">
              <div className="glass-panel">
                <div className="kicker">Currently Supported AI Engine</div>
                <h2 style={{ margin: '0 0 12px', fontSize: '1.75rem', fontWeight: 800 }}>
                  Google Gemini BYOK + Zero-Downtime Failover
                </h2>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                  Soigné currently integrates natively with Google Gemini via LangChain. Your key
                  is encrypted with <strong>AES-256-GCM</strong> in PostgreSQL, and live model
                  discovery (<code className="inline-code">GET /v1beta/models</code>) routes
                  around <code className="inline-code amber">429</code>,{' '}
                  <code className="inline-code amber">503</code>, and{' '}
                  <code className="inline-code amber">404</code> responses automatically.
                </p>

                <button
                  type="button"
                  className="failover-btn"
                  onClick={() => setFailoverSimulated((v) => !v)}
                >
                  <Zap size={14} />
                  {failoverSimulated ? 'Reset Model State' : 'Simulate 429 Quota Spike'}
                </button>
              </div>

              <div className="glass-panel node-stack">
                <div className={`model-node ${failoverSimulated ? 'rate-limited' : 'healthy'}`}>
                  <div>
                    <strong>gemini-2.5-pro</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Primary reasoning model
                    </div>
                  </div>
                  <span className={`model-badge ${failoverSimulated ? 'badge-err' : 'badge-ok'}`}>
                    {failoverSimulated ? '429 QUOTA EXHAUSTED' : '200 ACTIVE'}
                  </span>
                </div>

                <div className={`model-node ${failoverSimulated ? 'healthy' : ''}`}>
                  <div>
                    <strong>gemini-2.5-flash</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Discovered via /v1beta/models
                    </div>
                  </div>
                  <span className={`model-badge ${failoverSimulated ? 'badge-ok' : 'badge-standby'}`}>
                    {failoverSimulated ? 'FAILOVER ACTIVE • 200 OK' : 'HOT STANDBY'}
                  </span>
                </div>

                <div className="model-node">
                  <div>
                    <strong>Token Analytics (usage_metadata)</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Prompt + candidate tokens logged to PostgreSQL
                    </div>
                  </div>
                  <span className="model-badge badge-ok">TRACKED</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Bento */}
        <section id="features" className="section section-alt">
          <div className="container">
            <div className="section-head reveal">
              <div className="kicker">Security &amp; Resilience</div>
              <h2>Built for Company-Wide Self-Hosting</h2>
              <p>
                Install once at the GitHub Org level instead of maintaining CI-healing scripts in
                every repository.
              </p>
            </div>

            <div className="bento">
              <div className="bento-item reveal" style={{ transitionDelay: '0ms' }}>
                <div>
                  <div className="bento-top">
                    <div className="bento-icon">
                      <ShieldCheck size={19} />
                    </div>
                    <span className="bento-tag">GUARDRAILS</span>
                  </div>
                  <h3>Loop Prevention Guard</h3>
                  <p>
                    Rejects runs triggered on <code className="inline-code">soigne/fix-*</code>{' '}
                    branches or bot authors so repairs never recurse infinitely.
                  </p>
                </div>
                <div className="bento-micro">
                  <span>branch: soigne/fix-148</span>
                  <span className="micro-pill-ok">SKIPPED</span>
                </div>
              </div>

              <div className="bento-item reveal" style={{ transitionDelay: '60ms' }}>
                <div>
                  <div className="bento-top">
                    <div className="bento-icon">
                      <Container size={19} />
                    </div>
                    <span className="bento-tag">ISOLATION</span>
                  </div>
                  <h3>--network none Sandboxes</h3>
                  <p>
                    Ephemeral 512 MB Docker containers isolate untrusted builds and clean up in
                    unconditional <code className="inline-code">finally</code> blocks.
                  </p>
                </div>
                <div className="bento-micro">
                  <span>mem: 512m • net: none</span>
                  <span className="micro-pill-ok">SEALED</span>
                </div>
              </div>

              <div className="bento-item reveal" style={{ transitionDelay: '120ms' }}>
                <div>
                  <div className="bento-top">
                    <div className="bento-icon">
                      <Terminal size={19} />
                    </div>
                    <span className="bento-tag">STREAMING</span>
                  </div>
                  <h3>Persistent SSE Terminal</h3>
                  <p>
                    Live log lines stream over Server-Sent Events and persist in PostgreSQL so browser
                    reloads never lose progress.
                  </p>
                </div>
                <div className="bento-micro">
                  <span>text/event-stream</span>
                  <span className="micro-pill-ok">LIVE</span>
                </div>
              </div>

              <div className="bento-item reveal" style={{ transitionDelay: '180ms' }}>
                <div>
                  <div className="bento-top">
                    <div className="bento-icon">
                      <Lock size={19} />
                    </div>
                    <span className="bento-tag">CRYPTO</span>
                  </div>
                  <h3>Encrypted BYOK Keys</h3>
                  <p>
                    API keys and repository environment variables are encrypted with AES-256-GCM and
                    never leaked into PR descriptions.
                  </p>
                </div>
                <div className="bento-micro">
                  <span>AES-256-GCM • ••••9f2a</span>
                  <span className="micro-pill-ok">LOCKED</span>
                </div>
              </div>

              <div className="bento-item reveal" style={{ transitionDelay: '240ms' }}>
                <div>
                  <div className="bento-top">
                    <div className="bento-icon">
                      <GitPullRequest size={19} />
                    </div>
                    <span className="bento-tag">GIT SAFETY</span>
                  </div>
                  <h3>Draft PRs Only</h3>
                  <p>
                    Never commits directly to protected branches—every verified fix arrives as a
                    reviewable Pull Request.
                  </p>
                </div>
                <div className="bento-micro">
                  <span>main: protected</span>
                  <span className="micro-pill-ok">DRAFT PR</span>
                </div>
              </div>

              <div className="bento-item reveal" style={{ transitionDelay: '300ms' }}>
                <div>
                  <div className="bento-top">
                    <div className="bento-icon">
                      <Database size={19} />
                    </div>
                    <span className="bento-tag">QUEUE</span>
                  </div>
                  <h3>Postgres-First Scale</h3>
                  <p>
                    Zero Redis or Kafka required. Ready for Postgres <code className="inline-code">SKIP LOCKED</code>{' '}
                    queues and <code className="inline-code">LISTEN/NOTIFY</code>.
                  </p>
                </div>
                <div className="bento-micro">
                  <span>SKIP LOCKED + NOTIFY</span>
                  <span className="micro-pill-ok">0 DEPS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Language Support Matrix */}
        <section id="languages" className="section">
          <div className="container">
            <div className="section-head reveal">
              <div className="kicker">Language Support</div>
              <h2>5 Ecosystems Supported Out of the Box</h2>
              <p>
                Defaults to fast zero-dependency syntax checks and supports per-repo{' '}
                <code className="inline-code">testCommand</code> overrides.
              </p>
            </div>

            <div className="lang-cards">
              {LANGUAGES.map((lang, idx) => (
                <div
                  key={lang.name}
                  className="lang-box reveal"
                  style={{ transitionDelay: `${idx * 55}ms` }}
                >
                  <h3>{lang.name}</h3>
                  <div className="lang-ext">{lang.exts}</div>
                  <div className="lang-label">Syntax check</div>
                  <code>{lang.check}</code>
                  <div className="lang-label">Test override</div>
                  <code>{lang.test}</code>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quickstart */}
        <section id="quickstart" className="section section-alt">
          <div className="container">
            <div className="section-head reveal">
              <div className="kicker">Quickstart via npm</div>
              <h2>Initialize &amp; Boot in 60 Seconds</h2>
              <p>
                Configure ports and Postgres once in <code className="inline-code">soigne.config.json</code>,
                then add your Gemini BYOK key encrypted in the Settings UI.
              </p>
            </div>

            <div className="grid-2 reveal">
              <div className="snippet">
                <div className="snippet-top">
                  <span>1. Initialize &amp; Start (npx soigne-ci)</span>
                  <CopyButton text={INIT_SNIPPET} />
                </div>
                <pre>{INIT_SNIPPET}</pre>
              </div>

              <div className="snippet">
                <div className="snippet-top">
                  <span>2. Custom Ports / Production Domain</span>
                  <CopyButton text={PROD_SNIPPET} />
                </div>
                <pre>{PROD_SNIPPET}</pre>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>Soigné (soigne-ci) — Autonomous Self-Healing CI/CD Engine • MIT License</span>
          <div style={{ display: 'flex', gap: 18 }}>
            <a href={NPM_URL} target="_blank" rel="noreferrer">
              npmjs.com/package/soigne-ci
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              github.com/soigne-dev/soigne-ci
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
