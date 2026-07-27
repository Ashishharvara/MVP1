'use client';

import { Linkedin, Instagram, Twitter, Mail, Phone, Github } from 'lucide-react';
import { AnimatedText } from '@/components/ui/animated-text';

const footerLinks = {
  Services: [
    { label: 'Product Strategy', href: '#services' },
    { label: 'UX/UI Design', href: '#services' },
    { label: 'MVP & Full-Stack', href: '#services' },
    { label: 'AI Integrations', href: '#services' },
  ],
  Company: [
    { label: 'Who We Are', href: '#about' },
    { label: 'Recent Projects', href: '#work' },
    { label: 'What We Offer', href: '#services' },
    { label: 'Contact Us', href: '#contact' },
  ],
};

const founders = [
  {
    name: 'Gaurav Krishna Gaali',
    links: [
      { icon: Mail, href: 'mailto:gaurav.krishna@mvpdaddy.com', label: 'Email Gaurav' },
      { icon: Phone, href: 'tel:+918500190719', label: 'Call Gaurav' },
      { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', target: '_blank' },
      { icon: Github, href: 'https://github.com/Gaurav-Krishna-Gaali', label: 'GitHub', target: '_blank' },
    ],
  },
  {
    name: 'Satya Aravind Pandavula',
    links: [
      { icon: Mail, href: 'mailto:satya.aravind@mvpdaddy.com', label: 'Email Satya' },
      { icon: Phone, href: 'tel:+918639259265', label: 'Call Satya' },
      { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', target: '_blank' },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border-color)',
        position: 'relative',
        overflow: 'hidden',
        zIndex: 10,
      }}
    >
      {/* Top section */}
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '80px var(--container-padding) 40px',
          display: 'grid',
          gridTemplateColumns: '1fr 2fr',
          gap: '60px',
          alignItems: 'start',
        }}
        className="footer-top-grid"
      >
        {/* Left - tagline */}
        <div>
          <p
            style={{
              fontSize: 'var(--text-xl)',
              fontWeight: 600,
              color: 'var(--text-primary)',
              lineHeight: 1.4,
              letterSpacing: '-0.02em',
              marginBottom: '12px',
            }}
          >
            MVP Daddy
            <br />
            Product Studio.
          </p>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              marginBottom: '24px',
            }}
          >
            Helping startups turn ideas into real,
            <br />
            working tech products fast.
          </p>
          {/* Social icons */}
          <div className="flex items-center gap-6" style={{ color: 'var(--text-primary)' }}>
            <a href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 hover:scale-110 transition-transform cursor-pointer" />
            </a>
            <a href="#" aria-label="Instagram">
              <Instagram className="h-5 w-5 hover:scale-110 transition-transform cursor-pointer" />
            </a>
            <a href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 hover:scale-110 transition-transform cursor-pointer" />
            </a>
          </div>
        </div>

        {/* Right - link columns */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '40px',
          }}
        >
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: '20px',
                  letterSpacing: '-0.01em',
                }}
              >
                {category}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0, margin: 0 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      style={{
                        color: 'var(--text-secondary)',
                        textDecoration: 'none',
                        fontSize: 'var(--text-sm)',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = 'var(--text-primary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'var(--text-secondary)';
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Connect Column with Founders' Name and Icon Rows */}
          <div>
            <h4
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '20px',
                letterSpacing: '-0.01em',
              }}
            >
              Connect
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {founders.map((founder) => (
                <div key={founder.name}>
                  <p
                    style={{
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      margin: '0 0 6px',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {founder.name}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px', color: 'var(--text-secondary)' }}>
                    {founder.links.map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.label}
                          href={item.href}
                          target={item.target}
                          rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                          title={item.label}
                          aria-label={item.label}
                          style={{ color: 'inherit', transition: 'color 0.2s ease, transform 0.2s ease', display: 'inline-flex' }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = 'var(--text-primary)';
                            e.currentTarget.style.transform = 'scale(1.15)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = 'inherit';
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Giant brand text */}
      <div
        style={{
          maxWidth: '100%',
          overflow: 'hidden',
          padding: '20px var(--container-padding) 0',
        }}
      >
        <AnimatedText
          text="MVPDADDY"
          className="w-full "
          textClassName="font-semibold tracking-wide"
          textStyle={{
            fontSize: 'var(--text-footer)',
            fontWeight: 700,
            color: 'var(--text-primary)',
            lineHeight: 0.85,
            letterSpacing: '-0.05em',
            userSelect: 'none',
            whiteSpace: 'nowrap',
          }}
        />
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '24px var(--container-padding) 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '1px solid var(--border-color)',
        }}
        className="footer-bottom-bar"
      >
        <p
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
          }}
        >
          © {new Date().getFullYear()} MVPDADDY. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: '24px' }}>
          {['Privacy', 'Terms'].map((item) => (
            <a
              key={item}
              href="#"
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-tertiary)';
              }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .footer-top-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            padding: 60px 24px 30px !important;
          }
          .footer-bottom-bar {
            flex-direction: column !important;
            gap: 16px !important;
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
}
