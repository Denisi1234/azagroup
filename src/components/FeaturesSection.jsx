import React from 'react';
import {
  AKAUNTING_FEATURES_LEFT,
  AKAUNTING_FEATURES_RIGHT,
  CORE_SERVICES_HIGHLIGHTS
} from '../data/azaData';
import { CheckItem, CircleArrowLink, Reveal } from './PaystackPrimitives';
import { Tilt3DCard } from './Tilt3DCard';

export function FeaturesSection() {
  return (
    <section
      id="capabilities"
      className="l-section l-section--white l-section--pad-top l-section--pad-bottom"
      data-nav-theme="white"
    >
      <div className="l-container--lg">
        <Reveal>
          <div className="c-section-header c-section-header--left c-section-header--spaced-bottom" id="who-we-are">
            <h2>Simple, practical technology</h2>
            <p className="u-text-summary">
              Building a business is hard. Managing your accounting, software, and IT infrastructure shouldn’t be.
            </p>
          </div>
        </Reveal>

        <div className="c-feature-stack">
          {/* BLOCK 1: Media Left / Copy Right (Clean Aza Akaunting Photo with 3D Tilt) */}
          <div className="c-feature" id="products">
            <Reveal className="c-feature__media" y={30}>
              <Tilt3DCard maxTilt={5}>
                <div className="c-mockup-frame">
                  <img
                    src="assert/banner/aza_banner_akaunting.jpg"
                    alt="Aza Akaunting enterprise financial platform"
                    loading="lazy"
                    decoding="async"
                    className="c-feature-photo"
                  />
                </div>
              </Tilt3DCard>
            </Reveal>

            <div className="c-feature__text">
              <Reveal className="c-feature__entry" delay={0.1}>
                <h3>Effortless business accounting</h3>
                <p>
                  Structured invoicing, VAT workflows, and financial reporting built for Tanzania with Aza Akaunting.
                </p>
                <div className="u-list-columns">
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {AKAUNTING_FEATURES_LEFT.map((item, idx) => (
                      <CheckItem key={item} text={item} delay={idx * 0.06} />
                    ))}
                  </ul>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {AKAUNTING_FEATURES_RIGHT.map((item, idx) => (
                      <CheckItem key={item} text={item} delay={0.12 + idx * 0.06} />
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal className="c-feature__entry" delay={0.14}>
                <h3>Offline shop sales with AZA POS</h3>
                <p>
                  Fast point-of-sale for retail shops with inventory tracking, customer receipts, debtors, and daily reports.
                </p>
                <CircleArrowLink href="https://play.google.com/store/apps/details?id=com.azapos.app&hl=en" external>
                  Get AZA POS on Google Play
                </CircleArrowLink>
              </Reveal>

              <Reveal className="c-feature__entry" delay={0.18}>
                <h3>Hospitality booking with Fastnetstays</h3>
                <p>
                  Connecting travelers with verified hotels and lodges across East Africa.
                </p>
                <CircleArrowLink href="https://www.fastnetstays.com" external>
                  Explore Fastnetstays
                </CircleArrowLink>
              </Reveal>
            </div>
          </div>

          {/* BLOCK 2: Reversed — Copy Left / Media Right (Clean Software & Analytics Photo with 3D Tilt) */}
          <div className="c-feature c-feature--reversed" id="what-we-do">
            <Reveal className="c-feature__media" y={30}>
              <Tilt3DCard maxTilt={5}>
                <div className="c-mockup-frame">
                  <img
                    src="assert/banner/Data_Analytics_vs_Data_Science1900x930.jpg"
                    alt="Custom software and data analytics dashboards"
                    loading="lazy"
                    decoding="async"
                    className="c-feature-photo"
                  />
                </div>
              </Tilt3DCard>
            </Reveal>

            <div className="c-feature__text">
              <Reveal className="c-feature__entry">
                <h3>Websites, school systems &amp; IT supply</h3>
                <p>
                  Professional websites, institutional portals, school management systems, and genuine IT equipment for offices and campuses.
                </p>
                <ul className="u-list-single">
                  {CORE_SERVICES_HIGHLIGHTS.map((item, idx) => (
                    <CheckItem key={item} text={item} delay={idx * 0.07} />
                  ))}
                </ul>
                <CircleArrowLink href="services.html">
                  Explore All Services
                </CircleArrowLink>
              </Reveal>
            </div>
          </div>

          {/* BLOCK 3: Media Left / Copy Right (Clean Networking & Security Photo with 3D Tilt) */}
          <div className="c-feature">
            <Reveal className="c-feature__media" y={30}>
              <Tilt3DCard maxTilt={5}>
                <div className="c-mockup-frame">
                  <img
                    src="assert/banner/networkin%20and%20cabling.png"
                    alt="Enterprise networking and structured cabling"
                    loading="lazy"
                    decoding="async"
                    className="c-feature-photo"
                  />
                </div>
              </Tilt3DCard>
            </Reveal>

            <div className="c-feature__text">
              <Reveal className="c-feature__entry">
                <h3>Network infrastructure &amp; installation</h3>
                <p>
                  Network planning, LAN/Wi-Fi installation, server configuration, and ongoing maintenance.
                </p>
              </Reveal>

              <Reveal className="c-feature__entry" delay={0.12}>
                <h3>Cybersecurity &amp; IT support</h3>
                <p>
                  Computer security, preventive IT maintenance, technical support, and consultancy.
                </p>
                <CircleArrowLink href="services.html#networking">
                  Explore Networks &amp; IT Support
                </CircleArrowLink>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
