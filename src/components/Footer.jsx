import React from 'react';
import { COMPANY } from '../data/azaData';
import { CookieBanner, openCookiePreferences } from './CookieBanner';

export function Footer({ activePage = 'home' }) {
  const homePrefix = activePage === 'home' ? '' : 'index.html';

  return (
    <footer id="footer" className="c-footer">
      <div className="l-container--lg">
        {/* Top 4-Column Links Row (Paystack Exact Layout) */}
        <div className="c-footer__row">
          <div>
            <div className="c-footer__group">
              <h4 className="c-footer__header">Why Aza Group</h4>
              <ul className="c-footer__list">
                <li><a href={`${homePrefix}#who-we-are`} className="c-footer__link">Why Choose Aza Group</a></li>
                <li><a href={`${homePrefix}#capabilities`} className="c-footer__link">How We Deliver</a></li>
              </ul>

              <div className="c-footer__sublabel">By Organization</div>
              <ul className="c-footer__list">
                <li><a href={`${homePrefix}#segments`} className="c-footer__link">Growing Businesses</a></li>
                <li><a href={`${homePrefix}#segments`} className="c-footer__link">Schools &amp; Institutions</a></li>
                <li><a href={`${homePrefix}#segments`} className="c-footer__link">Hospitality &amp; Travel</a></li>
              </ul>
            </div>
          </div>

          <div>
            <div className="c-footer__group">
              <h4 className="c-footer__header">Products</h4>
              <ul className="c-footer__list">
                <li>
                  <a href="https://www.azakaunting.com" target="_blank" rel="noopener noreferrer" className="c-footer__link">
                    Aza Akaunting
                  </a>
                </li>
                <li>
                  <a href="https://play.google.com/store/apps/details?id=com.azapos.app&hl=en" target="_blank" rel="noopener noreferrer" className="c-footer__link">
                    AZA POS
                  </a>
                </li>
                <li>
                  <a href="https://www.fastnetstays.com" target="_blank" rel="noopener noreferrer" className="c-footer__link">
                    Fastnetstays
                  </a>
                </li>
                <li>
                  <a href={`${homePrefix}#upcoming`} className="c-footer__link">
                    Aza School <span className="c-badge-soon">Coming soon</span>
                  </a>
                </li>
                <li>
                  <a href={`${homePrefix}#upcoming`} className="c-footer__link">
                    Aza Pay <span className="c-badge-soon">Coming soon</span>
                  </a>
                </li>
                <li>
                  <a href={`${homePrefix}#upcoming`} className="c-footer__link">
                    Aza Hosting <span className="c-badge-soon">Coming soon</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <div className="c-footer__group">
              <h4 className="c-footer__header">Services</h4>
              <ul className="c-footer__list">
                <li><a href="services.html#cybersecurity" className="c-footer__link">Cybersecurity &amp; IT Support</a></li>
                <li><a href="services.html#equipment" className="c-footer__link">IT Equipment Supply</a></li>
                <li><a href="services.html#websites" className="c-footer__link">Website Development</a></li>
                <li><a href="services.html#school-systems" className="c-footer__link">School &amp; Institutional Systems</a></li>
                <li><a href="services.html#networking" className="c-footer__link">Network Infrastructure</a></li>
              </ul>
            </div>
          </div>

          <div>
            <div className="c-footer__group">
              <h4 className="c-footer__header">Company</h4>
              <ul className="c-footer__list">
                <li><a href={`${homePrefix}#who-we-are`} className="c-footer__link">About Us</a></li>
                <li><a href={`${homePrefix}#partners`} className="c-footer__link">Partners &amp; Clients</a></li>
                <li><a href="services.html" className="c-footer__link">Enterprise Solutions</a></li>
                <li><a href="contact.html" className="c-footer__link">Contact Us</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Contact & Offices Grid (Paystack Exact Divider + 2fr Right Grid) */}
        <div className="c-footer__row c-footer__row--bottom">
          <div>
            <h4 className="c-footer__header">Contact</h4>
            <a href={`mailto:${COMPANY.email}`} className="c-footer__email">
              {COMPANY.email}
            </a>
            <div style={{ marginBottom: 18 }}>
              <a href={`tel:${COMPANY.phoneRaw}`} className="c-footer__email" style={{ marginBottom: 0 }}>
                {COMPANY.phone}
              </a>
            </div>
            <p style={{ fontSize: '1.35rem', color: 'var(--slate-soft)', maxWidth: 260 }}>
              {COMPANY.tagline}
            </p>
          </div>

          <div className="c-footer__locations">
            <div>
              <h5 className="c-footer__office-title">Dar es Salaam HQ</h5>
              <p className="c-footer__office-text">
                {COMPANY.addressLine1}
                <br />
                {COMPANY.addressLine2}
              </p>
            </div>

            <div>
              <h5 className="c-footer__office-title">Platforms</h5>
              <p className="c-footer__office-text">
                <a href="https://www.azakaunting.com" target="_blank" rel="noopener noreferrer" className="c-footer__link">
                  azakaunting.com
                </a>
                <br />
                <a href="https://www.fastnetstays.com" target="_blank" rel="noopener noreferrer" className="c-footer__link">
                  fastnetstays.com
                </a>
              </p>
            </div>

            <div>
              <h5 className="c-footer__office-title">Service Coverage</h5>
              <p className="c-footer__office-text">
                Tanzania &amp; East Africa
                <br />
                Enterprise &amp; Public Sector
              </p>
            </div>
          </div>
        </div>

        <div className="c-footer__copyright">
          <span>&copy; 2026 {COMPANY.name}. All rights reserved.</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="c-footer__cookie-btn"
            >
              Cookie Settings
            </button>
            <span>Dar es Salaam, United Republic of Tanzania</span>
          </div>
        </div>
      </div>

      <CookieBanner />
    </footer>
  );
}
