import React, { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { COMPANY } from '../data/azaData';
import { PAYSTACK_EASE, PrimaryButton } from '../components/PaystackPrimitives';

const SERVICE_OPTIONS = [
  'Aza Akaunting',
  'AZA POS',
  'Fastnetstays',
  'Aza School',
  'Aza Pay',
  'Aza Hosting',
  'Cybersecurity & IT Support',
  'IT Equipment Supply',
  'Website Development',
  'School & Institutional Management Systems',
  'Network Infrastructure & Installation',
  'Other / Not sure yet'
];

const QUERY_MAP = {
  cybersecurity: 'Cybersecurity & IT Support',
  equipment: 'IT Equipment Supply',
  websites: 'Website Development',
  'school-systems': 'School & Institutional Management Systems',
  networking: 'Network Infrastructure & Installation'
};

export function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    kind: 'quote',
    service: '',
    message: '',
    website: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ text: '', isError: false });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramService = params.get('service') || '';
    const mapped = QUERY_MAP[paramService] || (SERVICE_OPTIONS.includes(paramService) ? paramService : '');
    if (mapped) {
      setFormState((prev) => ({ ...prev, service: mapped }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setStatus({ text: 'Sending your enquiry…', isError: false });

    try {
      const body = new URLSearchParams();
      Object.entries(formState).forEach(([k, v]) => body.append(k, v));

      const response = await fetch('send-enquiry.php', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body
      });
      const result = await response.json();
      const sent = response.ok && result.ok === true;
      setStatus({ text: result.message, isError: !sent });
      if (sent) {
        setFormState({
          name: '',
          email: '',
          company: '',
          phone: '',
          kind: 'quote',
          service: '',
          message: '',
          website: ''
        });
      }
    } catch {
      setStatus({
        text: `We could not confirm delivery. Please email ${COMPANY.email} or call ${COMPANY.phone}.`,
        isError: true
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="aza-app">
        <Navbar activePage="contact" defaultNavTheme="green" />

        <main>
          <section className="l-section l-section--green c-page-hero" data-nav-theme="green">
            <div className="l-container--lg">
              <div style={{ maxWidth: 660 }}>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: PAYSTACK_EASE }}
                >
                  Let’s build something reliable together.
                </motion.h1>
                <motion.p
                  className="u-text-summary"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.12, ease: PAYSTACK_EASE }}
                >
                  Tell us what you are working on. Our engineering and enterprise team in Dar es Salaam is ready to help scope your project or provide a quote.
                </motion.p>
              </div>
            </div>
          </section>

          <section
            className="l-section l-section--white l-section--pad-top l-section--pad-bottom"
            style={{ paddingTop: 72, paddingBottom: 110 }}
            data-nav-theme="white"
          >
            <div className="l-container--lg">
              <div className="c-contact-layout">
                <motion.div
                  className="c-contact-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: PAYSTACK_EASE }}
                >
                  <h2 style={{ fontSize: '2.8rem', marginBottom: 8 }}>Request a Quote</h2>
                  <p style={{ color: 'var(--slate-muted)', marginBottom: 28 }}>
                    Fields marked * are required. Enquiries go directly to our team at {COMPANY.email}.
                  </p>

                  <form id="quoteForm" action="send-enquiry.php" method="post" onSubmit={handleSubmit}>
                    <div className="c-form-grid">
                      <div className="c-field">
                        <label htmlFor="enquiry-name">Full Name *</label>
                        <input
                          id="enquiry-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={100}
                          placeholder="Your name"
                          value={formState.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="c-field">
                        <label htmlFor="enquiry-email">Email Address *</label>
                        <input
                          id="enquiry-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          maxLength={254}
                          placeholder="name@company.com"
                          value={formState.email}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="c-field">
                        <label htmlFor="enquiry-company">Company or Organisation</label>
                        <input
                          id="enquiry-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          maxLength={120}
                          placeholder="Organisation"
                          value={formState.company}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="c-field">
                        <label htmlFor="enquiry-phone">Phone Number</label>
                        <input
                          id="enquiry-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          maxLength={32}
                          placeholder="0624 XXX XXX"
                          value={formState.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="c-field">
                        <label htmlFor="enquiry-kind">Enquiry Type *</label>
                        <select
                          id="enquiry-kind"
                          name="kind"
                          value={formState.kind}
                          onChange={handleChange}
                          required
                        >
                          <option value="quote">Request a quote</option>
                          <option value="general">General enquiry</option>
                        </select>
                      </div>

                      <div className="c-field">
                        <label htmlFor="enquiry-service">Product or Service *</label>
                        <select
                          id="enquiry-service"
                          name="service"
                          value={formState.service}
                          onChange={handleChange}
                          required
                        >
                          <option value="">Select a service</option>
                          {SERVICE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="c-field c-form-full">
                        <label htmlFor="enquiry-message">Message or Scope *</label>
                        <textarea
                          id="enquiry-message"
                          name="message"
                          rows={5}
                          maxLength={3000}
                          placeholder="Describe what you need, your requirements, or your timeline..."
                          value={formState.message}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    {/* Honeypot anti-spam */}
                    <div hidden>
                      <label htmlFor="enquiry-website">Leave this field empty</label>
                      <input
                        id="enquiry-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formState.website}
                        onChange={handleChange}
                      />
                    </div>

                    <div style={{ marginTop: 24 }}>
                      <PrimaryButton type="submit" size="lg" disabled={submitting}>
                        {submitting ? 'Sending…' : 'Send Enquiry'}
                      </PrimaryButton>
                    </div>

                    {status.text && (
                      <p
                        id="quoteStatus"
                        role="status"
                        aria-live="polite"
                        style={{
                          marginTop: 16,
                          fontSize: '1.45rem',
                          fontWeight: 500,
                          color: status.isError ? '#B91C1C' : '#268742'
                        }}
                      >
                        {status.text}
                      </p>
                    )}
                  </form>
                </motion.div>

                {/* Right Direct Contact Sidebar */}
                <motion.aside
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: PAYSTACK_EASE }}
                  style={{
                    backgroundColor: '#EAF6FC',
                    borderRadius: 8,
                    padding: 30,
                    border: '1px solid #D5ECF8'
                  }}
                >
                  <h3 style={{ fontSize: '2.2rem', marginBottom: 16 }}>Direct Contact</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <MapPin size={20} color="#0BA4DB" style={{ flexShrink: 0, marginTop: 3 }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>Headquarters</div>
                        <div style={{ fontSize: '1.45rem', color: 'var(--slate-muted)' }}>
                          {COMPANY.addressLine1}
                          <br />
                          {COMPANY.addressLine2}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <Mail size={20} color="#0BA4DB" style={{ flexShrink: 0, marginTop: 3 }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>Email</div>
                        <a href={`mailto:${COMPANY.email}`} className="c-footer__email" style={{ marginBottom: 0 }}>
                          {COMPANY.email}
                        </a>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                      <Phone size={20} color="#0BA4DB" style={{ flexShrink: 0, marginTop: 3 }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>Phone</div>
                        <a href={`tel:${COMPANY.phoneRaw}`} className="c-footer__email" style={{ marginBottom: 0 }}>
                          {COMPANY.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </div>
            </div>
          </section>
        </main>

        <Footer activePage="contact" />
      </div>
    </MotionConfig>
  );
}
