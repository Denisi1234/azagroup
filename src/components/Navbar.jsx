import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import {
  ChevronDown,
  Cpu,
  Globe,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  Store,
  X
} from 'lucide-react';
import { COMPANY } from '../data/azaData';
import { PAYSTACK_EASE, PrimaryButton } from './PaystackPrimitives';

const NAV_DROPDOWN_MOTION = {
  initial: { opacity: 0, y: 10, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 8, scale: 0.985 },
  transition: { duration: 0.24, ease: PAYSTACK_EASE }
};

export function Navbar({ activePage = 'home', defaultNavTheme = 'green' }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navTheme, setNavTheme] = useState(defaultNavTheme);

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', () => {
    const sections = document.querySelectorAll('[data-nav-theme]');
    let detected = defaultNavTheme;
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 75 && rect.bottom > 75) {
        detected = section.getAttribute('data-nav-theme') || defaultNavTheme;
      }
    });
    setNavTheme(detected);
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const homePrefix = activePage === 'home' ? '' : 'index.html';

  return (
    <header className="c-site-header">
      {/* Main Navigation Bar */}
      <nav className={`c-nav c-nav--${navTheme}`} aria-label="Main navigation">
        <div className="c-nav__left">
          <a href="index.html" className="c-nav__logo" aria-label="Aza Group Home">
            <img
              src="assert/banner/aza_logo_hero.png"
              alt="Aza Group"
              width={30}
              height={30}
              style={{ height: 30, width: 30, objectFit: 'contain' }}
            />
            <span className="c-nav__logo-text">aza group</span>
          </a>

          <ul className="c-nav__items">
            {/* Mega Menu 1: Why Aza Group */}
            <li
              className="c-nav__item"
              onMouseEnter={() => setOpenMenu('why')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="c-nav__link"
                aria-expanded={openMenu === 'why'}
                onClick={() => setOpenMenu(openMenu === 'why' ? null : 'why')}
              >
                <span>Why Aza Group</span>
                <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {openMenu === 'why' && (
                  <motion.div
                    className="c-dropdown c-dropdown--two-sides"
                    {...NAV_DROPDOWN_MOTION}
                  >
                    <div className="c-dropdown__primary">
                      <a
                        href={`${homePrefix}#who-we-are`}
                        className="c-dropdown__feature-item"
                        onClick={() => setOpenMenu(null)}
                      >
                        <div className="c-dropdown__icon-circle">
                          <Sparkles size={20} />
                        </div>
                        <div>
                          <div className="c-dropdown__feature-title">Why Choose Aza Group</div>
                          <div className="c-dropdown__feature-desc">
                            Practical software and IT infrastructure built for Tanzania
                          </div>
                        </div>
                      </a>

                      <a
                        href={`${homePrefix}#capabilities`}
                        className="c-dropdown__feature-item"
                        onClick={() => setOpenMenu(null)}
                      >
                        <div className="c-dropdown__icon-circle">
                          <Layers size={20} />
                        </div>
                        <div>
                          <div className="c-dropdown__feature-title">Integrated Platforms</div>
                          <div className="c-dropdown__feature-desc">
                            From Aza Akaunting to Fastnetstays and custom enterprise systems
                          </div>
                        </div>
                      </a>

                      <a
                        href="contact.html"
                        className="c-dropdown__feature-item"
                        onClick={() => setOpenMenu(null)}
                      >
                        <div className="c-dropdown__icon-circle">
                          <ShieldCheck size={20} />
                        </div>
                        <div>
                          <div className="c-dropdown__feature-title">Enterprise Consultation</div>
                          <div className="c-dropdown__feature-desc">
                            Scope your software, analytics, or network project with our engineers
                          </div>
                        </div>
                      </a>
                    </div>

                    <div className="c-dropdown__secondary">
                      <div>
                        <div className="c-dropdown__group-title">Your Organization</div>
                        <div className="c-dropdown__sublist">
                          <a href={`${homePrefix}#segments`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Growing Businesses</a>
                          <a href={`${homePrefix}#segments`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Schools &amp; Institutions</a>
                          <a href={`${homePrefix}#segments`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Hospitality &amp; Travel</a>
                        </div>
                      </div>
                      <div>
                        <div className="c-dropdown__group-title">Our Products</div>
                        <div className="c-dropdown__sublist">
                          <a href="https://www.azakaunting.com" target="_blank" rel="noopener noreferrer" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Aza Akaunting</a>
                          <a href="https://play.google.com/store/apps/details?id=com.azapos.app&hl=en" target="_blank" rel="noopener noreferrer" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>AZA POS</a>
                          <a href="https://www.fastnetstays.com" target="_blank" rel="noopener noreferrer" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Fastnetstays</a>
                          <a href={`${homePrefix}#upcoming`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Aza School <span className="c-badge-soon">Soon</span></a>
                          <a href={`${homePrefix}#upcoming`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Aza Pay <span className="c-badge-soon">Soon</span></a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            {/* Direct Link: Partners */}
            <li className="c-nav__item">
              <a href={`${homePrefix}#partners`} className="c-nav__link">
                Partners
              </a>
            </li>

            {/* Direct Link: Services */}
            <li className="c-nav__item">
              <a
                href="services.html"
                className="c-nav__link"
                aria-current={activePage === 'services' ? 'page' : undefined}
              >
                Services
              </a>
            </li>

            {/* Mega Menu 2: Products */}
            <li
              className="c-nav__item"
              onMouseEnter={() => setOpenMenu('products')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                className="c-nav__link"
                aria-expanded={openMenu === 'products'}
                onClick={() => setOpenMenu(openMenu === 'products' ? null : 'products')}
              >
                <span>Products</span>
                <ChevronDown size={14} />
              </button>

              <AnimatePresence>
                {openMenu === 'products' && (
                  <motion.div
                    className="c-dropdown c-dropdown--two-sides"
                    {...NAV_DROPDOWN_MOTION}
                  >
                    <div className="c-dropdown__primary">
                      <a
                        href="https://www.azakaunting.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="c-dropdown__feature-item"
                      >
                        <div className="c-dropdown__icon-circle">
                          <Cpu size={20} />
                        </div>
                        <div>
                          <div className="c-dropdown__feature-title">Aza Akaunting</div>
                          <div className="c-dropdown__feature-desc">
                            Bookkeeping, VAT compliance, and financial reporting for Tanzania
                          </div>
                        </div>
                      </a>

                      <a
                        href="https://play.google.com/store/apps/details?id=com.azapos.app&hl=en"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="c-dropdown__feature-item"
                      >
                        <div className="c-dropdown__icon-circle">
                          <Store size={20} />
                        </div>
                        <div>
                          <div className="c-dropdown__feature-title">AZA POS</div>
                          <div className="c-dropdown__feature-desc">
                            Offline POS for shops: fast sales, inventory, receipts &amp; reports
                          </div>
                        </div>
                      </a>

                      <a
                        href="https://www.fastnetstays.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="c-dropdown__feature-item"
                      >
                        <div className="c-dropdown__icon-circle">
                          <Globe size={20} />
                        </div>
                        <div>
                          <div className="c-dropdown__feature-title">Fastnetstays</div>
                          <div className="c-dropdown__feature-desc">
                            Accommodation discovery and hotel bookings across East Africa
                          </div>
                        </div>
                      </a>
                    </div>

                    <div className="c-dropdown__secondary">
                      <div>
                        <div className="c-dropdown__group-title">Upcoming</div>
                        <div className="c-dropdown__sublist">
                          <a href={`${homePrefix}#upcoming`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Aza School <span className="c-badge-soon">Soon</span></a>
                          <a href={`${homePrefix}#upcoming`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Aza Pay <span className="c-badge-soon">Soon</span></a>
                          <a href={`${homePrefix}#upcoming`} className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Aza Hosting <span className="c-badge-soon">Soon</span></a>
                        </div>
                      </div>
                      <div>
                        <div className="c-dropdown__group-title">Services</div>
                        <div className="c-dropdown__sublist">
                          <a href="services.html#cybersecurity" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Cybersecurity &amp; IT Support</a>
                          <a href="services.html#equipment" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>IT Equipment Supply</a>
                          <a href="services.html#websites" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Website Development</a>
                          <a href="services.html#school-systems" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>School Systems</a>
                          <a href="services.html#networking" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Network Infrastructure</a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          </ul>
        </div>

        <div className="c-nav__right">
          {/* Services Dropdown */}
          <div
            className="c-nav__item"
            onMouseEnter={() => setOpenMenu('solutions')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              className="c-nav__link"
              aria-expanded={openMenu === 'solutions'}
              onClick={() => setOpenMenu(openMenu === 'solutions' ? null : 'solutions')}
            >
              <span>Solutions</span>
              <ChevronDown size={14} />
            </button>
            <AnimatePresence>
              {openMenu === 'solutions' && (
                <motion.div className="c-dropdown c-dropdown--sm" {...NAV_DROPDOWN_MOTION}>
                  <div className="c-dropdown__sublist">
                    <a href="services.html#cybersecurity" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Cybersecurity &amp; IT Support</a>
                    <a href="services.html#equipment" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>IT Equipment Supply</a>
                    <a href="services.html#websites" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Website Development</a>
                    <a href="services.html#school-systems" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>School &amp; Institutional Systems</a>
                    <a href="services.html#networking" className="c-dropdown__sublink" onClick={() => setOpenMenu(null)}>Network Infrastructure</a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a href="contact.html" className="c-nav__link">
            Support
          </a>

          <PrimaryButton href="contact.html" size="sm">
            Request a Quote
          </PrimaryButton>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="c-nav__mobile-trigger"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="c-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: PAYSTACK_EASE }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <a href="index.html" className="c-nav__link" style={{ fontSize: '2rem' }} onClick={() => setMobileOpen(false)}>
                Home
              </a>
              <a href="https://www.azakaunting.com" target="_blank" rel="noopener noreferrer" className="c-nav__link" style={{ fontSize: '2rem' }}>
                Aza Akaunting
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.azapos.app&hl=en" target="_blank" rel="noopener noreferrer" className="c-nav__link" style={{ fontSize: '2rem' }}>
                AZA POS
              </a>
              <a href="https://www.fastnetstays.com" target="_blank" rel="noopener noreferrer" className="c-nav__link" style={{ fontSize: '2rem' }}>
                Fastnetstays
              </a>
              <a href={`${homePrefix}#upcoming`} className="c-nav__link" style={{ fontSize: '2rem' }} onClick={() => setMobileOpen(false)}>
                Aza School <span className="c-badge-soon">Coming soon</span>
              </a>
              <a href="services.html" className="c-nav__link" style={{ fontSize: '2rem' }} onClick={() => setMobileOpen(false)}>
                Enterprise Services
              </a>
              <a href={`${homePrefix}#partners`} className="c-nav__link" style={{ fontSize: '2rem' }} onClick={() => setMobileOpen(false)}>
                Partners &amp; Clients
              </a>
              <a href="contact.html" className="c-nav__link" style={{ fontSize: '2rem' }} onClick={() => setMobileOpen(false)}>
                Contact Us
              </a>
            </div>

            <div style={{ borderTop: '1px solid rgba(1,27,51,0.1)', paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <PrimaryButton href="contact.html" size="lg">
                Request a Quote
              </PrimaryButton>
              <div style={{ fontSize: '1.4rem', color: 'var(--slate-muted)' }}>
                {COMPANY.addressLine1}, {COMPANY.addressLine2}
              </div>
              <a href={`mailto:${COMPANY.email}`} style={{ fontSize: '1.45rem', color: 'var(--cyan-accent)', fontWeight: 500 }}>
                {COMPANY.email} &bull; {COMPANY.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
