import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import './JoinContactSection.css';

export default function JoinContactSection() {
  const [pathway, setPathway] = useState('join'); // 'join' | 'partner'
  const [roleType, setRoleType] = useState('student'); // for join: 'student' | 'ambassador'; for partner: 'college' | 'hiring' | 'mentor'

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    collegeOrOrg: '',
    courseOrRole: '',
    areaOfInterest: 'AI & Automation',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required.';
    }
    if (!formData.collegeOrOrg.trim()) {
      errs.collegeOrOrg = pathway === 'join' ? 'College/University name is required.' : 'Organization/College name is required.';
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate network submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section className="join-contact-section" id="join-form">
      <div className="join-container">
        {/* Left Information Column */}
        <div className="join-info-col">
          <h1 className="join-title">
            Take your next step with <span className="join-title-orange">Neo Minds.</span>
          </h1>
          <p className="join-subtitle">
            Whether you are an engineering student seeking practical build proof, a student leader
            wanting to launch a campus chapter, or a company seeking verified technical talent, our
            door is open.
          </p>

          <div className="join-perks-list">
            <div className="join-perk-item">
              <span className="join-perk-num">01</span>
              <div className="join-perk-text">
                <strong>Transparent 5-Gate Journey:</strong> Every applicant receives an algorithmic diagnostic baseline benchmark and clear progression gates.
              </div>
            </div>

            <div className="join-perk-item">
              <span className="join-perk-num">02</span>
              <div className="join-perk-text">
                <strong>Production Code Only:</strong> We evaluate real GitHub repositories, live deployed web services, and architecture decisions.
              </div>
            </div>

            <div className="join-perk-item">
              <span className="join-perk-num">03</span>
              <div className="join-perk-text">
                <strong>Direct Industry Pipelines:</strong> Connect with founders and engineering leaders across 50+ collegiate partner hubs.
              </div>
            </div>
          </div>

          <div className="join-contact-direct">
            <h4 className="direct-title">Direct Contact</h4>
            <div className="direct-item">
              <Mail size={15} color="#FF6A00" />
              <a href="mailto:contact@neominds.dev">contact@neominds.dev</a>
            </div>
            <div className="direct-item">
              <Phone size={15} color="#FF6A00" />
              <a href="tel:+919515654804">+91 95156 54804</a>
            </div>
            <div className="direct-item">
              <MapPin size={15} color="#FF6A00" />
              <span>Hyderabad, Telangana, India</span>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="join-form-col">
          <div className="join-form-card">
            {/* Pathway Selector Tabs */}
            <div className="join-pathway-tabs">
              <button
                type="button"
                className={`join-tab-btn ${pathway === 'join' ? 'is-active' : ''}`}
                onClick={() => {
                  setPathway('join');
                  setRoleType('student');
                  setIsSubmitted(false);
                }}
              >
                1. Join Neo Minds
              </button>
              <button
                type="button"
                className={`join-tab-btn ${pathway === 'partner' ? 'is-active' : ''}`}
                onClick={() => {
                  setPathway('partner');
                  setRoleType('college');
                  setIsSubmitted(false);
                }}
              >
                2. Partner With Neo Minds
              </button>
            </div>

            {/* Sub-role Selector */}
            <div className="join-subrole-selector">
              {pathway === 'join' ? (
                <>
                  <button
                    type="button"
                    className={`subrole-pill ${roleType === 'student' ? 'is-active' : ''}`}
                    onClick={() => setRoleType('student')}
                  >
                    Student Applicant
                  </button>
                  <button
                    type="button"
                    className={`subrole-pill ${roleType === 'ambassador' ? 'is-active' : ''}`}
                    onClick={() => setRoleType('ambassador')}
                  >
                    Campus Ambassador
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={`subrole-pill ${roleType === 'college' ? 'is-active' : ''}`}
                    onClick={() => setRoleType('college')}
                  >
                    College Administration
                  </button>
                  <button
                    type="button"
                    className={`subrole-pill ${roleType === 'hiring' ? 'is-active' : ''}`}
                    onClick={() => setRoleType('hiring')}
                  >
                    Hiring Partner / Company
                  </button>
                  <button
                    type="button"
                    className={`subrole-pill ${roleType === 'mentor' ? 'is-active' : ''}`}
                    onClick={() => setRoleType('mentor')}
                  >
                    Industry Mentor
                  </button>
                </>
              )}
            </div>

            {isSubmitted ? (
              <div className="join-success-state">
                <div className="success-icon-box">
                  <ShieldCheck size={36} color="#FF6A00" />
                </div>
                <h3 className="success-title">Application Received</h3>
                <p className="success-desc">
                  Thank you, <strong>{formData.fullName}</strong>. Our admissions and chapter team
                  has logged your details for <strong>{formData.collegeOrOrg}</strong>. We will review
                  your profile and reach out via email ({formData.email}) within 24–48 hours.
                </p>
                <button
                  className="success-reset-btn"
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      phone: '',
                      collegeOrOrg: '',
                      courseOrRole: '',
                      areaOfInterest: 'AI & Automation',
                      message: '',
                    });
                  }}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="join-form">
                {/* Full Name */}
                <div className="join-field-group">
                  <label className="join-label" htmlFor="fullName">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    className={`join-input ${errors.fullName ? 'has-error' : ''}`}
                    placeholder="e.g. Aryan Sharma"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                  />
                  {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                </div>

                {/* Email & Phone Grid */}
                <div className="join-field-row">
                  <div className="join-field-group">
                    <label className="join-label" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={`join-input ${errors.email ? 'has-error' : ''}`}
                      placeholder="e.g. name@campus.edu"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div className="join-field-group">
                    <label className="join-label" htmlFor="phone">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      className={`join-input ${errors.phone ? 'has-error' : ''}`}
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                {/* College / Organization & Role */}
                <div className="join-field-row">
                  <div className="join-field-group">
                    <label className="join-label" htmlFor="collegeOrOrg">
                      {pathway === 'join' ? 'College / University *' : 'Organization / College *'}
                    </label>
                    <input
                      id="collegeOrOrg"
                      type="text"
                      className={`join-input ${errors.collegeOrOrg ? 'has-error' : ''}`}
                      placeholder={pathway === 'join' ? 'e.g. CBIT Hyderabad' : 'e.g. Acme Tech Solutions'}
                      value={formData.collegeOrOrg}
                      onChange={(e) => handleInputChange('collegeOrOrg', e.target.value)}
                    />
                    {errors.collegeOrOrg && <span className="field-error">{errors.collegeOrOrg}</span>}
                  </div>

                  <div className="join-field-group">
                    <label className="join-label" htmlFor="courseOrRole">
                      {pathway === 'join' ? 'Course & Graduation Year' : 'Your Designation / Role'}
                    </label>
                    <input
                      id="courseOrRole"
                      type="text"
                      className="join-input"
                      placeholder={pathway === 'join' ? 'e.g. B.Tech CSE (2027)' : 'e.g. Head of Engineering / TPO'}
                      value={formData.courseOrRole}
                      onChange={(e) => handleInputChange('courseOrRole', e.target.value)}
                    />
                  </div>
                </div>

                {/* Technical Interest / Goal */}
                <div className="join-field-group">
                  <label className="join-label" htmlFor="areaOfInterest">
                    {pathway === 'join' ? 'Primary Technical Track' : 'Nature of Partnership'}
                  </label>
                  <select
                    id="areaOfInterest"
                    className="join-select"
                    value={formData.areaOfInterest}
                    onChange={(e) => handleInputChange('areaOfInterest', e.target.value)}
                  >
                    {pathway === 'join' ? (
                      <>
                        <option value="AI & Automation">AI & Automation (n8n, APIs, Vector RAG)</option>
                        <option value="Web & Software">Web & Software (React, Node.js, Postgres)</option>
                        <option value="Digital Marketing">Digital Marketing & Growth Analytics</option>
                        <option value="Emerging Tech">Emerging Tech (IoT, Edge Systems)</option>
                      </>
                    ) : (
                      <>
                        <option value="Campus Chapter">On-Campus Tech Hub Accreditation</option>
                        <option value="Hire Talent">Hiring Talent / Sponsoring Internships</option>
                        <option value="Hackathon Host">Hosting a National Hackathon</option>
                        <option value="Mentor Squads">Becoming an Industry Mentor</option>
                      </>
                    )}
                  </select>
                </div>

                {/* Message */}
                <div className="join-field-group">
                  <label className="join-label" htmlFor="message">
                    {pathway === 'join'
                      ? 'Why do you want to join Neo Minds? (Optional)'
                      : 'Tell us about your campus or hiring requirements (Optional)'}
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    className="join-textarea"
                    placeholder="Share any projects you have built, questions, or specific requirements..."
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                  />
                </div>

                <button type="submit" className="join-submit-btn" disabled={isSubmitting}>
                  {isSubmitting
                    ? 'Submitting Application...'
                    : pathway === 'join'
                    ? 'Submit Application'
                    : 'Submit Partnership Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

