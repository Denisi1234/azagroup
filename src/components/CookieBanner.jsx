import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cookie, X } from 'lucide-react';
import { PAYSTACK_EASE, PrimaryButton } from './PaystackPrimitives';

const STORAGE_KEY = 'aza_cookie_consent';

function readStoredConsent() {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveConsent(choice) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ choice, updatedAt: new Date().toISOString() })
    );
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent('aza:open-cookie-settings'));
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = readStoredConsent();
    let timerId = null;
    if (!existing) {
      timerId = setTimeout(() => setVisible(true), 650);
    }

    const onOpenSettings = () => setVisible(true);
    window.addEventListener('aza:open-cookie-settings', onOpenSettings);

    return () => {
      if (timerId) clearTimeout(timerId);
      window.removeEventListener('aza:open-cookie-settings', onOpenSettings);
    };
  }, []);

  const handleSelect = (choice) => {
    saveConsent(choice);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          className="c-cookie-banner"
          role="dialog"
          aria-label="Cookie preferences"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.97 }}
          transition={{ duration: 0.35, ease: PAYSTACK_EASE }}
        >
          <div className="c-cookie-banner__head">
            <div className="c-cookie-banner__title-wrap">
              <span className="c-cookie-banner__icon" aria-hidden="true">
                <Cookie size={17} />
              </span>
              <div className="c-cookie-banner__title">Cookie preferences</div>
            </div>
            <button
              type="button"
              className="c-cookie-banner__close"
              aria-label="Dismiss with essential cookies only"
              onClick={() => handleSelect('essential')}
            >
              <X size={16} />
            </button>
          </div>

          <p className="c-cookie-banner__text">
            We use essential cookies to keep this site reliable and remember your preferences.
          </p>

          <div className="c-cookie-banner__actions">
            <PrimaryButton size="sm" onClick={() => handleSelect('all')}>
              Accept All
            </PrimaryButton>
            <button
              type="button"
              className="c-button c-button--outline-navy c-button--sm"
              onClick={() => handleSelect('essential')}
            >
              Essential Only
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
