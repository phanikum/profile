import React from 'react';

import { Mail, Phone, Linkedin, Github, FileText, Zap, Code, Target } from 'lucide-react';

const HomePage = () => {
  const contactLinks = [
    { icon: FileText, text: 'Resume', href: `${process.env.PUBLIC_URL}/PhaniBhamidipati.pdf`, title: 'Resume' },
    { icon: Mail, text: 'Email', href: 'mailto:phanikumar.bhamidipati@gmail.com', title: 'Email' },
    { icon: Phone, text: 'Phone', href: 'tel:+18325404139', title: 'Phone' },
    { icon: Linkedin, text: 'LinkedIn', href: 'https://www.linkedin.com/in/phanibhamidipati/', title: 'LinkedIn' },
    { icon: Code, text: 'GitHub', href: 'https://github.com/phanikum', title: 'GitHub' },
  ];

  const projects = [
    {
      title: '🍽️ Noshly',
      whatItIs: 'Noshly is a conversational AI food concierge that helps users discover and order from local restaurants through natural language interactions. Users chat with an AI assistant powered by Google Gemini that understands food preferences, finds nearby restaurants using Google Places API, fetches real menus, and guides users through personalized ordering with comprehensive order tracking and history management. The application delivers a complete end-to-end food ordering experience through an intuitive chat interface.',
      whyIBuiltIt: 'I built Noshly to demonstrate rapid AI-powered prototyping capabilities using modern development tools, specifically Visual Studio, Cline and Google AI Studio. This project showcases how AI can dramatically accelerate development from concept to deployment - most of the code was generated through AI assistance. The application serves as a proof-of-concept for integrating multiple AI services (Gemini for conversation, Google Places for location data) into a cohesive user experience, while demonstrating modern CI/CD practices with seamless Vercel auto-deployment.',
      stack: 'React TypeScript, Google Gemini API, Google Places API, Vite, Tailwind CSS, Vercel',
      status: 'Live & AI-Powered (Oct 2025)',
      demoLink: 'https://noshly-delta.vercel.app/',
    },
    {
      title: '🧠 SmartyQuest',
      whatItIs: 'SmartyQuest is an engaging and educational quiz platform designed for children aged 8–12, featuring fun, engaging questions about science, nature, and the world. The application is built using the React framework to deliver a fast, responsive, and interactive user experience across modern browsers and devices. The platform\'s primary goal is to make learning accessible and entertaining through dynamic content delivery.',
      whyIBuiltIt: 'The project\'s technical architecture is a direct experiment in Generative AI integration and Cloud-Native scaling. Content is dynamically sourced from GPT-4o, processed for safety and age-appropriateness, and then stored in an AWS S3 bucket. This serverless data pipeline demonstrates key executive priorities: cost optimization (near-zero idle costs), massive scalability (decoupling content generation from runtime), and the ability to establish MLOps patterns for reliably and securely integrating third-party LLM services into a production environment.',
      stack: 'React, AWS API Gateway, AWS Lambda, GPT 4-o (offline)', 
      status: 'Live & Interactive (Sep 2025)',
      demoLink: '#/smartyquest',
    },
    {
      title: '🏪 App Mart (Digital Marketplace)',
      whatItIs: 'A digital marketplace for discovering and exploring various applications and tools. Currently under development with plans for a comprehensive app discovery platform. The catalog is static and loaded from a JSON file.',
      whyIBuiltIt: 'I built this to demonstrate modern e-commerce and marketplace design patterns. It serves as a testing ground for exploring React component architecture, state management, and user interface design principles that could be applied to larger-scale marketplace applications.',
      stack: 'React',
      status: 'Under Development (Sep 2025)',
      demoLink: '#/appmart',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden p-6 sm:p-10 border border-gray-200">
        
        {/* --- HEADER / ABOUT --- */}
        <header className="pb-8 border-b border-gray-100">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-1">
            Phani Bhamidipati
          </h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-purple-700 mt-2 flex items-center">
            <Zap className="w-6 h-6 mr-2" />
             Senior Engineering Leader | Builder of High-Performance Organizations | Leading Global Subscription Systems and Gen AI Integration
          </h2>
          
          <p className="text-gray-600 mt-4 leading-relaxed">
            <span className="text-2xl mr-2">👋</span>
            Hello! I'm a technology leader with 20+ years of experience in distributed systems, cloud and, more recently, generative AI products in production. I currently lead Alexa Growth engineering at Amazon.
          </p>
          <p className="text-gray-600 mt-4 leading-relaxed">
            In my own time I build small projects with AI agents. This page shows how my practice has evolved, from an IDE with an AI plugin in 2025 to repos I direct through an agent in 2026. My full background is in my resume.
          </p>
        </header>

        {/* --- HOW I BUILD NOW --- */}
        <section className="py-8 border-b border-gray-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-purple-600" />
            How I build now
          </h3>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-xl shadow-md border border-purple-200">
            <p className="text-gray-700 leading-relaxed">
              I try to stay close to the frontier of how AI agents are used in engineering and bring what works to my teams. Four ideas guide me: put the right tooling in place to harness what agents can do, evaluate their output continuously, shorten the path from idea to release, and build all of this into the culture so it doesn't depend on a few enthusiasts. I use my own projects to test these habits first-hand.
            </p>
          </div>
        </section>

        {/* --- 2026 EXPERIMENTS --- */}
        <section className="py-8 border-b border-gray-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-purple-600" />
            2026 Experiments
          </h3>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl shadow-md border border-blue-200">
            <p className="text-gray-700 leading-relaxed italic">
              Coming soon.
            </p>
          </div>
        </section>

        {/* --- 2025 EXPERIMENTS --- */}
        <section className="py-8 border-b border-gray-100">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-purple-600" />
            2025 Experiments
          </h3>
          <p className="text-gray-600 mb-6 italic">
            These projects are working prototypes to explore AI tools, modern web development and cloud integration patterns. They're entirely experimental in nature.
          </p>

          <div className="space-y-6">
            {projects.map((project, index) => (
              <div key={index} className={`${index === 0 ? 'bg-gradient-to-br from-purple-50 to-indigo-100 border-purple-200' : index === 1 ? 'bg-gradient-to-br from-green-50 to-emerald-100 border-green-200' : 'bg-gradient-to-br from-orange-50 to-amber-100 border-orange-200'} border p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                <h4 className={`text-xl font-semibold mb-4 ${index === 0 ? 'text-purple-800' : index === 1 ? 'text-green-800' : 'text-orange-800'}`}>{project.title}</h4>
                
                {/* What the Project Is Section */}
                <div className="mb-4">
                  <h5 className={`text-lg font-semibold mb-2 ${index === 0 ? 'text-purple-700' : index === 1 ? 'text-green-700' : 'text-orange-700'}`}>
                    🔍 What the Project Is
                  </h5>
                  <p className="text-gray-700 leading-relaxed">{project.whatItIs}</p>
                </div>

                {/* Why I Built It Section */}
                <div className="mb-4">
                  <h5 className={`text-lg font-semibold mb-2 ${index === 0 ? 'text-purple-700' : index === 1 ? 'text-green-700' : 'text-orange-700'}`}>
                    💡 Why I Built It
                  </h5>
                  <p className="text-gray-700 leading-relaxed">{project.whyIBuiltIt}</p>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-700">Tech Stack:</span>
                    <span className={`font-mono px-3 py-1 rounded-full text-xs ${index === 0 ? 'bg-purple-100 text-purple-700' : index === 1 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{project.stack}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-700">Status:</span>
                    <span className={`font-semibold px-3 py-1 rounded-full text-xs ${project.status.includes('Live') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>{project.status}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  {project.demoLink && (
                    <a 
                      href={project.demoLink} 
                      target={project.demoLink.startsWith('http') ? '_blank' : '_self'}
                      rel={project.demoLink.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={`inline-flex items-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${index === 0 ? 'bg-green-100 hover:bg-green-200 text-green-800' : index === 1 ? 'bg-blue-100 hover:bg-blue-200 text-blue-800' : 'bg-orange-100 hover:bg-orange-200 text-orange-800'}`}
                    >
                      {project.demoLink.includes('noshly') ? '🍽️ Try Noshly' : 
                       project.demoLink.includes('smartyquest') ? '🚀 Try SmartyQuest' : '🏪 Visit App Mart'}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- CONTACT & CREDENTIALS --- */}
        <section className="pt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <Code className="w-5 h-5 mr-2 text-purple-600" />
            Contact & Credentials
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {contactLinks.map((link) => (
                <a 
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                title={link.title}
                download={link.title === 'Resume' ? 'PhaniBhamidipati.pdf' : undefined}
                className="flex flex-col items-center justify-center p-3 bg-purple-50 hover:bg-purple-100 rounded-xl transition duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                <link.icon className="w-6 h-6 text-purple-700 mb-1" />
                <span className="text-xs font-medium text-gray-700 text-center">{link.text.split(' ')[0]}</span>
              </a>
            ))}
          </div>
        </section>

        {/* --- FOOTER / COPYRIGHT --- */}
        <footer className="mt-10 pt-6 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-500">
                &copy; 2026 Phani Bhamidipati. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 mt-2">
                Built as a functional proof of concept using the React Framework, directed through Antigravity.
            </p>
        </footer>
        
        {/* Optional Photo Section Placeholder */}
        {/*
        <div className="mt-8 text-center">
            <img src="[Your Photo URL]" alt="Phani Bhamidipati" className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-purple-200 shadow-md" />
            <p className="text-sm text-gray-400 mt-2">Optional Professional Headshot</p>
        </div>
        */}

      </div>
    </div>
  );
};

export default HomePage;
