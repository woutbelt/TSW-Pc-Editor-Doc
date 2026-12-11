import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className="heroBanner">
      <div className="container">
        <h1 className="heroTitle">TSW PC Editor</h1>
        <p className="heroSubtitle">The unofficial documentation for route building and scenario creation</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
          <Link
            className="button button--primary button--lg"
            to="/docs/intro">
            Boot Up Editor Docs
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/reference">
            Blueprint Reference
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home | ${siteConfig.title}`}
      description="Documentation for the Train Sim World PC Editor">
      <HomepageHeader />
      <main>
        <div className="container" style={{ padding: '4rem 0' }}>
          <div className="row">
            
            <div className={clsx('col col--4')}>
              <div className="featureCard text--center">
                <h3>🛤️ Route Building</h3>
                <p>Learn how to lay track, place signals, and generate terrain using DEM data and the landscape tools.</p>
                <Link to="/docs/routes" className="button button--outline button--primary">Start Laying Track</Link>
              </div>
            </div>

            <div className={clsx('col col--4')}>
              <div className="featureCard text--center">
                <h3>⏱️ Scenario Creation</h3>
                <p>Master the timetable editor. Script complex AI traffic, weather events, and passenger behaviors.</p>
                <Link to="/docs/scenarios" className="button button--outline button--primary">Build Timetables</Link>
              </div>
            </div>

            <div className={clsx('col col--4')}>
              <div className="featureCard text--center">
                <h3>🚂 Blueprints & Assets</h3>
                <p>Understand the Unreal Engine architecture behind TSW. Import custom assets, stations, and rolling stock.</p>
                <Link to="/docs/assets" className="button button--outline button--primary">View Architecture</Link>
              </div>
            </div>

          </div>
        </div>
      </main>
    </Layout>
  );
}