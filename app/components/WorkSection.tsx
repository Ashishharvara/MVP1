'use client';

import { m } from 'framer-motion';
import ProjectCard, { type ProjectCardProps } from './ProjectCard';

const projects: ProjectCardProps[] = [
  {
    clientName: 'Griva',
    projectTitle: 'Medical Colposcope Device',
    description:
      'A medical Colposcope device where we owned end-to-end product execution: product strategy, requirements, feature definition, UX/UI design, full-stack development, and hardware integration.',
    techStack: ['Full-Stack', 'Hardware Integration', 'UX/UI Design', 'MedTech'],
    outcomesHeading: 'Project Highlights',
    outcomes: [
      'Owned end-to-end execution combining hardware integration with intuitive web software.',
    ],
    metrics: [
      { label: 'Scope', value: 'End-to-End' },
      { label: 'Domain', value: 'MedTech' },
      { label: 'Execution', value: 'Full-Stack' },
      { label: 'Status', value: 'Live' },
    ],
    href: '#contact',
  },
  {
    clientName: 'Recycle Genie',
    projectTitle: 'Consumer Recycling App',
    description:
      'A consumer recycling app built for the founder. We developed the Flutter mobile app for both Android & iOS enabling smart waste disposal & recycling.',
    techStack: ['Flutter', 'Android', 'iOS', 'Smart Waste'],
    outcomesHeading: 'Project Highlights',
    outcomes: [
      'Developed cross-platform mobile application enabling smart waste disposal and consumer recycling.',
    ],
    metrics: [
      { label: 'Platform', value: 'iOS & Android' },
      { label: 'Tech', value: 'Flutter' },
      { label: 'Domain', value: 'Cleantech' },
      { label: 'User Flow', value: 'Seamless' },
    ],
    href: 'https://drive.google.com/file/d/1nkcU2ufscNkMXukcflqga9hCS-CJU9wi/view',
  },
  {
    clientName: 'Hive',
    projectTitle: 'Women Safety App (Nonprofit)',
    description:
      'Our own nonprofit project, a women safety app — enabling instant alerts to nearby verified guardians for real-world support.',
    techStack: ['Mobile App', 'Real-time Alerts', 'Geolocation', 'Nonprofit'],
    outcomesHeading: 'Key Outcomes',
    outcomes: [
      'Enabling instant emergency alerts and real-time guardian verification for community safety.',
    ],
    metrics: [
      { label: 'Type', value: 'Nonprofit' },
      { label: 'Alerts', value: 'Instant' },
      { label: 'Guardians', value: 'Verified' },
      { label: 'Impact', value: 'High' },
    ],
    href: 'https://joinhive.app',
  },
  {
    clientName: 'ShopGenie',
    projectTitle: 'E-commerce Automation Platform',
    description:
      'A product to help e-commerce businesses with end to end Automation, starting by generating apps to run their ecommerce store (Think Lovable for Shopify apps).',
    techStack: ['Next.js', 'AI Code Generation', 'Shopify API', 'Automation'],
    outcomesHeading: 'Project Highlights',
    outcomes: [
      'Automated Shopify app creation allowing merchants to build custom storefront experiences fast.',
    ],
    metrics: [
      { label: 'Status', value: 'Ongoing' },
      { label: 'Target', value: 'Shopify Apps' },
      { label: 'Focus', value: 'No-Code AI' },
      { label: 'Speed', value: 'Instant' },
    ],
    href: 'https://shopgenie.mvpdaddy.com',
  },
  {
    clientName: 'Avahi.ai',
    projectTitle: 'Visual Drag-and-Drop AI Agent Builder',
    description:
      'A visual drag-and-drop AI Agent Builder for Avahi.ai. Enabling users to create voice & text AI agents without code.',
    techStack: ['React Flow', 'Voice AI', 'LLM Agents', 'No-Code Canvas'],
    outcomesHeading: 'Key Outcomes',
    outcomes: [
      'Built no-code drag-and-drop workflow canvas for orchestrating voice and conversational text agents.',
    ],
    metrics: [
      { label: 'Status', value: 'Ongoing' },
      { label: 'Agents', value: 'Voice & Text' },
      { label: 'Interface', value: 'Visual Canvas' },
      { label: 'Code', value: 'Zero-Code' },
    ],
    href: 'https://avahi.ai',
  },
  {
    clientName: 'Healthi',
    projectTitle: 'LLM-Powered Insurance Analysis Tool',
    description:
      'An advanced LLM-powered insurance analysis tool. Users upload prescriptions or medical documents, powered by RAG and an LLM-as-a-Judge layer for precise coverage insights.',
    techStack: ['RAG', 'LLM-as-a-Judge', 'Document OCR', 'Next.js'],
    outcomesHeading: 'Key Outcomes',
    outcomes: [
      'Multi-document analysis pipeline delivering context-aware policy inquiry responses in seconds.',
    ],
    metrics: [
      { label: 'Model', value: 'LLM-as-Judge' },
      { label: 'Pipeline', value: 'RAG OCR' },
      { label: 'Accuracy', value: 'High' },
      { label: 'Domain', value: 'HealthTech' },
    ],
    href: 'https://v0-insurance-coverage-inquiry.vercel.app/',
  },
  {
    clientName: 'Rhumera',
    projectTitle: 'Multi-Agent AI Policy Workflow',
    description:
      'A multi-agent AI workflow integrating OCR, retrieval, and an LLM-based judge agent to analyze uploaded images and user queries to validate policy alignment.',
    techStack: ['Multi-Agent AI', 'OCR Retrieval', 'LLM Judge', 'Policy Analysis'],
    outcomesHeading: 'Project Highlights',
    outcomes: [
      'Validates policy alignment against official email records and corporate policy guidelines.',
    ],
    metrics: [
      { label: 'Agents', value: 'Multi-Agent' },
      { label: 'Validation', value: 'Automated' },
      { label: 'Input', value: 'Images & Text' },
      { label: 'Precision', value: 'Exact' },
    ],
    href: 'https://rheumera.vercel.app/',
  },
  {
    clientName: 'JoinProfesh',
    projectTitle: 'Scalable RAG Resume Analytics',
    description:
      'A scalable Retrieval-Augmented Generation (RAG) application that indexes and processes multiple resumes, enabling intelligent candidate retrieval.',
    techStack: ['RAG System', 'Vector DB', 'Semantic Search', 'Next.js'],
    outcomesHeading: 'Key Outcomes',
    outcomes: [
      'Indexed high-volume resume Datastores for fast, context-aware talent matching.',
    ],
    metrics: [
      { label: 'Engine', value: 'RAG' },
      { label: 'Search', value: 'Semantic' },
      { label: 'Data', value: 'Resumes' },
      { label: 'Latency', value: '<500ms' },
    ],
    href: 'https://joinprofesh-agent.vercel.app/',
  },
  {
    clientName: 'Code Quest',
    projectTitle: 'Programming Assignment Platform',
    description:
      'Platform for students taking a programming course to submit their programming assignments and receive evaluation.',
    techStack: ['React', 'Node.js', 'Code Execution', 'EdTech'],
    outcomesHeading: 'Key Outcomes',
    outcomes: [
      'Interactive student submission portal streamlining coding assignments and grading workflows.',
    ],
    metrics: [
      { label: 'Domain', value: 'EdTech' },
      { label: 'Users', value: 'Students' },
      { label: 'Workflows', value: 'Automated' },
      { label: 'Submissions', value: 'Instant' },
    ],
    href: 'https://code-quest-rosy.vercel.app/',
  },
  {
    clientName: 'FarmDAO',
    projectTitle: 'Decentralized Farming DAO Platform',
    description:
      'A Web3 application that transforms traditional farming into a decentralized, community-governed operation where stakeholders vote and manage operations.',
    techStack: ['Web3', 'DAO Governance', 'Smart Contracts', 'Solidity'],
    outcomesHeading: 'Project Highlights',
    outcomes: [
      'Decentralized governance portal enabling community voting and collective farm management.',
    ],
    metrics: [
      { label: 'Stack', value: 'Web3 / DAO' },
      { label: 'Governance', value: 'On-Chain' },
      { label: 'Domain', value: 'AgriTech' },
      { label: 'Model', value: 'Community' },
    ],
    href: 'https://farm-dao.vercel.app/',
  },
  {
    clientName: 'Techsonance',
    projectTitle: 'National Technical Symposium',
    description:
      'A flagship National Technical Symposium hosted at Osmania University College Fest, featuring competitions, workshops, expert talks, and innovation showcases.',
    techStack: ['Web Portal', 'Event Management', 'UI/UX', 'Cloudflare'],
    outcomesHeading: 'Key Outcomes',
    outcomes: [
      'High-traffic symposium website powering university fest registrations and event showcases.',
    ],
    metrics: [
      { label: 'Scope', value: 'National' },
      { label: 'Host', value: 'Osmania Univ' },
      { label: 'Type', value: 'Symposium' },
      { label: 'Visitors', value: 'Thousands' },
    ],
    href: 'https://techsonance22.pages.dev/',
  },
  {
    clientName: 'RYDE',
    projectTitle: 'Ride Sharing Application',
    description:
      'A modern ride sharing app featuring real-time location tracking, driver matching, and seamless ride booking.',
    techStack: ['React Native', 'Node.js', 'WebSockets', 'Geolocation'],
    outcomesHeading: 'Project Highlights',
    outcomes: [
      'Full-stack ride-sharing architecture built for live passenger-driver coordination.',
    ],
    metrics: [
      { label: 'Type', value: 'Ride-Share' },
      { label: 'Tracking', value: 'Real-time' },
      { label: 'Mobile', value: 'React Native' },
      { label: 'Stack', value: 'Full-Stack' },
    ],
    href: 'https://github.com/Gaurav-Krishna-Gaali/ryde',
  },
];


export default function WorkSection() {
  return (
    <section id="work" className="work-section">
      <div className="work-shell-container">
        <m.div
          className="work-header"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
        >
          <p style={{
            margin: '0 0 8px',
            fontSize: '0.625rem',
            fontWeight: 600,
            color: 'var(--text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            fontFamily: "'Poppins', system-ui, -apple-system, sans-serif",
          }}>
            Proven Impact
          </p>
          <h2 style={{
            margin: 0,
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            fontFamily: "'Poppins', system-ui, -apple-system, sans-serif",
          }}>
            Engineered for growth.
            <br />
            <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>
              Designed to convert.
            </span>
          </h2>
        </m.div>

        <div className="work-cards-stack">
          {projects.map((project, i) => (
            <div
              key={project.clientName}
              className="work-card-sticky"
              style={{
                position: 'sticky',
                top: `clamp(100px, 14vh, 140px)`,
                zIndex: i + 1,
                marginBottom: i === projects.length - 1 ? 0 : 'clamp(40px, 8vh, 80px)',
              }}
            >
              <m.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard {...project} />
              </m.div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .work-section {
          position: relative;
          background: var(--bg-primary);
          padding: var(--section-padding) 0 clamp(6rem, 12vh, 10rem);
          z-index: 2;
        }

        .work-shell-container {
          width: 100%;
          max-width: var(--container-max);
          margin: 0 auto;
          padding: 0 var(--container-padding);
        }

        .work-header {
          position: sticky;
          top: 80px;
          z-index: 1;
          margin-bottom: clamp(2.5rem, 5vh, 4rem);
        }

        .work-cards-stack {
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .work-card-sticky {
          width: 100%;
          max-width: 1060px;
          margin-left: auto;
          margin-right: auto;
        }
      `}</style>
    </section>
  );
}
