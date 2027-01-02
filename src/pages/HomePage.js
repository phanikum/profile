import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const SectionHeading = ({ children }) => (
  <div className="mb-3.5">
    <h2 className="text-[13px] font-bold uppercase tracking-[0.09em] text-[#0b5c6b]">
      {children}
    </h2>
    <div className="mt-1 h-px w-full bg-[#b9c9cd]" />
  </div>
);

const HomePage = () => {
  const earlierProjects = [
    {
      title: 'Noshly',
      role: 'IDE + AI plugin',
      date: 'Oct 2025',
      href: 'https://noshly-delta.vercel.app/',
      external: true,
      description:
        'Built in Oct 2025 to explore rapid AI-assisted prototyping with Cline and Google AI Studio, pairing Gemini conversation with mock/restaurant menus, order tracking, and automated Vercel deploys. Kept intentionally close to its original 2025 form to show progression; lightly patched in Dec 2026 to proxy the Gemini API key server-side and run on the free tier.',
      stack: 'React · TypeScript · Gemini API · Vite · Vercel',
    },
    {
      title: 'SmartyQuest',
      role: 'IDE + AI plugin',
      date: 'Sep 2025',
      href: '#/smartyquest',
      external: false,
      description:
        'Quiz platform for kids aged 8–12 covering science, nature, and geography. Content is generated offline with GPT-4o, screened for age-appropriateness, and stored in S3 for low runtime latency and near-zero idle cost.',
      stack: 'React · API Gateway · AWS Lambda · S3 · GPT-4o',
    },
    {
      title: 'App Mart',
      role: 'Prototype',
      date: 'Sep 2025',
      href: '#/appmart',
      external: false,
      description:
        'Digital marketplace concept backed by a static JSON catalog with search and category filtering, built to explore React component structure and discovery UX patterns.',
      stack: 'React · Tailwind CSS',
    },
  ];

  const principles = [
    {
      lead: 'Agent tooling.',
      text: 'Put clear schemas, constraints, and repo context in place so agents can execute reliably.',
    },
    {
      lead: 'Continuous evaluation.',
      text: 'Verify output with strict types, automated tests, CI checks, and live verification rather than trust alone.',
    },
    {
      lead: 'Short cycle time.',
      text: 'Compress spec, architecture, build, and deployment into small, reversible steps.',
    },
    {
      lead: 'Engineering culture.',
      text: 'Turn effective agent workflows into repeatable team habits instead of one-off experiments.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1b2a33] font-sans antialiased">
      <div className="max-w-3xl mx-auto px-6 py-12 sm:py-16">
        {/* Header — aligned directly with Phani_Bhamidipati_Resume.pdf */}
        <header>
          <div className="flex items-center gap-4 sm:gap-5">
            <img
              src={`${process.env.PUBLIC_URL}/images/phanikum_small.png`}
              alt="Phani Bhamidipati"
              className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full object-cover ring-1 ring-[#b9c9cd] shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-3xl sm:text-[34px] font-bold tracking-tight text-[#0b5c6b] leading-tight">
                Phani Bhamidipati
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#555555]">
                <a
                  href={`${process.env.PUBLIC_URL}/Phani_Bhamidipati_Resume.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Phani_Bhamidipati_Resume.pdf"
                  className="text-[#1a4f8b] hover:text-[#0b5c6b] underline decoration-[#1a4f8b]/40 underline-offset-2 transition-colors"
                >
                  Resume
                </a>
                <span className="text-[#b9c9cd]">|</span>
                <a
                  href="mailto:phanikumar.bhamidipati@gmail.com"
                  className="text-[#1a4f8b] hover:text-[#0b5c6b] underline decoration-[#1a4f8b]/40 underline-offset-2 transition-colors"
                >
                  Email
                </a>
                <span className="text-[#b9c9cd]">|</span>
                <a
                  href="https://www.linkedin.com/in/phanibhamidipati/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a4f8b] hover:text-[#0b5c6b] underline decoration-[#1a4f8b]/40 underline-offset-2 transition-colors"
                >
                  LinkedIn
                </a>
                <span className="text-[#b9c9cd]">|</span>
                <a
                  href="https://github.com/phanikum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a4f8b] hover:text-[#0b5c6b] underline decoration-[#1a4f8b]/40 underline-offset-2 transition-colors"
                >
                  GitHub
                </a>
                <span className="text-[#b9c9cd]">|</span>
                <span>Seattle, WA</span>
              </div>
            </div>
          </div>

          <div className="mt-4 h-[1.6px] w-full bg-[#0b5c6b]" />
        </header>

        {/* About / Summary */}
        <section className="mt-7">
          <SectionHeading>About</SectionHeading>
          <p className="text-[14.5px] leading-[1.65] text-[#1b2a33]">
            Senior engineering leader with 20+ years in distributed systems, cloud and AI,
            including 16+ years at Amazon. I lead Alexa Growth engineering, a 100+ person org
            across the US and India behind Alexa+, building platform primitives (Entitlements,
            Create with Alexa, and Fallback Expert) across 16 countries. Earlier, I built
            Alexa&apos;s subscription business and led the multi-year re-architecture of
            Amazon&apos;s cash and receivables systems ($300B+ annually) onto AWS.
          </p>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-[#33444f]">
            All projects listed below are <strong className="font-semibold text-[#1b2a33]">personal projects</strong> built on my own time to stay close to how AI-assisted engineering works in practice — moving from IDE plugins in 2025 to full repositories directed through an agent in 2026. For my professional work, roles, and track record, see my{' '}
            <a
              href={`${process.env.PUBLIC_URL}/Phani_Bhamidipati_Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              download="Phani_Bhamidipati_Resume.pdf"
              className="text-[#1a4f8b] hover:text-[#0b5c6b] underline decoration-[#1a4f8b]/40 underline-offset-2 transition-colors"
            >
              resume
            </a>
            .
          </p>
          <p className="mt-3 text-[13px] leading-relaxed text-[#33444f]">
            <strong className="font-semibold text-[#1b2a33]">Expertise:</strong> Cloud and
            distributed systems · Gen AI and LLM systems in production · AI evaluation and safety ·
            API-first, multi-tenant platforms at tier-1 scale · Experimentation and measurement ·
            Org design and global teams
          </p>
        </section>

        {/* 2026–2027 Flagship — Agent-directed */}
        <section className="mt-10">
          <SectionHeading>Personal Projects · 2026–2027 (Agent-Directed)</SectionHeading>

          <article className="border-l-2 border-[#0b5c6b] bg-[#f6f9fa] pl-5 pr-5 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <a
                  href="https://web-vert-chi-34.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-[17px] font-bold text-[#0b5c6b] hover:underline underline-offset-2"
                >
                  Worthview
                  <ArrowUpRight className="w-4 h-4 text-[#0b5c6b]/70" />
                </a>
                <div className="text-[13.5px] font-medium text-[#33444f]">
                  Personal net worth tracker &amp; property equity dashboard
                </div>
              </div>
              <span className="text-[13px] text-[#555555]">Dec 2026 · Live</span>
            </div>

            <ul className="mt-3 space-y-2 text-[14px] leading-[1.6] text-[#1b2a33] list-disc pl-5">
              <li>
                <strong className="font-semibold">Why I built it.</strong> I wanted a durable
                historic view of net worth and paired property equity that I fully own — with
                read-only access, S&amp;P 500 context, and a path to time-weighted returns as
                history accumulates.
              </li>
              <li>
                <strong className="font-semibold">Scope.</strong> Mobile-first PWA unifying
                brokerages, 401(k)s, cash, real estate, and paired mortgages with daily snapshots,
                S&amp;P 500 benchmarking, property equity/LTV trends, and per-account inclusion
                toggles.
              </li>
              <li>
                <strong className="font-semibold">Architecture.</strong> TypeScript monorepo with
                shared finance math, Node 24 arm64 Lambdas behind a Function URL, Provisioned
                DynamoDB single-table storage, EventBridge daily sync, CI tests, and a Next.js 15
                frontend on Vercel.
              </li>
              <li>
                <strong className="font-semibold">Security and cost controls.</strong> Cognito Lite
                with TOTP MFA and self-signup disabled, encrypted SSM SecureString secrets,
                read-only provider scopes, rate-limit caps, and a $1/mo AWS Budgets guard.
              </li>
              <li>
                <strong className="font-semibold">How it was built.</strong> Directed end-to-end
                through an AI agent — from architecture planning and security review through live
                cloud deployment and iterative UX fixes.
              </li>
            </ul>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[13px]">
              <span className="text-[#555555]">
                Next.js 15 · TypeScript · AWS Lambda · DynamoDB · Cognito · SAM · Vercel
              </span>
              <a
                href="https://web-vert-chi-34.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a4f8b] hover:text-[#0b5c6b] font-medium underline decoration-[#1a4f8b]/40 underline-offset-2 shrink-0"
              >
                Open live app &amp; demo
              </a>
            </div>
          </article>

          <article className="mt-4 border-l-2 border-[#146b67] bg-[#f7faf9] pl-5 pr-5 py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <a
                  href="https://easton-getaway.pnw-web.workers.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-[16px] font-bold text-[#146b67] hover:underline underline-offset-2"
                >
                  Easton Getaway
                  <ArrowUpRight className="w-4 h-4 text-[#146b67]/70" />
                </a>
                <div className="text-[13.5px] font-medium text-[#33444f]">
                  Direct-stay website &amp; two-way calendar sync for a Cascade log cabin
                </div>
              </div>
              <span className="text-[13px] text-[#555555]">Jan 2027 · Live</span>
            </div>

            <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-[#1b2a33] list-disc pl-5">
              <li>
                <strong className="font-semibold">Why I built it.</strong> Give guests of an active
                Airbnb/VRBO cabin one practical place for live availability, direct inquiries, and a
                mobile welcome guide — laying groundwork for direct stays later while exploring
                calendar sync and abuse-resistant public APIs.
              </li>
              <li>
                <strong className="font-semibold">Scope.</strong> Mobile-first cabin site with
                seasonal hero imagery, interactive photo carousel, curated Airbnb/VRBO reviews,
                availability-aware direct inquiry flow, and a digital guest guide.
              </li>
              <li>
                <strong className="font-semibold">Architecture.</strong> npm-workspaces monorepo
                sharing an RFC 5545 .ics parser across a Next.js 15 static export on Cloudflare
                Workers Static Assets, Node 24 arm64 Lambdas, DynamoDB, EventBridge 2-hour sync,
                and AWS SES.
              </li>
              <li>
                <strong className="font-semibold">Privacy &amp; cost controls.</strong> Encrypted
                SSM SecureString feed URLs, public availability API stripping guest names,
                honeypot + per-IP DynamoDB rate limit + server-side conflict checks, and a $1/mo
                AWS Budgets guard.
              </li>
            </ul>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
              <span className="text-[#555555]">
                Next.js 15 · TypeScript · Cloudflare Workers · AWS Lambda · DynamoDB · EventBridge · SES · SAM
              </span>
              <a
                href="https://easton-getaway.pnw-web.workers.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a4f8b] hover:text-[#146b67] font-medium underline decoration-[#1a4f8b]/40 underline-offset-2 shrink-0"
              >
                Visit live site
              </a>
            </div>
          </article>
        </section>

        {/* 2025 Experiments */}
        <section className="mt-10">
          <SectionHeading>Personal Projects · 2025 (IDE &amp; AI Plugins)</SectionHeading>
          <div className="space-y-5">
            {earlierProjects.map((project) => (
              <article key={project.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <a
                      href={project.href}
                      target={project.external ? '_blank' : '_self'}
                      rel={project.external ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-0.5 text-[15px] font-bold text-[#1b2a33] hover:text-[#0b5c6b] transition-colors"
                    >
                      {project.title}
                      {project.external && <ArrowUpRight className="w-3.5 h-3.5 text-[#555555]" />}
                    </a>
                    <span className="text-[12.5px] text-[#0b5c6b]">{project.role}</span>
                  </div>
                  <span className="text-[13px] text-[#555555]">{project.date}</span>
                </div>
                <p className="mt-1 text-[14px] leading-[1.6] text-[#33444f]">
                  {project.description}
                </p>
                <p className="mt-1 text-[12.5px] text-[#555555]">{project.stack}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How I build now */}
        <section className="mt-10">
          <SectionHeading>How I Think About Agent Engineering</SectionHeading>
          <ul className="space-y-2 text-[14px] leading-[1.6] text-[#1b2a33] list-disc pl-5">
            {principles.map((item) => (
              <li key={item.lead}>
                <strong className="font-semibold">{item.lead}</strong> {item.text}
              </li>
            ))}
          </ul>
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-4 border-t border-[#b9c9cd] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#555555]">
          <span>&copy; {new Date().getFullYear()} Phani Bhamidipati · Seattle, WA</span>
          <span>Directed through AI agents</span>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
