import React from 'react';
import { motion } from 'motion/react';
import { CLIENT_LOGOS } from '../data/azaData';
import { PAYSTACK_EASE, Reveal } from './PaystackPrimitives';

export function LogosSection() {
  return (
    <section
      id="partners"
      className="l-section l-section--white l-section--pad-top l-section--pad-bottom"
      data-nav-theme="white"
    >
      <div className="l-container--lg">
        <Reveal>
          <div className="c-section-header c-section-header--left">
            <h2>Powering respected organizations</h2>
            <p className="u-text-summary">
              Institutions, regulators, universities, and companies across Tanzania.
            </p>
          </div>
        </Reveal>

        <div className="c-logo-matrix">
          {CLIENT_LOGOS.map((logo, idx) => (
            <motion.div
              key={logo.name}
              className="c-logo-cell"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.36), ease: PAYSTACK_EASE }}
              title={logo.name}
            >
              <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
              <span>{logo.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
