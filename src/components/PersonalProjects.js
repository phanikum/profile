import React from 'react';
import { Link } from 'react-router-dom';

const PersonalProjects = () => {
  const projects = [
    {
      title: "📈 Worthview",
      description: "A mobile-first personal net worth tracker unifying brokerages, 401(k)s, cash, real estate properties, and paired mortgages with daily snapshots, S&P 500 benchmarking, property equity trends, and account-exclusion controls. Built with Next.js 15, Vercel, and AWS Serverless (Cognito TOTP MFA, Lambda, DynamoDB, EventBridge).",
      link: "https://web-vert-chi-34.vercel.app/",
      cta: "🚀 Explore Worthview →",
      external: true,
      status: "Live & Interactive",
      date: "Dec 2026"
    },
    {
      title: "🧠 SmartyQuest",
      description: "An engaging and educational quiz platform designed for kids aged 5-12. Features fun questions about science, nature, animals, and the world around us. Built with React and modern web technologies.",
      link: "/smartyquest",
      cta: "🚀 Try SmartyQuest →",
      external: false,
      status: "Live & Interactive",
      date: "Sep 2025"
    },
    {
      title: "🏪 App Mart",
      description: "A digital marketplace for discovering and exploring various applications and tools. Currently under development with plans for a comprehensive app discovery platform.",
      link: "/appmart",
      cta: "🏪 Visit App Mart →",
      external: false,
      status: "Under Development",
      date: "Sep 2025"
    }
  ];

  return (
    <section className="section side-projects">
      <div className="container">
        <h2>Personal Projects</h2>
        <div className="experience-timeline">
          {projects.map((project, index) => (
            <div key={index} className="experience-item">
              <div className="experience-header">
                <h3>{project.title}</h3>
                <h4>{project.status}</h4>
                <span className="period">{project.date}</span>
              </div>
              <p className="experience-description">{project.description}</p>
              <div className="project-action">
                {project.external ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link-btn"
                  >
                    {project.cta}
                  </a>
                ) : (
                  <Link
                    to={project.link}
                    className="project-link-btn"
                  >
                    {project.cta}
                  </Link>
                )}
              </div>
            </div>
          ))}
          <p className="add-more-text">
            More projects coming soon...
          </p>
        </div>
      </div>
    </section>
  );
};

export default PersonalProjects;
