import React from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Navbar } from '../components/Navbar';
import { PreFooterCTA } from '../components/PreFooterCTA';
import { Footer } from '../components/Footer';
import { SERVICES_LIST } from '../data/azaData';
import { CheckItem, CircleArrowLink, PAYSTACK_EASE, PrimaryButton, Reveal } from '../components/PaystackPrimitives';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { useHashScroll } from '../hooks/useHashScroll';

export function ServicesPage() {
  useHashScroll();
  return (
    <MotionConfig reducedMotion="user">
      <div className="aza-app">
        <Navbar activePage="services" defaultNavTheme="green" />

        <main>
          {/* Paystack-style Mint Hero Header */}
          <section
            className="l-section l-section--green c-page-hero"
            data-nav-theme="green"
          >
            <div className="l-container--lg">
              <div style={{ maxWidth: 680 }}>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: PAYSTACK_EASE }}
                >
                  Technology services built for your operations.
                </motion.h1>
                <motion.p
                  className="u-text-summary"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.2, ease: PAYSTACK_EASE }}
                  style={{ marginBottom: 28 }}
                >
                  We help businesses and public institutions build custom software, make sense of their data, install certified networking, and secure critical systems.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3, ease: PAYSTACK_EASE }}
                >
                  <PrimaryButton href="contact.html" size="lg">
                    Schedule a Consultation
                  </PrimaryButton>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Alternating 50/50 Paystack Service Blocks */}
          <section
            className="l-section l-section--white l-section--pad-top l-section--pad-bottom"
            data-nav-theme="white"
          >
            <div className="l-container--lg">
              <div className="c-feature-stack">
                {SERVICES_LIST.map((service, index) => {
                  const isReversed = index % 2 === 1;
                  return (
                    <div
                      key={service.id}
                      id={service.id}
                      className={`c-feature ${isReversed ? 'c-feature--reversed' : ''}`}
                    >
                      <Reveal className="c-feature__media" y={28}>
                        <Tilt3DCard maxTilt={5}>
                          <div className="c-mockup-frame">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="c-feature-photo"
                            />
                          </div>
                        </Tilt3DCard>
                      </Reveal>

                      <div className="c-feature__text">
                        <Reveal className="c-feature__entry">
                          <h2>{service.title}</h2>
                          <p>{service.description}</p>
                          <ul className="u-list-single">
                            {service.bullets.map((bullet, bIdx) => (
                              <CheckItem key={bullet} text={bullet} delay={bIdx * 0.06} />
                            ))}
                          </ul>
                          <CircleArrowLink
                            href={`contact.html?service=${encodeURIComponent(service.queryParam)}`}
                          >
                            Request a Quote for {service.title}
                          </CircleArrowLink>
                        </Reveal>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <PreFooterCTA />
        </main>

        <Footer activePage="services" />
      </div>
    </MotionConfig>
  );
}
