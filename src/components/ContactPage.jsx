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
      <section className="subpage-hero" style={{ paddingBottom: '2.8rem' }}>
        <div className="container">
          <span className="eyebrow-pill">
            <span className="live-dot" />
            BOOKING DESK
          </span>
          <BlurHeading as="h1" className="wx-display-xl" immediate>
            <span>LET&apos;S </span>
            <em className="serif-italic">talk shoot</em>
          </BlurHeading>
          <p className="wx-hero-sub" style={{ marginLeft: 0, textAlign: 'left' }}>
            Direct booking desk for commercial ads, reels, photoshoots, weddings &amp; pre-weddings
            — <strong>{BRAND.phoneDisplay}</strong>
          </p>
        </div>
      </section>

      <section className="wx-section" style={{ paddingTop: '1.6rem' }}>
        <div className="container">
          <div className="contact-grid">
            <div className="contact-card contact-card--dark">
              <span className="eyebrow-tag eyebrow-tag--mint">DIRECT ACCESS</span>
              <h2 className="wx-display-md" style={{ marginTop: '0.6rem' }}>
                Connect with <em className="serif-italic">{BRAND.domain}</em>
              </h2>
              <p className="contact-card-lead">
                Reach our production team directly by call or WhatsApp, or send your brief for a
                24-hour proposal.
              </p>

              <div className="contact-method-list">
                <a href={BRAND.telHref} className="contact-method-item">
                  <div className="contact-icon-box">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="contact-method-label">Direct Call</div>
                    <div className="contact-method-val">{BRAND.phoneDisplay}</div>
                  </div>
                </a>

                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-method-item"
                >
                  <div className="contact-icon-box contact-icon-box--orange">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="contact-method-label">WhatsApp Studio Desk</div>
                    <div className="contact-method-val">Chat on +91 {BRAND.phoneRaw}</div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyNumber}
                  className="contact-method-item contact-method-btn"
                >
                  <div className="contact-icon-box">
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                  </div>
                  <div>
                    <div className="contact-method-label">
                      {copied ? 'Copied to clipboard!' : 'Tap to copy number'}
                    </div>
                    <div className="contact-method-val">{BRAND.phoneRaw}</div>
                  </div>
                </button>

                <div className="contact-method-item">
                  <div className="contact-icon-box">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="contact-method-label">Email &amp; Coverage</div>
                    <div className="contact-method-val">{BRAND.email}</div>
                    <div className="contact-method-sub">
                      <MapPin size={13} /> {BRAND.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-card">
              {submitted ? (
                <div>
                  <span className="eyebrow-tag">BRIEF READY</span>
                  <h3 className="wx-display-md" style={{ margin: '0.8rem 0 1.2rem' }}>
                    Brief logged for <em className="serif-italic">{form.service}</em>
                  </h3>
                  <p style={{ color: 'var(--gray-green)', marginBottom: '2.4rem' }}>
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
                    <SpringButton variant="dark" href={BRAND.telHref}>
                      Call {BRAND.phoneRaw}
                    </SpringButton>
                    <button
                      type="button"
                      className="cap-link-btn"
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
                    <SpringButton type="submit" variant="mint">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.7rem' }}>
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

          <div className="wx-faq-list" style={{ marginTop: '5.2rem' }} aria-label="Frequently Asked Questions">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="wx-faq-item">
                  <button
                    type="button"
                    className="wx-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && <div className="wx-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
