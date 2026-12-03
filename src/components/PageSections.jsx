import React, { useState } from 'react';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import '../styles/pages.css';

export function Breadcrumbs({ items, navigateTo }) {
  return (
    <nav className="nm-breadcrumbs" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && <span aria-hidden="true">/</span>}
            {isLast || !item.path ? (
              <span className="nm-bc-current">{item.label}</span>
            ) : (
              <button type="button" onClick={() => navigateTo(item.path)}>
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export function PageHero({ breadcrumbs, title, accent, lead, primaryCta, secondaryCta, subnav, navigateTo }) {
  return (
    <section className="nm-section nm-section--first">
      <div className="nm-container">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} navigateTo={navigateTo} />}
        <div className="nm-page-hero">
          <div>
            <h1 className="nm-h1">
              {title} {accent && <span>{accent}</span>}
            </h1>
          </div>
          <div className="nm-hero-aside">
            <p className="nm-lead">{lead}</p>
            {(primaryCta || secondaryCta) && (
              <div className="nm-actions">
                {primaryCta && (
                  <button
                    type="button"
                    className="nm-btn-primary"
                    onClick={primaryCta.onClick || (() => navigateTo(primaryCta.path))}
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
                {secondaryCta && (
                  <button
                    type="button"
                    className="nm-btn-secondary"
                    onClick={secondaryCta.onClick || (() => navigateTo(secondaryCta.path))}
                  >
                    <span>{secondaryCta.label}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {subnav && subnav.length > 0 && (
          <div className="nm-subnav" role="navigation" aria-label="Section sub-navigation">
            {subnav.map((item) => (
              <button
                key={item.path}
                type="button"
                className={`nm-subnav-link ${item.active ? 'is-active' : ''}`}
                onClick={() => navigateTo(item.path)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function InlineFAQ({ title = 'Frequently Asked', accent = 'Questions.', faqs = [] }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="nm-section">
      <div className="nm-container">
        <div className="nm-editorial-split">
          <div>
            <h2 className="nm-h2">
              {title} <span>{accent}</span>
            </h2>
          </div>

          <div className="nm-faq-list">
            {faqs.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={idx} className="nm-faq-item">
                  <button
                    type="button"
                    className="nm-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    {isOpen ? <Minus size={18} color="#FF6A00" /> : <Plus size={18} color="#888888" />}
                  </button>
                  {isOpen && <div className="nm-faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageCTA({ title, accent, description, primaryLabel, primaryPath, secondaryLabel, secondaryPath, navigateTo }) {
  return (
    <section className="nm-section">
      <div className="nm-container">
        <div className="nm-cta-inline">
          <div>
            <h2 className="nm-h2">
              {title} {accent && <span>{accent}</span>}
            </h2>
            <p className="nm-body" style={{ marginTop: '0.85rem' }}>
              {description}
            </p>
          </div>
          <div className="nm-actions">
            <button type="button" className="nm-btn-primary" onClick={() => navigateTo(primaryPath)}>
              <span>{primaryLabel}</span>
              <ArrowRight size={16} />
            </button>
            {secondaryLabel && secondaryPath && (
              <button type="button" className="nm-btn-secondary" onClick={() => navigateTo(secondaryPath)}>
                <span>{secondaryLabel}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
