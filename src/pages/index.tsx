import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

export default function Home(): React.JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="FleetAi — AI-powered fleet management for Durham Region Transit">
      <main style={{ padding: '4rem 2rem', maxWidth: '900px', margin: '0 auto' }}>
        <h1>FleetAi Documentation</h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--ifm-color-secondary)' }}>
          AI-powered fleet management dashboard for Durham Region Transit (DRT).
          Built at a hackathon using FastAPI, Next.js, GTFS-Realtime, YOLOv8, and GPT-4.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
          <Link className="button button--primary button--lg" to="/docs/intro">
            Get Started
          </Link>
          <Link className="button button--secondary button--lg" to="/docs/api/overview">
            API Reference
          </Link>
          <Link className="button button--secondary button--lg" to="/docs/architecture">
            Architecture
          </Link>
        </div>
        <hr style={{ margin: '3rem 0' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {[
            { title: 'Live Vehicle Tracking', desc: 'GTFS-RT positions with maintenance health coloring', link: '/docs/api/vehicles' },
            { title: 'Maintenance Intelligence', desc: 'HotList + risk scoring + KM enrichment from realtime feeds', link: '/docs/api/maintenance' },
            { title: 'AI Fleet Copilot', desc: 'GPT-4 tool-calling agent with Excel/Word report export', link: '/docs/api/chat' },
            { title: 'Fare Evasion Detection', desc: 'YOLOv8 + pose estimation via WebSocket stream', link: '/docs/api/fare-camera' },
            { title: 'Traffic & Delays', desc: 'GPS vs schedule comparison, bus bunching detection', link: '/docs/api/traffic' },
            { title: 'Frontend Components', desc: 'FleetMap, TrafficMap, CommandPalette, and more', link: '/docs/frontend/components' },
          ].map(({ title, desc, link }) => (
            <Link key={title} to={link} style={{ textDecoration: 'none' }}>
              <div style={{
                border: '1px solid var(--ifm-color-emphasis-300)',
                borderRadius: '8px',
                padding: '1.25rem',
              }}>
                <h3 style={{ marginTop: 0 }}>{title}</h3>
                <p style={{ marginBottom: 0, color: 'var(--ifm-color-secondary)' }}>{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </Layout>
  );
}
