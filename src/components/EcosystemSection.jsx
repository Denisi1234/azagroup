import React from 'react';
import { motion } from 'motion/react';
import { Compass, GraduationCap, Server, Store, Wallet } from 'lucide-react';
import { ECOSYSTEM_CARDS, UPCOMING_PLATFORMS } from '../data/azaData';
import { CircleArrowLink, PAYSTACK_EASE, Reveal } from './PaystackPrimitives';

const ECOSYSTEM_ICONS = {
  akaunting: Wallet,
  azapos: Store,
  fastnetstays: Compass,
  azaschool: GraduationCap,
  azapay: Wallet,
  azahosting: Server
};

function PlatformCard({ card, index, iconBg, iconColor }) {
  const Icon = ECOSYSTEM_ICONS[card.id] || Store;
  return (
    <motion.article
      className="c-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: PAYSTACK_EASE }}
    >
      <div>
        <div style={{ marginBottom: 24 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.1rem',
              fontWeight: 800,
              color: '#011B33',
              letterSpacing: '-0.02em'
            }}
          >
            {card.title}
          </span>
        </div>

        <p className="c-card__body" style={{ minHeight: 105 }}>
          {card.quote}
        </p>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              backgroundColor: iconBg,
              color: iconColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <Icon size={22} />
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 700, lineHeight: 1.2, color: '#011B33' }}>
              {card.metaTitle}
            </div>
            <div style={{ fontSize: '1.3rem', color: 'var(--slate-muted)' }}>
              {card.metaSub}
            </div>
          </div>
        </div>

        <CircleArrowLink href={card.href} external={Boolean(card.external)}>
          {card.cta}
        </CircleArrowLink>
      </div>
    </motion.article>
  );
}

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      className="l-section l-section--offwhite l-section--pad-top l-section--pad-bottom"
      data-nav-theme="offwhite"
    >
      {/* Concentric Circular Pattern in Top-Right */}
      <svg
        className="c-section-pattern c-section-pattern--circular"
        viewBox="0 0 700 700"
        fill="none"
        aria-hidden="true"
      >
        {[120, 190, 260, 330].map((r) => (
          <circle
            key={r}
            cx="350"
            cy="350"
            r={r}
            stroke="#011B33"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
        ))}
      </svg>

      <div className="l-container--lg">
        <Reveal>
          <div className="c-section-header c-section-header--left">
            <h2>Platforms built in Tanzania</h2>
            <p className="u-text-summary">
              In-house platforms for accounting, retail POS, hospitality, and upcoming enterprise tools.
            </p>
          </div>
        </Reveal>

        <div className="c-cards-grid">
          {ECOSYSTEM_CARDS.map((card, index) => (
            <PlatformCard
              key={card.id}
              card={card}
              index={index}
              iconBg="#EAF6FC"
              iconColor="#0BA4DB"
            />
          ))}
        </div>

        <div id="upcoming" className="c-cards-grid" style={{ marginTop: 24 }}>
          {UPCOMING_PLATFORMS.map((card, index) => (
            <PlatformCard
              key={card.id}
              card={card}
              index={index}
              iconBg="#F1FEF4"
              iconColor="#3BB75E"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
