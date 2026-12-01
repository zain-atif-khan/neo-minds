import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './CommunityTestimonialsSection.css';

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      'Working through the AI Lead Automation project gave our team production proof that standard college exams never evaluate. We moved from syntax memorization to shipping actual workflows with n8n, webhooks, and vector databases.',
    name: 'Aryan Sharma',
    role: 'Student Ambassador & Lead Builder',
    college: 'Chaitanya Bharathi Institute of Technology (CBIT)',
    track: 'AI & Automation',
    image: '/images/student_aryan.jpg',
  },
  {
    id: 2,
    quote:
      'Neo Minds established a genuine engineering culture on our campus. Rather than passive lectures, our club members build deployable web services, conduct peer code reviews, and interact directly with technical mentors.',
    name: 'Mohammed Farhan',
    role: 'Campus Club Lead',
    college: 'Anwarul Uloom College',
    track: 'Web & Software',
    image: null,
  },
  {
    id: 3,
    quote:
      'The diagnostic benchmark showed me exactly where my system design understanding was missing before I ever applied for internships. That gap analysis guided my learning directly toward what companies require.',
    name: 'Sanjana Reddy',
    role: 'Technical Chapter Head',
    college: 'Loyola Academy',
    track: 'AI & Automation',
    image: null,
  },
  {
    id: 4,
    quote:
      'Connecting our campus directly with startup engineering leaders changed everything. Having verified code repositories and hosted project proof made our placement discussions focused on architecture rather than textbook definitions.',
    name: 'Vamshi Krishna',
    role: 'University Engineering Fellow',
    college: 'University College of Engineering, Osmania',
    track: 'Systems & Infrastructure',
    image: null,
  },
];

export default function CommunityTestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const prev = () => {
    setActiveIdx((curr) => (curr === 0 ? TESTIMONIALS.length - 1 : curr - 1));
  };

  const next = () => {
    setActiveIdx((curr) => (curr === TESTIMONIALS.length - 1 ? 0 : curr + 1));
  };

  const current = TESTIMONIALS[activeIdx];

  return (
    <section className="community-testimonials-section" id="testimonials">
      <div className="testimonials-container">
        {/* Section Header */}
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            Experiences from our <span className="testimonials-title-orange">Campus Builders</span>
          </h2>
        </div>

        {/* Editorial Testimonial Showcase */}
        <div className="testimonial-stage">
          <div className="testimonial-editorial-card">
            <blockquote className="testimonial-quote-text">
              "{current.quote}"
            </blockquote>

            <div className="testimonial-author-row">
              <div className="testimonial-author-left">
                {current.image ? (
                  <img
                    src={current.image}
                    alt={current.name}
                    className="testimonial-author-avatar"
                  />
                ) : (
                  <div className="testimonial-author-initial">
                    {current.name.charAt(0)}
                  </div>
                )}
                <div className="testimonial-author-info">
                  <h4 className="testimonial-author-name">{current.name}</h4>
                  <p className="testimonial-author-role">{current.role}</p>
                  <span className="testimonial-author-college">{current.college}</span>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="testimonial-nav-controls">
                <span className="testimonial-counter">
                  0{activeIdx + 1} / 0{TESTIMONIALS.length}
                </span>
                <button
                  className="testimonial-nav-btn"
                  onClick={prev}
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  className="testimonial-nav-btn"
                  onClick={next}
                  aria-label="Next testimonial"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

