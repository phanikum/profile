import React from 'react';
import { ArrowUpRight, Code, FileText, Linkedin, Mail } from 'lucide-react';

const WorthviewSparkline = () => (
  <svg
    viewBox="0 0 180 56"
    fill="none"
    aria-hidden="true"
    className="w-full h-14 sm:w-44 sm:h-14 shrink-0"
  >
    <defs>
      <linearGradient id="wvSpark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#059669" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#059669" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M2 46 L22 42 L38 44 L56 34 L72 36 L90 26 L108 29 L126 19 L144 21 L162 11 L178 7 L178 54 L2 54 Z"
      fill="url(#wvSpark)"
    />
    <path
      d="M2 46 L22 42 L38 44 L56 34 L72 36 L90 26 L108 29 L126 19 L144 21 L162 11 L178 7"
      stroke="#059669"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M2 50 L40 46 L82 40 L126 32 L178 24"
      stroke="#94a3b8"
      strokeWidth="1.25"
      strokeDasharray="3 3"
      strokeLinecap="round"
    />
    <circle cx="178" cy="7" r="3" fill="#059669" />
  </svg>
);

const HomePage = () => {
  const principles = [
    {
      num: '01',
      title: 'Tooling',
      desc: 'Give agents clear schemas, constraints, and repo context so they execute reliably.',
    },
    {
      num: '02',
      title: 'Evaluation',
      desc: 'Verify output continuously with strict types, automated tests, CI, and live checks.',
    },
    {
      num: '03',
      title: 'Cycle time',
      desc: 'Keep the loop from spec to architecture to deployed change short and reversible.',
    },
    {
      num: '04',
      title: 'Culture',
      desc: 'Turn effective agent workflows into team habits rather than isolated experiments.',
    },
  ];

  const earlier = [
    {
      date: 'Oct 2025',
      title: 'Noshly',
      label: 'IDE + AI plugin',
      summary:
        'Conversational food concierge using Google Gemini and Google Places to discover nearby restaurants, browse menus, and track orders through chat.',
      stack: 'React · TypeScript · Gemini API · Google Places · Vite · Vercel',
      href: 'https://noshly-delta.vercel.app/',
      external: true,
    },
    {
      date: 'Sep 2025',
      title: 'SmartyQuest',
      label: 'IDE + AI plugin',
      summary:
        'Quiz app for kids aged 8–12 covering science, nature, and geography, backed by offline GPT-4o generation stored in S3 for near-zero idle cost.',
      stack: 'React · API Gateway · AWS Lambda · S3 · GPT-4o',
      href: '#/smartyquest',
      external: false,
    },
    {
      date: 'Sep 2025',
      title: 'App Mart',
      label: 'Prototype',
      summary:
        'Static marketplace concept exploring search, category filtering, and card layout patterns with a local JSON catalog.',
      stack: 'React · Tailwind CSS',
      href: '#/appmart',
      external: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6f5f1] text-neutral-900 font-sans antialiased">
      <div className="max-w-3xl mx-auto px-5 py-12 sm:py-16">
        {/* Header */}
        <header className="flex flex-col gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              src={`${process.env.PUBLIC_URL}/images/phanikum_small.png`}
              alt="Phani Bhamidipati"
              className="w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-2xl object-cover ring-1 ring-neutral-200 shadow-sm shrink-0 bg-white"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                Phani Bhamidipati
              </h1>
              <p className="mt-1 text-sm sm:text-[15px] text-neutral-600">
                Senior Engineering Leader · Alexa Growth, Amazon
              </p>
            </div>
          </div>

          <p className="text-[15px] leading-7 text-neutral-700 max-w-2xl">
            Twenty years building distributed systems, cloud platforms, global subscription
            products, and production generative AI. Outside work, I build software with AI agents
            — evolving from IDE plugins in 2025 to full-stack repos directed through an agent in
            2026.
          </p>

          <nav
            className="flex flex-wrap items-center gap-2.5 text-sm"
            aria-label="Primary links"
          >
            <a
              href={`${process.env.PUBLIC_URL}/PhaniBhamidipati.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              download="PhaniBhamidipati.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-neutral-800 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
            <a
              href="https://www.linkedin.com/in/phanibhamidipati/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300/90 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-900 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a
              href="https://github.com/phanikum"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300/90 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-900 transition-colors"
            >
              <Code className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href="mailto:phanikumar.bhamidipati@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300/90 bg-white px-3 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-900 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
          </nav>
        </header>

        {/* Timeline: 2026 -> 2025 */}
        <section className="mt-14">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500 mb-6">
            Selected Projects
          </h2>

          <div className="relative pl-6 border-l border-neutral-300/80 space-y-10">
            {/* 2026 Featured */}
            <div className="relative">
              <span className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-emerald-600 ring-4 ring-[#f6f5f1]" />
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 mb-2">
                2026 · Agent-directed
              </div>

              <article className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-emerald-300 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-xl font-semibold tracking-tight text-neutral-900">
                        Worthview
                      </h3>
                      <span className="text-xs font-mono text-neutral-400">Dec 2026</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-emerald-700">
                      Personal net worth &amp; property equity tracker
                    </p>
                  </div>
                  <WorthviewSparkline />
                </div>

                <p className="mt-4 text-sm leading-6 text-neutral-700">
                  Mobile-first PWA unifying brokerages, 401(k)s, cash, real estate, and paired
                  mortgages with daily historical snapshots, S&amp;P 500 benchmarking, property
                  equity trends, and per-account inclusion toggles.
                </p>
                <p className="mt-2.5 text-[13px] leading-6 text-neutral-500">
                  Built as a TypeScript monorepo with Cognito TOTP MFA, encrypted SSM secrets,
                  read-only integrations, Provisioned DynamoDB storage, EventBridge daily sync,
                  CI tests, and a $1/mo AWS Budgets guard.
                </p>

                <div className="mt-4 pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-mono text-neutral-500">
                    Next.js 15 · AWS Lambda · DynamoDB · Cognito · Vercel
                  </span>
                  <a
                    href="https://web-vert-chi-34.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 transition-colors shrink-0"
                  >
                    Open live demo
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            </div>

            {/* 2025 Earlier */}
            <div className="relative">
              <span className="absolute -left-[29px] top-0.5 w-2.5 h-2.5 rounded-full bg-neutral-400 ring-4 ring-[#f6f5f1]" />
              <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-3">
                2025 · IDE &amp; AI plugins
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {earlier.map((project, idx) => (
                  <article
                    key={project.title}
                    className={`flex flex-col justify-between rounded-xl border border-neutral-200/90 bg-white p-5 hover:border-neutral-300 transition-colors ${
                      idx === 2 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <a
                          href={project.href}
                          target={project.external ? '_blank' : '_self'}
                          rel={project.external ? 'noopener noreferrer' : undefined}
                          className="group inline-flex items-center gap-1 text-base font-semibold text-neutral-900 hover:text-emerald-700 transition-colors"
                        >
                          {project.title}
                          <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-700 transition-colors" />
                        </a>
                        <span className="text-[11px] font-mono text-neutral-400">{project.date}</span>
                      </div>
                      <p className="mt-2 text-[13px] leading-6 text-neutral-600">
                        {project.summary}
                      </p>
                    </div>
                    <p className="mt-3 pt-3 border-t border-neutral-100 text-[11px] font-mono text-neutral-400">
                      {project.stack}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How I build */}
        <section className="mt-14">
          <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500 mb-5">
            How I think about agent engineering
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {principles.map((item) => (
              <div
                key={item.title}
                className="flex gap-3.5 rounded-xl border border-neutral-200/80 bg-white/70 p-4"
              >
                <span className="text-xs font-mono text-emerald-700 pt-0.5 shrink-0">
                  {item.num}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900">{item.title}</h3>
                  <p className="mt-1 text-[13px] leading-6 text-neutral-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-14 pt-6 border-t border-neutral-200/90 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
          <span>&copy; 2026 Phani Bhamidipati</span>
          <span>Directed through AI agents</span>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
