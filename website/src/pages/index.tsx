import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

interface FeatureItem {
  title: string;
  description: string;
  emoji: string;
}

const FEATURES: FeatureItem[] = [
  {
    title: 'Nigeria Building Importer',
    emoji: '🏗️',
    description:
      'Convert Nigerian building and district datasets to GeoJSON, CZML, KML, and 3D Tiles. Supports Lagos, Abuja, and all 36 states.',
  },
  {
    title: 'OSM + Cesium Connector',
    emoji: '🗺️',
    description:
      'Import OpenStreetMap roads, buildings, hospitals, schools, and markets directly into CesiumJS scenes across six major African cities.',
  },
  {
    title: 'African Terrain Tools',
    emoji: '⛰️',
    description:
      'Process SRTM and Copernicus DEM elevation data into Cesium-ready terrain tilesets. Includes flood simulation utilities.',
  },
  {
    title: 'Country Data Module',
    emoji: '🌍',
    description:
      'ISO 3166-1 country data with African region groupings — West, East, North, Southern, and Central Africa. No hardcoded lists.',
  },
  {
    title: 'Developer Learning Hub',
    emoji: '📚',
    description:
      'Step-by-step tutorials: build a Lagos 3D city map, run a flood simulation, add road networks, and create smart city dashboards.',
  },
  {
    title: 'CI + Docker Ready',
    emoji: '🚀',
    description:
      'GitHub Actions CI pipeline, Docker Compose local stack with PostGIS, and npm workspaces monorepo for contributor-friendly development.',
  },
];

function Feature({ title, description, emoji }: FeatureItem): React.ReactElement {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center" style={{ fontSize: '3rem' }}>{emoji}</div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageHero(): React.ReactElement {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/getting-started">
            Get Started
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            href="https://github.com/your-org/african-smart-city-toolkit"
          >
            View on GitHub
          </Link>
        </div>
        <p className={styles.grantStatement}>
          This project lowers the barrier for African developers, governments, and researchers
          to build 3D geospatial applications using open city data.
        </p>
      </div>
    </header>
  );
}

export default function Home(): React.ReactElement {
  return (
    <Layout description="The open source bridge between African geospatial data and modern 3D city platforms.">
      <HomepageHero />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              {FEATURES.map((props) => (
                <Feature key={props.title} {...props} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
