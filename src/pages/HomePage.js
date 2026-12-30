import React from 'react';
import {
  ArrowUpRight,
  Code,
  ExternalLink,
  FileText,
  Layers,
  Linkedin,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';

const HomePage = () => {
  const contactLinks = [
    {
      icon: FileText,
      text: 'Resume',
      href: `${process.env.PUBLIC_URL}/PhaniBhamidipati.pdf`,
      title: 'Resume',
      download: 'PhaniBhamidipati.pdf',
    },
    {
      icon: Mail,
      text: 'Email',
      href: 'mailto:phanikumar.bhamidipati@gmail.com',
      title: 'Email',
    },
    {
      icon: Phone,
      text: 'Phone',
      href: 'tel:+18325404139',
      title: 'Phone',
    },
    {
      icon: Linkedin,
      text: 'LinkedIn',
      href: 'https://www.linkedin.com/in/phanibhamidipati/',
      title: 'LinkedIn',
    },
    {
      icon: Code,
      text: 'GitHub',
      href: 'https://github.com/phanikum',
      title: 'GitHub',
    },
  ];

  const principles = [
    {
      title: 'Agent Tooling',
      desc: 'Give agents strong context, schemas, and guardrails so they execute safely.',
    },
    {
      title: 'Continuous Eval',
      desc: 'Verify every change with automated typechecks, tests, CI, and live checks.',
    },
    {
      title: 'Idea → Release',
      desc: 'Compress spec, architecture, build, and cloud deploy into tight iterations.',
    },
    {
      title: 'Org Culture',
      desc: 'Turn agent workflows into repeatable team habits, not one-off heroics.',
    },
  ];

  const flagship2026 = {
    title: 'Worthview',
    subtitle: 'Personal Net Worth Tracker & Property Equity Dashboard',
    summary:
      'A mobile-first PWA unifying brokerages, 401(k)s, cash, real estate properties, and paired mortgages — complete with daily historical snapshots, S&P 500 benchmarking, property equity/LTV trends, and one-tap account inclusion toggles.',
    highlights: [
      'Full-stack monorepo (shared math/types, Node 24 arm64 Lambdas, Next.js 15 PWA, AWS SAM IaC) with CI and unit tests.',
      'Security & cost discipline: Cognito TOTP MFA with self-signup disabled, encrypted SSM SecureString secrets, read-only provider scopes, DynamoDB Provisioned single-table, and a $1/mo AWS Budgets guard.',
      'Directed end-to-end through an AI agent — from architecture planning and security review to live cloud deployment and iterative UX fixes.',
    ],
    stack: [
      'Next.js 15',
      'TypeScript',
      'AWS Lambda',
      'DynamoDB',
      'Cognito MFA',
      'EventBridge',
      'AWS SAM',
      'Vercel',
    ],
    status: 'Live & Interactive',
    date: 'Dec 2026',
    demoLink: 'https://web-vert-chi-34.vercel.app/',
  };

  const projects2025 = [
    {
      title: 'Noshly',
      emoji: '🍽️',
      summary:
        'Conversational AI food concierge powered by Google Gemini and Google Places API for discovering restaurants, browsing menus, and tracking orders through chat.',
      why: 'Explored rapid AI-assisted prototyping (VS Code, Cline, Google AI Studio) and multi-API orchestration with automated Vercel deploys.',
      stack: ['React', 'TypeScript', 'Gemini API', 'Places API', 'Vite', 'Vercel'],
      status: 'Live & AI-Powered',
      date: 'Oct 2025',
      demoLink: 'https://noshly-delta.vercel.app/',
      cta: 'Try Noshly',
    },
    {
      title: 'SmartyQuest',
      emoji: '🧠',
      summary:
        'Interactive quiz platform for kids aged 8–12 with science, nature, and world topics served from a decoupled serverless pipeline.',
      why: 'Tested offline GPT-4o content generation stored in S3 for near-zero idle cost, safety screening, and scalable runtime delivery.',
      stack: ['React', 'API Gateway', 'AWS Lambda', 'S3', 'GPT-4o (offline)'],
      status: 'Live & Interactive',
      date: 'Sep 2025',
      demoLink: '#/smartyquest',
      cta: 'Try SmartyQuest',
    },
    {
      title: 'App Mart',
      emoji: '🏪',
      summary:
        'Digital marketplace concept for discovering applications and tools, backed by a static JSON catalog with search and category filtering.',
      why: 'Sandbox for exploring React component architecture, client-side state, and marketplace discovery UX patterns.',
      stack: ['React', 'Tailwind CSS', 'JSON Catalog'],
      status: 'Prototype',
      date: 'Sep 2025',
      demoLink: '#/appmart',
      cta: 'Visit App Mart',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-3 sm:p-8 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200/80">
        {/* --- HEADER / ABOUT --- */}
        <header className="p-6 sm:p-10 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/70 rounded-full px-3 py-1 w-fit mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Senior Engineering Leader • Alexa Growth, Amazon</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Phani Bhamidipati
          </h1>
          <p className="text-base sm:text-lg font-medium text-slate-600 mt-2">
            Builder of High-Performance Organizations • Global Subscription Systems &amp; Gen AI Integration
          </p>

          <p className="text-slate-600 mt-4 leading-relaxed text-sm sm:text-base max-w-3xl">
            Technology leader with 20+ years across distributed systems, cloud platforms, and
            production generative AI. Outside work, I build real software with AI agents — tracking
            the shift from IDE plugins in 2025 to full-stack repos directed through an agent in 2026.
          </p>

          {/* Compact above-the-fold action bar */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a
              href={flagship2026.demoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              Try Worthview (2026)
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={`${process.env.PUBLIC_URL}/PhaniBhamidipati.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              download="PhaniBhamidipati.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
            <a
              href="https://www.linkedin.com/in/phanibhamidipati/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
            <a
              href="https://github.com/phanikum"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors"
            >
              <Code className="w-3.5 h-3.5" />
              GitHub
            </a>
          </div>
        </header>

        <div className="p-6 sm:p-10 space-y-10">
          {/* --- HOW I BUILD NOW --- */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-900">How I Build Now</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {principles.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-xl border border-slate-200 bg-slate-50/70"
                >
                  <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* --- 2026 FLAGSHIP EXPERIMENT --- */}
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-600" />
                <h2 className="text-xl font-bold text-slate-900">2026 Flagship — Agent-Directed</h2>
              </div>
              <span className="text-xs font-medium text-slate-500">
                2025 IDE plugins → 2026 end-to-end production systems
              </span>
            </div>

            <article className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 sm:p-7 shadow-lg">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-2xl font-bold tracking-tight">
                      📈 {flagship2026.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      <ShieldCheck className="w-3 h-3" />
                      {flagship2026.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mt-1">{flagship2026.subtitle}</p>
                </div>
                <span className="text-xs font-medium text-slate-400">{flagship2026.date}</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                {flagship2026.summary}
              </p>

              <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300 list-disc pl-5">
                {flagship2026.highlights.map((bullet, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {flagship2026.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white/10 border border-white/10 px-2.5 py-0.5 text-[11px] font-mono text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={flagship2026.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2 text-xs sm:text-sm font-semibold transition-colors"
                >
                  Explore Worthview
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs text-slate-400">
                  Interactive 24-month demo included (no login required)
                </span>
              </div>
            </article>
          </section>

          {/* --- 2025 EXPERIMENTS --- */}
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-slate-600" />
                <h2 className="text-xl font-bold text-slate-900">2025 Experiments — IDE &amp; AI Plugins</h2>
              </div>
              <span className="text-xs text-slate-500">Earlier working prototypes</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects2025.map((project, index) => (
                <article
                  key={project.title}
                  className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition-shadow ${
                    index === 2 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {project.emoji} {project.title}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          project.status.includes('Live')
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                            : 'bg-amber-50 text-amber-700 border border-amber-200/70'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{project.date}</div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {project.summary}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500">
                      {project.why}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-mono text-slate-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100">
                    <a
                      href={project.demoLink}
                      target={project.demoLink.startsWith('http') ? '_blank' : '_self'}
                      rel={project.demoLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-emerald-700 transition-colors"
                    >
                      {project.cta}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* --- CONTACT & CREDENTIALS --- */}
          <section className="pt-2">
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-slate-600" />
              <h2 className="text-xl font-bold text-slate-900">Contact &amp; Credentials</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.title}
                  download={link.download}
                  className="flex flex-col items-center justify-center p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
                >
                  <link.icon className="w-5 h-5 text-slate-700 mb-1" />
                  <span className="text-xs font-medium text-slate-700">{link.text}</span>
                </a>
              ))}
            </div>
          </section>
        </div>

        {/* --- FOOTER --- */}
        <footer className="px-6 py-6 bg-slate-50 border-t border-slate-200 text-center">
          <p className="text-xs sm:text-sm text-slate-500">
            &copy; 2026 Phani Bhamidipati. All rights reserved.
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            Built with React and directed through AI agents.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
