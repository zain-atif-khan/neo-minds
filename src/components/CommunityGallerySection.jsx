import React, { useState } from 'react';
import { X } from 'lucide-react';
import './CommunityGallerySection.css';

const GALLERY_ITEMS = [
  {
    id: 1,
    image: '/images/campus_osmania.jpg',
    title: 'Osmania University Chapter Tech Expo',
    campus: 'Osmania University, Hyderabad',
    activity: 'Campus Summit & Project Showcase',
    span: 'tall',
  },
  {
    id: 2,
    image: '/images/campus_cbit.jpg',
    title: 'CBIT Autonomous Agentic Workflows Sprint',
    campus: 'CBIT Hyderabad',
    activity: '48-Hour Hands-on Build Sprint',
    span: 'wide',
  },
  {
    id: 3,
    image: '/images/campus_jntuh.jpg',
    title: 'JNTUH IoT & Systems Architecture Roundtable',
    campus: 'JNTU Hyderabad',
    activity: 'Hardware & Edge Systems Lab',
    span: 'normal',
  },
  {
    id: 4,
    image: '/images/campus_loyola.jpg',
    title: 'Loyola Academy AI Automation Hackathon',
    campus: 'Loyola Academy, Alwal',
    activity: 'n8n & API Automation Sprint',
    span: 'normal',
  },
  {
    id: 5,
    image: '/images/campus_anwar.jpg',
    title: 'Anwarul Uloom College Full-Stack Product Sprint',
    campus: 'Anwarul Uloom, New Mallepally',
    activity: 'Web & Microservices Capstone',
    span: 'wide',
  },
  {
    id: 6,
    image: '/images/campus_st_francis.jpg',
    title: 'St. Francis College Technical Leadership Workshop',
    campus: 'St. Francis College for Women, Begumpet',
    activity: 'Design Systems & Career Prep',
    span: 'tall',
  },
];

export default function CommunityGallerySection() {
  const [activeLightbox, setActiveLightbox] = useState(null);

  return (
    <section className="community-gallery-section" id="gallery">
      <div className="gallery-container">
        {/* Section Header */}
        <div className="gallery-header">
          <div>
            <h2 className="gallery-title">
              Life inside the <span className="gallery-title-orange">Neo Minds Network</span>
            </h2>
          </div>
          <p className="gallery-subtitle">
            Glimpses from campus hackathons, engineering workshops, code reviews, and community
            summits organized across our collegiate partner network.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="gallery-editorial-grid">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`gallery-item gallery-item--${item.span}`}
              onClick={() => setActiveLightbox(item)}
            >
              <div className="gallery-img-wrapper">
                <img
                  src={item.image}
                  alt={item.title}
                  className="gallery-img"
                  loading="lazy"
                />
                <div className="gallery-hover-overlay">
                  <div className="gallery-view-btn">
                    <span>View Image</span>
                  </div>
                </div>
              </div>

              {/* Clean Editorial Caption Below Image */}
              <div className="gallery-caption">
                <h4 className="gallery-caption-title">{item.title}</h4>
                <div className="gallery-caption-meta">
                  <span className="gallery-caption-campus">{item.campus}</span>
                  <span className="gallery-caption-bullet">·</span>
                  <span className="gallery-caption-activity">{item.activity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="gallery-lightbox-backdrop" onClick={() => setActiveLightbox(null)}>
          <div className="gallery-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="gallery-lightbox-close"
              onClick={() => setActiveLightbox(null)}
              aria-label="Close photo"
            >
              <X size={20} />
            </button>
            <img
              src={activeLightbox.image}
              alt={activeLightbox.title}
              className="gallery-lightbox-img"
            />
            <div className="gallery-lightbox-details">
              <h3 className="gallery-lightbox-title">{activeLightbox.title}</h3>
              <p className="gallery-lightbox-sub">
                {activeLightbox.campus} — {activeLightbox.activity}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

