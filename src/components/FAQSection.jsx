import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQSection.css';

const FAQ_CATEGORIES = [
  { id: 'about', label: 'About Neo Minds' },
  { id: 'programs', label: 'Programs & Learning' },
  { id: 'assessment', label: 'Skill Assessments' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Internships' },
  { id: 'student-app', label: 'Student Applications' },
  { id: 'ambassador', label: 'Ambassador Program' },
  { id: 'partnerships', label: 'Colleges & Partnerships' },
];

const FAQ_ITEMS = [
  // 1. About Neo Minds
  {
    category: 'about',
    q: 'What is Neo Minds Tech Hub?',
    a: 'Neo Minds Tech Hub is an engineering and talent development platform that bridges the gap between collegiate education and modern industry demands. Through on-campus chapters, practical project sprints, diagnostic assessments, and mentorship, we help engineering students build verifiable capabilities and transition into tech careers.',
  },
  {
    category: 'about',
    q: 'How is Neo Minds different from typical online course platforms?',
    a: 'Unlike video courses that test passive multiple-choice theory, Neo Minds focuses entirely on verifiable proof: real GitHub repositories, live hosted web services, autonomous agentic workflows, and 1-on-1 architecture reviews with active industry engineers. Our learning is hands-on and linked directly to internship pathways.',
  },

  // 2. Programs & Learning
  {
    category: 'programs',
    q: 'What technical tracks are currently offered?',
    a: 'We offer specialized programs across four high-demand domains: 01 AI & Automation (n8n, LLM prompt engineering, vector databases, RAG), 02 Digital Marketing & Growth Analytics (performance marketing, GA4, attribution), 03 Web & Software Engineering (modern React, Next.js, Node.js, PostgreSQL, Docker), and 04 Emerging Technology (edge inference, IoT gateways, real-time streaming).',
  },
  {
    category: 'programs',
    q: 'What is the format and weekly commitment of the programs?',
    a: 'Programs run for 8 to 12 weeks with an estimated commitment of 6 to 10 hours per week. They include weekly architecture sessions, live guided labs, independent sprint building, and milestone code reviews with senior engineering mentors.',
  },

  // 3. Skill Assessments
  {
    category: 'assessment',
    q: 'What is the Neo Minds Skill Assessment?',
    a: 'The Skill Assessment is a practical, diagnostic benchmark that evaluates algorithmic problem solving, modern tooling understanding, system logic, and trade-off evaluation. Rather than a trick quiz, it pinpoints your exact skill baseline and surfaces immediate gap recommendations.',
  },
  {
    category: 'assessment',
    q: 'Can I retake the assessment after improving my skills?',
    a: 'Yes. Once you complete learning modules and build project proof, you can retake the diagnostic assessment to update your verified benchmark score in our talent pipeline.',
  },

  // 4. Projects
  {
    category: 'projects',
    q: 'What kind of projects do students build?',
    a: 'Students build end-to-end production applications such as autonomous resume screening pipelines using Groq LPU and Sheets rubrics, streaming AI wellness companions (TARA) with ElevenLabs voice synthesis, 360° eCommerce BI dashboards with conversational SQL, and enterprise Slack assistants powered by Vertex AI RAG.',
  },
  {
    category: 'projects',
    q: 'Do students own the code they create during projects?',
    a: 'Yes, 100%. All project repositories remain in the student’s personal GitHub portfolio, deployed on live hosted URLs with complete architectural documentation.',
  },

  // 5. Internships
  {
    category: 'internships',
    q: 'How does the five-gate internship journey work?',
    a: 'The pathway consists of five transparent gates: 01 Apply (submit background & project proof), 02 Assess (complete diagnostic skill benchmark), 03 Shortlist (companies review verified repositories), 04 Interview (architectural discussion with engineering leads), and 05 Internship (paid 8-to-12 week placement with partner startups).',
  },
  {
    category: 'internships',
    q: 'Are the internships paid?',
    a: 'Yes. Our vetted partner startups and tech companies offer paid stipend internships with direct Pre-Placement Offer (PPO) opportunities based on verified contribution.',
  },

  // 6. Student Applications
  {
    category: 'student-app',
    q: 'Who is eligible to apply as a student?',
    a: 'Undergraduate and postgraduate students enrolled in engineering, computer science, BCA, MCA, or related technical disciplines from any accredited institution can apply. Prior coding experience is helpful, but motivation and consistency are what matter most.',
  },
  {
    category: 'student-app',
    q: 'How do I get started with an application?',
    a: 'You can submit your application directly on our Join page (/join) or start by completing the diagnostic Skill Assessment, which automatically enters you into the candidate review pipeline.',
  },

  // 7. Ambassador Program
  {
    category: 'ambassador',
    q: 'What is the role of a Neo Minds Campus Ambassador?',
    a: 'Campus Ambassadors lead their collegiate Neo Minds club chapter. They organize local workshops, coordinate hackathons, onboard peers to learning tracks, and represent their campus in national builder summits.',
  },
  {
    category: 'ambassador',
    q: 'What benefits do Campus Ambassadors receive?',
    a: 'Ambassadors receive direct mentorship from startup founders, chapter leadership grants, priority access to fellowships and partner internships, and invitations to exclusive engineering roundtables.',
  },

  // 8. Colleges & Partnerships
  {
    category: 'partnerships',
    q: 'How can a college or university establish a Neo Minds chapter?',
    a: 'Institutions can initiate a partnership by contacting our team via the Join page under "Partner With Neo Minds". We collaborate with department chairs and placement cells to set up accredited on-campus chapters and industry hackathons.',
  },
  {
    category: 'partnerships',
    q: 'How do companies partner to hire talent from Neo Minds?',
    a: 'Companies partner with us to access a bench of pre-assessed junior engineers who have shipped verified code. Partners can submit custom project briefs or interview pre-screened candidates with zero sourcing fees.',
  },
];

export default function FAQSection({ navigateTo }) {
  const [activeCategory, setActiveCategory] = useState('about');
  const [openItems, setOpenItems] = useState({ 0: true });

  const toggleItem = (idx) => {
    setOpenItems((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleFaqNav = (e) => {
    if (navigateTo) {
      e.preventDefault();
      navigateTo('/faq');
    }
  };

  const filteredItems = FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        {/* Section Editorial Header */}
        <div className="faq-header">
          <h2 className="faq-title">
            Frequently Asked <span className="faq-title-orange">Questions</span>
          </h2>
          <p className="faq-subtitle">
            Everything you need to know about Neo Minds programs, diagnostic assessments,
            projects, internships, and campus chapter partnerships.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="faq-category-nav" role="tablist">
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`faq-cat-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => {
                setActiveCategory(cat.id);
                setOpenItems({ 0: true });
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Accordion Questions List */}
        <div className="faq-accordion-list">
          {filteredItems.map((item, idx) => {
            const isOpen = Boolean(openItems[idx]);
            return (
              <div key={idx} className={`faq-accordion-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="faq-accordion-trigger"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-accordion-question">{item.q}</span>
                  <span className="faq-accordion-icon">
                    {isOpen ? <Minus size={18} color="#FF6A00" /> : <Plus size={18} color="#8E8E8E" />}
                  </span>
                </button>

                <div
                  className="faq-accordion-content"
                  style={{ maxHeight: isOpen ? '400px' : '0px' }}
                >
                  <p className="faq-accordion-answer">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Link to Full Dedicated FAQ Directory */}
        <div className="faq-more-footer">
          <p className="faq-more-text">
            Have questions about specific university partnerships, curricula, or assessment retakes?
          </p>
          <a href="/faq" className="faq-more-link" onClick={handleFaqNav}>
            Browse the Complete FAQ Directory →
          </a>
        </div>
      </div>
    </section>
  );
}

