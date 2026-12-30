import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const HomePage = () => {
  const principles = [
    {
      title: 'Tooling',
      desc: 'Give agents clear schemas, constraints, and repo context so they can execute reliably.',
    },
    {
      title: 'Evaluation',
      desc: 'Verify output continuously with strict types, automated tests, CI, and live checks.',
    },
    {
      title: 'Cycle time',
      desc: 'Keep the loop from spec to architecture to deployed change short and reversible.',
    },
    {
      title: 'Culture',
      desc: 'Turn effective agent workflows into team habits rather than isolated experiments.',
    },
  ];

  const projects = [
    {
      period: '2026',
      date: 'Dec 2026',
      title: 'Worthview',
      label: 'Agent-directed',
      summary:
        'Personal net worth tracker unifying brokerages, 401(k)s, cash, real estate, and paired mortgages with daily snapshots, S&P 500 benchmarking, property equity trends, and per-account inclusion toggles.',
      detail:
        'Full-stack monorepo with Cognito TOTP MFA, encrypted SSM secrets, read-only integrations, Provisioned DynamoDB single-table storage, EventBridge daily sync, CI tests, and a $1/mo AWS Budgets guard.',
      stack: 'Next.js 15 · TypeScript · AWS Lambda (Node 24) · DynamoDB · Cognito · SAM · Vercel',
      href: 'https://web-vert-chi-34.vercel.app/',
      linkText: 'worthview',
      external: true,
      featured: true,
    },
    {
      period: '2025',
      date: 'Oct 2025',
      title: 'Noshly',
      label: 'IDE + AI plugin',
      summary:
        'Conversational food concierge using Google Gemini and Google Places to find nearby restaurants, browse menus, and track orders through chat.',
      detail:
        'Built with Cline and Google AI Studio to test multi-API orchestration and automated Vercel deployments.',
      stack: 'React · TypeScript · Gemini API · Google Places · Vite · Vercel',
      href: 'https://noshly-delta.vercel.app/',
      linkText: 'noshly-delta.vercel.app',
      external: true,
    },
    {
      period: '2025',
      date: 'Sep 2025',
      title: 'SmartyQuest',
      label: 'IDE + AI plugin',
      summary:
        'Quiz app for kids aged 8–12 covering science, nature, and geography, served from a decoupled serverless pipeline.',
      detail:
        'Offline GPT-4o generation stored in S3 to keep runtime latency low and idle cost near zero.',
      stack: 'React · API Gateway · AWS Lambda · S3 · GPT-4o',
      href: '#/smartyquest',
      linkText: 'open app',
      external: false,
    },
    {
      period: '2025',
      date: 'Sep 2025',
      title: 'App Mart',
      label: 'Prototype',
      summary:
        'Static marketplace concept exploring search, category filtering, and card layout patterns with a local JSON catalog.',
      detail: '',
      stack: 'React · Tailwind CSS',
      href: '#/appmart',
      linkText: 'open app',
      external: false,
    },
  ];

  const featured = projects.filter((p) => p.period === '2026');
  const earlier = projects.filter((p) => p.period === '2025');

  return (
    <div className="min-h-screen bg-[#fcfcfb] text-neutral-900 font-sans antialiased">
      <div className="max-w-2xl mx-auto px-6 py-14 sm:py-20">
        {/* Header */}
        <header>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900">
            Phani Bhamidipati
          </h1>
          <p className="mt-2 text-base text-neutral-600">
            Senior engineering leader at Amazon (Alexa Growth).
          </p>

          <p className="mt-5 text-[15px] leading-7 text-neutral-700">
            Twenty years building distributed systems, cloud platforms, global subscription
            products, and more recently production generative AI. Outside work, I build small
            software projects to stay close to how AI-assisted engineering actually works — moving
            from IDE plugins in 2025 to full repositories directed through an agent in 2026.
          </p>

          <nav
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-600"
            aria-label="Primary links"
          >
            <a
              href={`${process.env.PUBLIC_URL}/PhaniBhamidipati.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              download="PhaniBhamidipati.pdf"
              className="underline decoration-neutral-300 underline-offset-4 hover:text-neutral-900 hover:decoration-neutral-900 transition-colors"
            >
              Resume
            </a>
            <a
              href="https://www.linkedin.com/in/phanibhamidipati/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 hover:text-neutral-900 hover:decoration-neutral-900 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/phanikum"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 hover:text-neutral-900 hover:decoration-neutral-900 transition-colors"
            >
              GitHub
            </a>
            <a
              href="mailto:phanikumar.bhamidipati@gmail.com"
              className="underline decoration-neutral-300 underline-offset-4 hover:text-neutral-900 hover:decoration-neutral-900 transition-colors"
            >
              Email
            </a>
          </nav>
        </header>

        {/* 2026 Featured */}
        <section className="mt-14 pt-8 border-t border-neutral-200">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
              2026 — Agent-directed
            </h2>
            <span className="text-xs text-neutral-400">Latest work</span>
          </div>

          {featured.map((project) => (
            <article key={project.title} className="border-l-2 border-neutral-900 pl-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-lg font-semibold text-neutral-900 hover:text-emerald-700 transition-colors"
                >
                  {project.title}
                  <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-emerald-700 transition-colors" />
                </a>
                <span className="text-xs font-mono text-neutral-400">{project.date}</span>
              </div>

              <p className="mt-2.5 text-[15px] leading-7 text-neutral-700">{project.summary}</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{project.detail}</p>
              <p className="mt-3 text-xs font-mono text-neutral-500">{project.stack}</p>

              <div className="mt-4">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-neutral-900 underline decoration-neutral-400 underline-offset-4 hover:decoration-neutral-900 transition-colors"
                >
                  Open live app &amp; interactive demo
                </a>
              </div>
            </article>
          ))}
        </section>

        {/* 2025 Earlier Experiments */}
        <section className="mt-14 pt-8 border-t border-neutral-200">
          <div className="flex items-baseline justify-between gap-4 mb-6">
            <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
              2025 — IDE &amp; AI plugins
            </h2>
            <span className="text-xs text-neutral-400">Earlier prototypes</span>
          </div>

          <div className="space-y-8">
            {earlier.map((project) => (
              <article
                key={project.title}
                className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-1 sm:gap-6"
              >
                <div className="text-xs font-mono text-neutral-400 sm:pt-1">{project.date}</div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <a
                      href={project.href}
                      target={project.external ? '_blank' : '_self'}
                      rel={project.external ? 'noopener noreferrer' : undefined}
                      className="group inline-flex items-center gap-0.5 text-base font-semibold text-neutral-900 hover:text-emerald-700 transition-colors"
                    >
                      {project.title}
                      {project.external && (
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-700 transition-colors" />
                      )}
                    </a>
                    <span className="text-xs text-neutral-400">{project.label}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-6 text-neutral-700">{project.summary}</p>
                  {project.detail && (
                    <p className="mt-1.5 text-sm leading-6 text-neutral-500">{project.detail}</p>
                  )}
                  <p className="mt-2 text-xs font-mono text-neutral-400">{project.stack}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* How I build */}
        <section className="mt-14 pt-8 border-t border-neutral-200">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500 mb-6">
            How I think about agent engineering
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {principles.map((item) => (
              <div key={item.title}>
                <h3 className="text-sm font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-neutral-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
          <span>&copy; 2026 Phani Bhamidipati</span>
          <span>Directed through AI agents</span>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
