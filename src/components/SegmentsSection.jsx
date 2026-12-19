import React from 'react';
import { motion } from 'motion/react';
import { Building2, Compass, TrendingUp } from 'lucide-react';
import { SEGMENT_CARDS } from '../data/azaData';
import { CircleArrowLink, PAYSTACK_EASE, Reveal } from './PaystackPrimitives';

const SEGMENT_ICONS = {
  businesses: TrendingUp,
  institutions: Building2,
  hospitality: Compass
};

export function SegmentsSection() {
  return (
    <section
      id="segments"
      className="l-section l-section--blue l-section--pad-top l-section--pad-bottom"
      data-nav-theme="blue"
    >
      <div className="c-section-pattern c-section-pattern--checked" aria-hidden="true" />

      <div className="l-container--lg">
        <Reveal>
          <div className="c-section-header c-section-header--left">
            <h2>Built for organizations of all sizes</h2>
            <p className="u-text-summary">
              Businesses and institutions across Tanzania trust Aza Group.
            </p>
          </div>
        </Reveal>

        <div className="c-cards-grid">
          {SEGMENT_CARDS.map((card, index) => {
            const Icon = SEGMENT_ICONS[card.id] || Building2;
            return (
              <motion.article
                key={card.id}
                className="c-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: PAYSTACK_EASE }}
              >
                <div>
                  <div className="c-card__icon">
                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: '16px',
                        background: index === 0 ? '#F1FEF4' : index === 1 ? '#EAF6FC' : '#F4F7FA',
                        border: '1px solid rgba(1, 27, 51, 0.06)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: index === 0 ? '#3BB75E' : index === 1 ? '#0BA4DB' : '#011B33'
                      }}
                    >
                      <Icon size={32} strokeWidth={1.9} />
                    </div>
                  </div>
                  <h4 className="u-h4-bolder c-card__title">{card.title}</h4>
                  <p className="c-card__body">{card.description}</p>
                </div>

                <div>
                  <CircleArrowLink href={card.href} external={card.external}>
                    {card.cta}
                  </CircleArrowLink>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
