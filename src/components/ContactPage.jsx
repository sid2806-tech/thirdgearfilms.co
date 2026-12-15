import { useEffect, useState } from 'react';
import { Check, ChevronDown, Copy, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND, FAQ_ITEMS, SERVICES } from '../data/siteData';
import { BlurHeading } from './BlurHeading';
import { SpringButton } from './SpringButton';

export function ContactPage({ preselectedService }) {
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: preselectedService || 'Production Shoot',
    dateCity: '',
    brief: '',
  });

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.phoneRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const buildWhatsAppLink = () => {
    const text = [
      `Hi Third Gear Films (thirdgearfilms.co), I want to book a shoot:`,
      `• Name: ${form.name || 'Not specified'}`,
      `• Phone: ${form.phone || 'Not specified'}`,
      `• Service: ${form.service}`,
      `• Date / City: ${form.dateCity || 'Flexible'}`,
      `• Brief: ${form.brief || 'Looking for production availability and quote.'}`,
    ].join('\n');
    return `https://wa.me/91${BRAND.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-view-enter">
      <section className="subpage-hero" style={{ paddingBottom: '3rem' }}>
        <div className="container">
          <BlurHeading as="h1" className="s-96" immediate>
            Let&apos;s talk
          </BlurHeading>
          <p className="hero-subtitle">
            Direct booking desk for commercial ads, reels, photoshoots, weddings &amp; pre-weddings —{' '}
            <strong style={{ color: 'var(--amber)' }}>{BRAND.phoneDisplay}</strong>
          </p>
        </div>
      </section>

      <section className="section-space" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card">
              <h2 className="s-46">
                Connect with <span style={{ color: 'var(--purple-light)' }}>thirdgearfilms.co</span>
              </h2>
              <p style={{ color: 'var(--text-light)', marginTop: '1.2rem' }}>
                Reach our production team directly by call or WhatsApp, or send your brief for a
                24-hour proposal.
              </p>

              <div className="contact-method-list">
                <a href={BRAND.telHref} className="contact-method-item">
                  <div className="contact-icon-box">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>Direct Call</div>
                    <div style={{ fontSize: '1.85rem', fontWeight: 700 }}>{BRAND.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-item"
                >
                  <div
                    className="contact-icon-box"
                    style={{ background: 'rgba(255, 184, 89, 0.16)', color: 'var(--amber)' }}
                  >
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
                      WhatsApp Studio Desk
                    </div>
                    <div style={{ fontSize: '1.65rem', fontWeight: 700 }}>
                      Chat on +91 {BRAND.phoneRaw}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="contact-method-item"
                  style={{ width: '100%', textAlign: 'left', cursor: 'pointer', color: 'inherit' }}
                >
                  <div className="contact-icon-box">
                    {copied ? <Check size={20} /> : <Copy size={20} />}
                  </div>
                  <div>
                    <div style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
                      {copied ? 'Copied to clipboard!' : 'Tap to copy contact number'}
                    </div>
                    <div style={{ fontSize: '1.65rem', fontWeight: 700 }}>{BRAND.phoneRaw}</div>
                  </div>
                </button>

                <div className="contact-method-item">
                  <div className="contact-icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>
                      Email &amp; Coverage
                    </div>
                    <div style={{ fontSize: '1.55rem', fontWeight: 600 }}>{BRAND.email}</div>
                    <div
                      style={{
                        fontSize: '1.3rem',
                        color: 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginTop: '0.3rem',
                      }}
                    >
                      <MapPin size={13} /> {BRAND.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-card">
              {submitted ? (
                <div>
                  <h3 className="s-46" style={{ marginBottom: '1.2rem' }}>
                    Brief logged for {form.service}
                  </h3>
                  <p style={{ color: 'var(--text-light)', marginBottom: '2.4rem' }}>
                    Thanks{form.name ? `, ${form.name}` : ''}! Send this brief directly to WhatsApp
                    (+91 {BRAND.phoneRaw}) or call now to lock shoot dates.
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem' }}>
                    <SpringButton
                      variant="orange"
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Send Brief on WhatsApp
                    </SpringButton>
                    <SpringButton variant="empty" href={BRAND.telHref}>
                      Call {BRAND.phoneRaw}
                    </SpringButton>
                    <button
                      type="button"
                      className="filter-pill"
                      onClick={() => setSubmitted(false)}
                    >
                      Edit Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleSubmit}>
                  <div className="form-field">
                    <label htmlFor="booking-name">Your Name</label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder="Your Name / Brand"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-phone">Phone / WhatsApp Number</label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-service">Shoot Category</label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.slug}>
                          {s.slug}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="booking-date">Target Date &amp; City</label>
                    <input
                      id="booking-date"
                      type="text"
                      placeholder="e.g. Jan 2027 • Mumbai"
                      value={form.dateCity}
                      onChange={(e) => setForm({ ...form, dateCity: e.target.value })}
                    />
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="booking-brief">Project Brief</label>
                    <textarea
                      id="booking-brief"
                      rows={4}
                      placeholder="Tell us about your advertisement, reels count, photoshoot, wedding or pre-wedding schedule..."
                      value={form.brief}
                      onChange={(e) => setForm({ ...form, brief: e.target.value })}
                    />
                  </div>

                  <div
                    className="form-field--full"
                    style={{ display: 'flex', flexWrap: 'wrap', gap: '1.2rem', marginTop: '0.6rem' }}
                  >
                    <SpringButton type="submit" variant="purple">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem' }}>
                        <Send size={15} />
                        Request Proposal
                      </span>
                    </SpringButton>

                    <SpringButton
                      variant="orange"
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Quick WhatsApp
                    </SpringButton>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="faq-list" aria-label="Frequently Asked Questions">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        color: 'var(--amber)',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
