import React, { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Play, X } from 'lucide-react';
import { HERO_PARTNER_LOGOS } from '../data/azaData';
import { CircleArrowLink, PAYSTACK_EASE, PrimaryButton } from './PaystackPrimitives';

const AfricaGlobe3D = lazy(() =>
  import('./AfricaGlobe3D').then((m) => ({ default: m.AfricaGlobe3D }))
);

const HeroLeftAmbient3D = lazy(() =>
  import('./HeroLeftAmbient3D').then((m) => ({ default: m.HeroLeftAmbient3D }))
);

const HERO_HEADLINE_WORDS = [
  'Modern',
  'digital',
  'technology',
  'for',
  'Africa'
];

const TOUR_TABS = [
  {
    id: 'akaunting',
    label: 'Aza Akaunting',
    title: 'Cloud accounting built for Tanzania',
    description:
      'Simplify invoicing, VAT workflows, expense tracking, and real-time financial reporting for your business.',
    points: ['Invoicing & client statements', 'VAT & tax compliance', 'Multi-user audit ledgers'],
    image: 'assert/banner/aza_banner_akaunting.jpg',
    href: 'https://www.azakaunting.com',
    cta: 'Open Aza Akaunting',
    external: true
  },
  {
    id: 'azapos',
    label: 'AZA POS',
    title: 'Offline point-of-sale for retail shops',
    description:
      'Process fast sales offline on Android with inventory control, printed receipts, debtors tracking, and daily reports.',
    points: ['Works reliably offline', 'Stock & debtors management', 'Instant sales & profit summaries'],
    image: 'assert/banner/Data_Analytics_vs_Data_Science1900x930.jpg',
    href: 'https://play.google.com/store/apps/details?id=com.azapos.app&hl=en',
    cta: 'Get AZA POS on Google Play',
    external: true
  },
  {
    id: 'fastnetstays',
    label: 'Fastnetstays',
    title: 'Verified accommodation across East Africa',
    description:
      'Connecting travelers with verified hotels, boutique lodges, and short stays throughout Tanzania and East Africa.',
    points: ['Verified hotels & lodges', 'Direct booking discovery', 'Regional East Africa coverage'],
    image: 'assert/banner/fastnetbooking.png',
    href: 'https://www.fastnetstays.com',
    cta: 'Visit Fastnetstays',
    external: true
  },
  {
    id: 'services',
    label: 'Core Services',
    title: 'Websites, school systems, IT gear & networks',
    description:
      'Complete technology services for companies and institutions: cybersecurity & IT support, IT equipment supply, websites, school systems, and LAN/Wi-Fi infrastructure.',
    points: [
      'Cybersecurity, IT maintenance & support',
      'IT equipment, laptops, printers & servers',
      'Websites, school systems & network installation'
    ],
    image: 'assert/banner/banner3.webp',
    href: 'services.html',
    cta: 'Explore All Services',
    external: false
  }
];

export function HeroSection() {
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [activeTourId, setActiveTourId] = useState('akaunting');
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    if (reducedMotion || saveData) return undefined;

    // Defer heavy 3D WebGL bundle until after initial hero text paints
    let idleId = null;
    let timerId = null;
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => setMount3D(true), { timeout: 350 });
    } else {
      timerId = setTimeout(() => setMount3D(true), 120);
    }
    return () => {
      if (idleId !== null && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (!spotlightOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSpotlightOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spotlightOpen]);

  const activeTour = TOUR_TABS.find((t) => t.id === activeTourId) || TOUR_TABS[0];

  return (
    <section
      id="hero"
      className="l-section l-section--green c-hero"
      data-nav-theme="green"
    >
      {mount3D && (
        <>
          <Suspense fallback={null}>
            <HeroLeftAmbient3D />
          </Suspense>
          <Suspense fallback={null}>
            <AfricaGlobe3D />
          </Suspense>
        </>
      )}

      {/* Foreground Left Hero Content with 3D Perspective Motion */}
      <div className="l-container--lg c-hero__stage">
        <div className="c-hero__body">
          <h1 style={{ perspective: '900px' }}>
            {HERO_HEADLINE_WORDS.map((word, idx) => (
              <React.Fragment key={`${word}-${idx}`}>
                <motion.span
                  style={{
                    display: 'inline-block',
                    transformOrigin: 'bottom center'
                  }}
                  initial={{ opacity: 0, y: 24, rotateX: -32 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + idx * 0.055,
                    ease: PAYSTACK_EASE
                  }}
                >
                  {word}
                </motion.span>
                {idx < HERO_HEADLINE_WORDS.length - 1 ? ' ' : ''}
              </React.Fragment>
            ))}
          </h1>

          <motion.p
            className="u-text-summary"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: PAYSTACK_EASE }}
          >
            Aza Group delivers software platforms, websites, school systems, IT equipment, networks, and cybersecurity across Tanzania.
          </motion.p>

          <motion.div
            className="c-hero__cta-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: PAYSTACK_EASE }}
          >
            <PrimaryButton href="contact.html" size="lg">
              Request a Quote
            </PrimaryButton>

            <CircleArrowLink href="#capabilities">
              or Explore products
            </CircleArrowLink>
          </motion.div>
        </div>
      </div>

      {/* Hero Footer Bar: Trusted Partner Logos + Spotlight Tour Trigger */}
      <div className="l-container--lg">
        <div className="c-hero__footer">
          <div>
            <div className="c-hero__logos-label">Trusted by leading Tanzanian institutions</div>
            <div className="c-hero__logos-row">
              {HERO_PARTNER_LOGOS.map((logo) => (
                <div key={logo.name} className="c-hero__logo-chip" title={logo.name}>
                  <img src={logo.src} alt={logo.name} decoding="async" />
                  <span>{logo.name}</span>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            className="c-hero__video-summary"
            onClick={() => setSpotlightOpen(true)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: PAYSTACK_EASE }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setSpotlightOpen(true);
            }}
          >
            <span className="c-hero__video-text">
              See how Aza Group powers businesses across Tanzania
            </span>
            <button
              type="button"
              className="c-play-btn"
              aria-label="Open Aza Group Platform Tour"
            >
              <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Framer Motion Interactive Tabbed Spotlight Modal */}
      <AnimatePresence>
        {spotlightOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSpotlightOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(1, 27, 51, 0.78)',
              zIndex: 200,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 20
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Aza Group platform tour"
              initial={{ scale: 0.88, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 840,
                backgroundColor: '#FFFFFF',
                borderRadius: 10,
                overflow: 'hidden',
                boxShadow: '0 24px 60px rgba(0,0,0,0.4)'
              }}
            >
              <div
                style={{
                  backgroundColor: '#011B33',
                  color: '#FFFFFF',
                  padding: '20px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 16
                }}
              >
                <div style={{ fontSize: '2.0rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                  Built in Dar es Salaam for East Africa
                </div>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen(false)}
                  aria-label="Close modal"
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 0,
                    color: '#FFFFFF',
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Tab Switcher */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 8,
                  padding: '14px 26px',
                  borderBottom: '1px solid #F0F2F3',
                  backgroundColor: '#F9FBFC'
                }}
              >
                {TOUR_TABS.map((tab) => {
                  const isActive = tab.id === activeTourId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTourId(tab.id)}
                      style={{
                        border: 0,
                        borderRadius: 5,
                        padding: '8px 14px',
                        fontSize: '1.4rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        backgroundColor: isActive ? '#3BB75E' : '#FFFFFF',
                        color: isActive ? '#FFFFFF' : '#011B33',
                        boxShadow: isActive ? 'none' : 'inset 0 0 0 1px #E5ECEF',
                        transition: 'background-color 0.2s ease, color 0.2s ease'
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTour.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: PAYSTACK_EASE }}
                  style={{
                    padding: 28,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: 24,
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <img
                      src={activeTour.image}
                      alt={activeTour.label}
                      style={{
                        width: '100%',
                        height: 210,
                        objectFit: 'cover',
                        borderRadius: 6,
                        border: '1px solid #F0F2F3'
                      }}
                    />
                  </div>

                  <div>
                    <h3 style={{ fontSize: '2.4rem', marginBottom: 10 }}>{activeTour.title}</h3>
                    <p style={{ fontSize: '1.5rem', color: 'var(--slate-muted)', marginBottom: 16 }}>
                      {activeTour.description}
                    </p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
                      {activeTour.points.map((pt) => (
                        <li key={pt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '1.4rem', fontWeight: 500 }}>
                          <Check size={15} color="#3BB75E" strokeWidth={2.75} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <CircleArrowLink href={activeTour.href} external={activeTour.external}>
                      {activeTour.cta}
                    </CircleArrowLink>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
