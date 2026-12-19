import React from 'react';
import { motion } from 'motion/react';
import { PAYSTACK_EASE, PrimaryButton } from './PaystackPrimitives';

export function PreFooterCTA() {
  return (
    <section
      className="l-section l-section--white l-section--padded-xs"
      data-nav-theme="white"
    >
      {/* Animated Curved Ribbon Sweep (Paystack moveCurve pattern) */}
      <svg
        className="c-section-pattern c-section-pattern--curved"
        viewBox="0 0 1440 360"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M-40 280 C 320 120, 680 340, 1040 160 C 1220 70, 1380 120, 1480 80"
          stroke="#B2F2C4"
          strokeWidth="44"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.7 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.8, ease: PAYSTACK_EASE }}
        />
        <motion.path
          d="M-40 320 C 360 170, 720 360, 1100 200 C 1280 125, 1400 155, 1480 125"
          stroke="#CBEAF8"
          strokeWidth="18"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.65 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 2.0, delay: 0.15, ease: PAYSTACK_EASE }}
        />
      </svg>

      <div className="l-container--lg">
        <div className="c-signup">
          <motion.div
            className="c-signup__left"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, ease: PAYSTACK_EASE }}
          >
            <p className="c-signup__eyebrow">Try Aza Group</p>
            <h2>Start building with us today</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.15, ease: PAYSTACK_EASE }}
          >
            <PrimaryButton href="contact.html" size="lg">
              Request a Quote
            </PrimaryButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
