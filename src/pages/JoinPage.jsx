import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { PageHero } from '../components/PageSections';
import { VERIFIED_CONTACT, PROGRAM_DETAILS } from '../data/ecosystemData';
import '../styles/pages.css';
import '../components/JoinContactSection.css';

const PATHWAYS = [
  { id: 'student', label: 'Student', orgLabel: 'College / University *', roleLabel: 'Branch & Year of Study *', rolePlaceholder: 'e.g. B.Tech CSE, 3rd Year' },
  { id: 'college', label: 'College / Institution', orgLabel: 'Institution Name *', roleLabel: 'Your Designation *', rolePlaceholder: 'e.g. Head of Department / TPO' },
  { id: 'ambassador', label: 'Campus Ambassador', orgLabel: 'College / University *', roleLabel: 'Branch, Year & Club Role *', rolePlaceholder: 'e.g. 2nd Year CSE, Tech Club Lead' },
  { id: 'mentor', label: 'Industry Mentor', orgLabel: 'Current Company / Org *', roleLabel: 'Engineering Role & Experience *', rolePlaceholder: 'e.g. Senior Backend Engineer, 6 yrs' },
  { id: 'hiring', label: 'Hiring Partner', orgLabel: 'Company Name *', roleLabel: 'Hiring Role / Team *', rolePlaceholder: 'e.g. Engineering Lead / Talent Acquisition' },
];

export default function JoinPage({ navigateTo }) {
  const [selectedPath, setSelectedPath] = useState('student');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    roleDetail: '',
    interest: PROGRAM_DETAILS[0]?.title || 'AI & Automation',
    portfolioOrUrl: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', note: '' }); // idle | submitting | sent | handoff | error

  const activeConfig = PATHWAYS.find((p) => p.id === selectedPath) || PATHWAYS[0];
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT || '';

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) errs.phone = 'Phone number is required.';
    if (!formData.organization.trim()) errs.organization = 'This field is required.';
    if (!formData.roleDetail.trim()) errs.roleDetail = 'Please specify your role or year.';
    return errs;
  };

  const buildSummaryText = () =>
    [
      `NeoMinds Application — ${activeConfig.label}`,
      `Name: ${formData.fullName}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Organization/College: ${formData.organization}`,
      `Role/Year: ${formData.roleDetail}`,
      `Focus Area: ${formData.interest}`,
      formData.portfolioOrUrl ? `Link: ${formData.portfolioOrUrl}` : null,
      formData.message ? `Notes: ${formData.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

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
          body: JSON.stringify({ pathway: activeConfig.label, ...formData }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setSubmitState({ status: 'sent', note: 'Your application was delivered to our team.' });
      } catch (err) {
        setSubmitState({
          status: 'error',
          note: `Submission failed (${err.message}). Please use the direct email or WhatsApp dispatch below.`,
        });
      }
      return;
    }

    // No backend endpoint configured: provide honest verified direct dispatch instead of faking success
    setSubmitState({
      status: 'handoff',
      note: 'Validated application is ready. Direct server ingestion is not configured in this build—send your details directly via email or WhatsApp below.',
    });
  };

  const mailtoUrl = `mailto:${VERIFIED_CONTACT.email}?subject=${encodeURIComponent(
    `[NeoMinds ${activeConfig.label}] ${formData.fullName || 'Application'}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const whatsappUrl = `${VERIFIED_CONTACT.whatsappHref}?text=${encodeURIComponent(buildSummaryText())}`;

  return (
    <div className="nm-page join-page" id="join-page">
      <SEOHead
        title="Join NeoMinds | Students, Colleges, Ambassadors, Mentors & Hiring Partners"
        description="Apply to join NeoMinds Tech Hub as a student, college partner, campus ambassador, industry mentor, or hiring partner."
        canonicalUrl="/join"
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Join NeoMinds' }]}
        title="Join the NeoMinds"
        accent="ecosystem."
        lead="Select your role below to submit your application or partnership request with the relevant details."
        navigateTo={navigateTo}
      />

      <section className="nm-section">
        <div className="nm-container">
          {/* Five Distinct Application Paths */}
          <div className="nm-subnav" style={{ marginTop: 0, marginBottom: '2rem' }} role="tablist" aria-label="Application pathway">
            {PATHWAYS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={selectedPath === p.id}
                className={`nm-subnav-link ${selectedPath === p.id ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedPath(p.id);
                  setErrors({});
                  setSubmitState({ status: 'idle', note: '' });
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="join-container" style={{ maxWidth: '100%', padding: 0 }}>
            <div className="join-info-col">
              <h2 className="nm-h2">
                Pathway: <span>{activeConfig.label}</span>
              </h2>
              <p className="nm-body" style={{ marginTop: '0.85rem' }}>
                {selectedPath === 'student' && 'Join structured engineering tracks, take diagnostic skill benchmarks, and build verified portfolio projects.'}
                {selectedPath === 'college' && 'Establish an official NeoMinds Campus Chapter and bring hands-on build sprints to your students.'}
                {selectedPath === 'ambassador' && 'Lead workshops, hackathons, and student builder squads at your college.'}
                {selectedPath === 'mentor' && 'Guide student builders through architecture reviews, code critiques, and technical office hours.'}
                {selectedPath === 'hiring' && 'Connect with pre-assessed candidates backed by GitHub repositories and deployed projects.'}
              </p>

              <div className="join-contact-direct" style={{ marginTop: '2rem' }}>
                <h3 className="direct-title">Verified Direct Channels</h3>
                <div className="direct-item">
                  <Mail size={15} color="#FF6A00" />
                  <a href={`mailto:${VERIFIED_CONTACT.email}`}>{VERIFIED_CONTACT.email}</a>
                </div>
                <div className="direct-item">
                  <Phone size={15} color="#FF6A00" />
                  <a href={VERIFIED_CONTACT.phoneHref}>{VERIFIED_CONTACT.phoneDisplay}</a>
                </div>
                <div className="direct-item">
                  <MapPin size={15} color="#FF6A00" />
                  <span>{VERIFIED_CONTACT.location}</span>
                </div>
              </div>
            </div>

            <div className="join-form-col">
              <div className="join-form-card">
                <form className="join-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="join-name">Full Name *</label>
                      <input
                        id="join-name"
                        type="text"
                        className={`form-control ${errors.fullName ? 'has-error' : ''}`}
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: null });
                        }}
                      />
                      {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="join-email">Email Address *</label>
                      <input
                        id="join-email"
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
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="join-phone">Phone / WhatsApp *</label>
                      <input
                        id="join-phone"
                        type="tel"
                        className={`form-control ${errors.phone ? 'has-error' : ''}`}
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: null });
                        }}
                      />
                      {errors.phone && <span className="error-msg">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="join-org">{activeConfig.orgLabel}</label>
                      <input
                        id="join-org"
                        type="text"
                        className={`form-control ${errors.organization ? 'has-error' : ''}`}
                        value={formData.organization}
                        onChange={(e) => {
                          setFormData({ ...formData, organization: e.target.value });
                          if (errors.organization) setErrors({ ...errors, organization: null });
                        }}
                      />
                      {errors.organization && <span className="error-msg">{errors.organization}</span>}
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="join-role">{activeConfig.roleLabel}</label>
                      <input
                        id="join-role"
                        type="text"
                        placeholder={activeConfig.rolePlaceholder}
                        className={`form-control ${errors.roleDetail ? 'has-error' : ''}`}
                        value={formData.roleDetail}
                        onChange={(e) => {
                          setFormData({ ...formData, roleDetail: e.target.value });
                          if (errors.roleDetail) setErrors({ ...errors, roleDetail: null });
                        }}
                      />
                      {errors.roleDetail && <span className="error-msg">{errors.roleDetail}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="join-interest">Primary Program / Focus</label>
                      <select
                        id="join-interest"
                        className="form-control"
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      >
                        {PROGRAM_DETAILS.map((prog) => (
                          <option key={prog.id} value={prog.title}>{prog.title}</option>
                        ))}
                        <option value="Campus Chapter / Partnership">Campus Chapter / Partnership</option>
                        <option value="Internships & Hiring">Internships & Hiring</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="join-link">GitHub / LinkedIn / Portfolio (Optional)</label>
                    <input
                      id="join-link"
                      type="url"
                      placeholder="https://github.com/..."
                      className="form-control"
                      value={formData.portfolioOrUrl}
                      onChange={(e) => setFormData({ ...formData, portfolioOrUrl: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="join-msg">Statement / Goals (Optional)</label>
                    <textarea
                      id="join-msg"
                      rows={3}
                      className="form-control"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    className="nm-btn-primary"
                    disabled={submitState.status === 'submitting'}
                    style={{ width: '100%' }}
                  >
                    <Send size={16} />
                    <span>{submitState.status === 'submitting' ? 'Submitting...' : `Continue as ${activeConfig.label}`}</span>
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
        </div>
      </section>
    </div>
  );
}
