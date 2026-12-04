import React, { useState } from 'react';
import {
  Check,
  Container,
  Copy,
  Database,
  GitPullRequest,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import DiffPreview from './components/DiffPreview';
import PipelinePreview from './components/PipelinePreview';
import GitFlowGraph from './components/GitFlowGraph';
import './components/GitHubLoginPage.css';

interface ScopeInfo {
  name: string;
  purpose: string;
}

const SCOPES: ScopeInfo[] = [
  { name: 'repo', purpose: 'To checkout the failing commit and submit verified pull requests.' },
  { name: 'workflow', purpose: 'To detect failed GitHub Actions workflow runs and inspect logs.' },
  { name: 'write:repo_hook', purpose: 'To receive webhook events when CI checks fail.' },
  { name: 'user:email', purpose: 'To attribute git authorship on generated pull requests.' },
];

const NPM_URL = 'https://www.npmjs.com/package/soigne-ci';
const GITHUB_URL = 'https://github.com/soigne-dev/soigne-ci';

const BENTO_CARDS = [
  {
    icon: ShieldCheck,
    tag: 'GUARDRAILS',
    title: 'Loop Prevention Guard',
    desc: (
      <>
        Rejects runs triggered on <code className="bento-inline-code">soigne/fix-*</code> branches or
        bot authors so repairs never recurse infinitely.
      </>
    ),
    statusLeft: 'branch: soigne/fix-148',
    statusRight: 'SKIPPED',
  },
  {
    icon: Container,
    tag: 'ISOLATION',
    title: '--network none Sandboxes',
    desc: (
      <>
        Ephemeral 512 MB Docker containers isolate untrusted builds and clean up in unconditional{' '}
        <code className="bento-inline-code">finally</code> blocks.
      </>
    ),
    statusLeft: 'mem: 512m • net: none',
    statusRight: 'SEALED',
  },
  {
    icon: Terminal,
    tag: 'STREAMING',
    title: 'Persistent SSE Terminal',
    desc: 'Live log lines stream over Server-Sent Events and persist in PostgreSQL so browser reloads never lose progress.',
    statusLeft: 'text/event-stream',
    statusRight: 'LIVE',
  },
  {
    icon: Lock,
    tag: 'CRYPTO',
    title: 'Encrypted BYOK Keys',
    desc: 'API keys and repository environment variables are encrypted with AES-256-GCM and never leaked into PR descriptions.',
    statusLeft: 'AES-256-GCM • ••••9f2a',
    statusRight: 'LOCKED',
  },
  {
    icon: GitPullRequest,
    tag: 'GIT SAFETY',
    title: 'Draft PRs Only',
    desc: 'Never commits directly to protected branches—every verified fix arrives as a reviewable Pull Request.',
    statusLeft: 'main: protected',
    statusRight: 'DRAFT PR',
  },
  {
    icon: Database,
    tag: 'QUEUE',
    title: 'Postgres-First Scale',
    desc: (
      <>
        Zero Redis or Kafka required. Ready for Postgres{' '}
        <code className="bento-inline-code">SKIP LOCKED</code> queues and{' '}
        <code className="bento-inline-code">LISTEN/NOTIFY</code>.
      </>
    ),
    statusLeft: 'SKIP LOCKED + NOTIFY',
    statusRight: '0 DEPS',
  },
];

export const App: React.FC = () => {
  const [showPermissions, setShowPermissions] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText('npx soigne-ci init && npx soigne-ci');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="login-viewport">
      {/* Subtle Layered Background (Masked Dot Grid, Grain, Git Graphs) */}
      <div className="bg-layers" aria-hidden="true">
        <div className="bg-dot-grid" />

        <svg className="bg-noise" aria-hidden="true">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>

        <GitFlowGraph side="left" />
        <GitFlowGraph side="right" />
      </div>

      <main className="login-content-column">
        {/* 1. Hero Section */}
        <section className="hero-section" aria-label="Soigné overview">
          <div className="hero-branding-row">
            <div className="github-icon-badge" aria-hidden="true">
              <img
                src="./GitHeal_AI_Health_Logo.png"
                alt="Soigné"
                className="hero-logo-img"
              />
            </div>
          </div>

          <h1 className="hero-headline">
            Broken builds. <span className="text-purple">Meet your fix.</span>
          </h1>

          <p className="hero-subheadline">
            Soigné investigates failed builds, tests fixes in an isolated sandbox, and opens verified pull requests—self-hosted via{' '}
            <code style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.9em' }}>npx soigne-ci</code>.
          </p>
        </section>

        {/* 2. Quickstart & Package Links (Replaces GitHub Login Button) */}
        <section className="primary-action-section" aria-label="Install Soigné">
          <div className="action-row" style={{ gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button
              type="button"
              className="btn-primary-cta"
              onClick={handleCopyCommand}
              aria-label="Copy npx soigne-ci init command"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Copied: npx soigne-ci init && npx soigne-ci' : 'npx soigne-ci init && npx soigne-ci'}</span>
            </button>

            <a
              href={NPM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-cta"
              style={{ background: '#ffffff', color: '#0f172a', border: '1px solid #cbd5e1', textDecoration: 'none' }}
            >
              <span>View on npm</span>
              <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <p className="security-line">
            Self-hosted • Google Gemini BYOK (AES-256-GCM) • Isolated Docker sandbox • Never auto-merges.
          </p>

          <button
            type="button"
            className="permissions-link"
            onClick={() => setShowPermissions(!showPermissions)}
            aria-expanded={showPermissions}
            aria-controls="permissions-panel"
          >
            {showPermissions ? 'Hide GitHub scopes' : 'View required GitHub scopes'}
          </button>

          {showPermissions && (
            <div id="permissions-panel" className="permissions-panel" role="region" aria-label="Required GitHub scopes">
              <ul className="permissions-list">
                {SCOPES.map((s) => (
                  <li key={s.name} className="permission-item">
                    <code>{s.name}</code>
                    <span>{s.purpose}</span>
                  </li>
                ))}
              </ul>
              <p className="permissions-revoke-note">
                Runs on your own infrastructure—revoke access anytime in GitHub settings.
              </p>
            </div>
          )}
        </section>

        {/* 3. Product Preview (Diff Card with layered depth and top-right Mascot Bear) */}
        <section className="preview-section" aria-label="Product preview">
          <div className="diff-card-container">
            <div className="mascot-card-badge" aria-hidden="true">
              <img
                src="./github_login_teddy_assets/main-bears/bear-raising-pull-request-jwt.png"
                alt=""
                className="mascot-badge-img"
              />
            </div>

            <DiffPreview />
          </div>
        </section>

        {/* 4. How It Works (Simple 5-Step Pipeline with Agent Illustrations) */}
        <PipelinePreview />

        {/* 5. Security & Resilience Bento */}
        <section className="resilience-section" aria-label="Security and Resilience">
          <div className="resilience-head">
            <div className="resilience-kicker">SECURITY &amp; RESILIENCE</div>
            <h2 className="resilience-title">Built for Company-Wide Self-Hosting</h2>
            <p className="resilience-sub">
              Install once at the GitHub Org level instead of maintaining CI-healing scripts in
              every repository.
            </p>
          </div>

          <div className="resilience-grid">
            {BENTO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="resilience-card">
                  <div>
                    <div className="resilience-card-top">
                      <div className="resilience-icon">
                        <Icon size={17} strokeWidth={1.9} />
                      </div>
                      <span className="resilience-tag">{card.tag}</span>
                    </div>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>

                  <div className="resilience-status-bar">
                    <span className="status-left">{card.statusLeft}</span>
                    <span className="status-right">{card.statusRight}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="login-footer" aria-label="Site links">
        <a href={NPM_URL} target="_blank" rel="noopener noreferrer" className="footer-link">npm</a>
        <span className="footer-sep" aria-hidden="true">·</span>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
        <span className="footer-sep" aria-hidden="true">·</span>
        <span className="footer-link">MIT License</span>
      </footer>
    </div>
  );
};

export default App;
