import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { PageHero } from '../components/PageSections';
import { VERIFIED_CONTACT } from '../data/ecosystemData';
import '../styles/pages.css';
import '../components/JoinContactSection.css';

const ENQUIRY_TYPES = [
  { id: 'general', label: 'General Enquiry' },
  { id: 'partnership', label: 'Partnership Enquiry' },
  { id: 'program', label: 'Program Enquiry' },
  { id: 'campus', label: 'Campus Enquiry' },
];

export default function ContactPage({ navigateTo }) {
  const [enquiryType, setEnquiryType] = useState('general');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', note: '' });

  const endpoint = import.meta.env.VITE_FORM_ENDPOINT || '';

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required.';
    if (!formData.email.trim()) errs.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = 'Valid email is required.';
    if (!formData.message.trim()) errs.message = 'Please enter your message.';
    return errs;
  };

  const activeLabel = ENQUIRY_TYPES.find((t) => t.id === enquiryType)?.label || 'General Enquiry';
  const summaryBody = `Enquiry Type: ${activeLabel}\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject || activeLabel}\n\n${formData.message}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }

    if (endpoint) {
      setSubmitState({ status: 'submitting', note: '' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ enquiryType: activeLabel, ...formData }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSubmitState({ status: 'sent', note: 'Your message was sent to the NeoMinds team.' });
      } catch (err) {
        setSubmitState({
          status: 'error',
          note: `Submission failed (${err.message}). Use the verified direct email or WhatsApp dispatch below.`,
        });
      }
      return;
    }

    setSubmitState({
      status: 'handoff',
      note: 'Your enquiry is validated. Direct server ingestion is not configured in this build—send it directly via email or WhatsApp below.',
    });
  };

  const mailtoUrl = `mailto:${VERIFIED_CONTACT.email}?subject=${encodeURIComponent(
    `[${activeLabel}] ${formData.subject || formData.name}`
  )}&body=${encodeURIComponent(summaryBody)}`;

  const whatsappUrl = `${VERIFIED_CONTACT.whatsappHref}?text=${encodeURIComponent(summaryBody)}`;

  return (
    <div className="nm-page contact-page" id="contact-page">
      <SEOHead
        title="Contact NeoMinds Tech Hub | Enquiries & Partnerships"
        description="Reach NeoMinds Tech Hub for general enquiries, campus chapters, program admissions, and industry partnerships."
        canonicalUrl="/contact"
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Contact' }]}
        title="Connect with the"
        accent="NeoMinds team."
        lead="Reach out for program questions, college chapter partnerships, industry hiring collaborations, or general enquiries."
        navigateTo={navigateTo}
      />

      <section className="nm-section">
        <div className="nm-container">
          <div className="nm-editorial-split">
            {/* Verified Contact Details (No Card Box) */}
            <div className="nm-prose-stack">
              <h2 className="nm-h2">
                Direct <span>channels.</span>
              </h2>
              <p className="nm-body">
                Use any of the verified channels below to reach NeoMinds Tech Hub directly.
              </p>

              <div className="join-contact-direct" style={{ marginTop: '0.5rem' }}>
                <div className="direct-item">
                  <Mail size={16} color="#FF6A00" />
                  <a href={`mailto:${VERIFIED_CONTACT.email}`}>{VERIFIED_CONTACT.email}</a>
                </div>
                <div className="direct-item">
                  <Phone size={16} color="#FF6A00" />
                  <a href={VERIFIED_CONTACT.phoneHref}>{VERIFIED_CONTACT.phoneDisplay}</a>
                </div>
                <div className="direct-item">
                  <MapPin size={16} color="#FF6A00" />
                  <span>{VERIFIED_CONTACT.location}</span>
                </div>
              </div>

              <div className="nm-subnav" style={{ marginTop: '0.75rem' }}>
                {VERIFIED_CONTACT.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="nm-subnav-link"
                  >
                    <span>{s.label}</span>
                    <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </div>

            {/* Clean Enquiry Form */}
            <div className="join-form-card">
              <div className="nm-subnav" style={{ marginTop: 0, marginBottom: '1.25rem' }}>
                {ENQUIRY_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`nm-subnav-link ${enquiryType === t.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setEnquiryType(t.id);
                      setSubmitState({ status: 'idle', note: '' });
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <form className="join-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    className={`form-control ${errors.name ? 'has-error' : ''}`}
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: null });
                    }}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    className={`form-control ${errors.email ? 'has-error' : ''}`}
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: null });
                    }}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">Subject (Optional)</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder={activeLabel}
                    className="form-control"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-msg">Message *</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    className={`form-control ${errors.message ? 'has-error' : ''}`}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: null });
                    }}
                  />
                  {errors.message && <span className="error-msg">{errors.message}</span>}
                </div>

                <button type="submit" className="nm-btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  <span>Prepare {activeLabel}</span>
                </button>

                {submitState.status === 'sent' && (
                  <div style={{ marginTop: '1rem', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(34, 197, 94, 0.4)', background: 'rgba(34, 197, 94, 0.08)', color: '#d1fae5', display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <CheckCircle2 size={18} />
                    <span>{submitState.note}</span>
                  </div>
                )}

                {(submitState.status === 'handoff' || submitState.status === 'error') && (
                  <div style={{ marginTop: '1rem', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 106, 0, 0.45)', background: 'rgba(255, 106, 0, 0.08)' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', color: '#f5f5f5', fontSize: '0.88rem', lineHeight: 1.5 }}>
                      <AlertCircle size={18} color="#FF6A00" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{submitState.note}</span>
                    </div>
                    <div className="nm-actions" style={{ marginTop: '0.85rem' }}>
                      <a href={mailtoUrl} className="nm-btn-primary">
                        <span>Send via Email</span>
                        <ExternalLink size={14} />
                      </a>
                      <a href={whatsappUrl} target="_blank" rel="noreferrer" className="nm-btn-secondary">
                        <span>Send via WhatsApp</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
