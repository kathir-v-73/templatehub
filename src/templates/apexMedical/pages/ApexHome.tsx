import React, { useState } from 'react';
import {
  APEX_BLOG_POSTS,
  APEX_DEPARTMENTS,
  APEX_DOCTORS,
  ApexPageId,
} from '../apexData';
import { renderIconSvg } from '../../../data/presets';

interface ApexHomeProps {
  brandName: string;
  onNavigate: (page: ApexPageId, payload?: string) => void;
}

export const ApexHome: React.FC<ApexHomeProps> = ({ brandName, onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div>
      {/* 1. Hero */}
      <section className="th-section th-hero-section th-anim-fade-up">
        <div className="th-container">
          <div className="th-hero-grid">
            <div>
              <span className="th-eyebrow">24/7 Level-1 Trauma &amp; Multispecialty Care</span>
              <h1 className="th-hero-title">World-Class Care, Centered Around You.</h1>
              <p className="th-hero-desc">
                {brandName} unites top-ranked heart, neuro, cancer, and primary care teams across 4 regional campuses and 24/7 virtual clinics.
              </p>
              <div className="th-hero-actions">
                <button
                  type="button"
                  onClick={() => onNavigate('appointments')}
                  className="th-btn th-btn-primary"
                >
                  Book Appointment
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('find-doctor')}
                  className="th-btn th-btn-secondary"
                >
                  Find a Doctor
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('virtual-visits')}
                  className="th-btn th-btn-secondary"
                >
                  Start Virtual Visit
                </button>
              </div>
            </div>
            <div className="th-hero-media">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
                alt="Apex Medical Center Atrium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Actions */}
      <section className="th-section" style={{ paddingTop: 32, paddingBottom: 32 }}>
        <div className="th-container">
          <div className="th-grid-4">
            {[
              { label: 'Find a Doctor', desc: 'Filter by specialty & availability', page: 'find-doctor' as ApexPageId, icon: 'stethoscope' },
              { label: 'Locations & ER', desc: 'Maps, parking & wait times', page: 'locations' as ApexPageId, icon: 'globe' },
              { label: 'Apex MyHealth', desc: 'Lab results, bills & Rx refills', page: 'myhealth' as ApexPageId, icon: 'shield' },
              { label: 'Express & Urgent Care', desc: 'Walk-in care & triage guide', page: 'urgent-care' as ApexPageId, icon: 'clock' },
            ].map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => onNavigate(q.page)}
                className="th-card"
                style={{ textAlign: 'left', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <span
                  className="th-icon-box"
                  dangerouslySetInnerHTML={{ __html: renderIconSvg(q.icon, 20) }}
                />
                <strong style={{ fontSize: '1.02rem' }}>{q.label}</strong>
                <span style={{ fontSize: '0.84rem', color: 'var(--th-muted)' }}>{q.desc}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Departments Preview */}
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '100%', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="th-eyebrow">Clinical Institutes</span>
              <h2 className="th-section-title">Centers of Excellence</h2>
            </div>
            <button type="button" onClick={() => onNavigate('departments')} className="th-btn th-btn-secondary">
              View All A–Z Departments →
            </button>
          </div>
          <div className="th-grid-4">
            {APEX_DEPARTMENTS.slice(0, 4).map((dept) => (
              <div key={dept.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="th-tag">{dept.highlights[0]}</span>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{dept.name}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>{dept.summary}</p>
                <button
                  type="button"
                  onClick={() => onNavigate('departments', dept.id)}
                  className="th-btn th-btn-secondary"
                  style={{ marginTop: 'auto', padding: '8px 12px', fontSize: '0.82rem' }}
                >
                  Explore Institute
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Doctors */}
      <section className="th-section" style={{ background: 'color-mix(in srgb, var(--th-primary) 4%, var(--th-bg))' }}>
        <div className="th-container">
          <div className="th-section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', maxWidth: '100%', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <span className="th-eyebrow">Care Team</span>
              <h2 className="th-section-title">Featured Physicians</h2>
            </div>
            <button type="button" onClick={() => onNavigate('find-doctor')} className="th-btn th-btn-secondary">
              Search All Doctors →
            </button>
          </div>
          <div className="th-grid-3">
            {APEX_DOCTORS.slice(0, 3).map((doc) => (
              <div key={doc.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <img src={doc.image} alt={doc.name} className="th-apex-avatar" />
                  <div>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{doc.name}</h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--th-primary)', fontWeight: 600 }}>
                      {doc.specialty} · {doc.credentials}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: '#f59e0b' }}>
                      ★ {doc.rating} ({doc.reviewCount} reviews)
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>{doc.bio}</p>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <button
                    type="button"
                    onClick={() => onNavigate('doctor-profile', doc.id)}
                    className="th-btn th-btn-secondary"
                    style={{ flex: 1, padding: '8px 10px', fontSize: '0.82rem' }}
                  >
                    View Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('appointments', doc.id)}
                    className="th-btn th-btn-primary"
                    style={{ flex: 1, padding: '8px 10px', fontSize: '0.82rem' }}
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. News & Newsletter */}
      <section className="th-section">
        <div className="th-container">
          <div className="th-grid-2" style={{ alignItems: 'start' }}>
            <div>
              <span className="th-eyebrow">Health Essentials</span>
              <h2 className="th-section-title">Latest Medical News &amp; Guides</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 20 }}>
                {APEX_BLOG_POSTS.map((post) => (
                  <div key={post.id} className="th-card" style={{ padding: 18 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', color: 'var(--th-muted)', marginBottom: 4 }}>
                      <span className="th-tag">{post.category}</span>
                      <span>{post.date} · {post.readTime}</span>
                    </div>
                    <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 6 }}>{post.title}</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)', marginBottom: 10 }}>{post.excerpt}</p>
                    <button
                      type="button"
                      onClick={() => onNavigate('blog-podcasts', post.id)}
                      className="th-btn th-btn-secondary"
                      style={{ padding: '6px 12px', fontSize: '0.78rem' }}
                    >
                      Read Article
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="th-card" style={{ padding: 32 }}>
              <span className="th-eyebrow">Weekly Digest</span>
              <h3 className="th-section-title" style={{ fontSize: '1.6rem' }}>
                Subscribe to Apex Health Newsletter
              </h3>
              <p className="th-section-subtitle" style={{ marginBottom: 20 }}>
                Evidence-based wellness tips, seasonal vaccine alerts, and physician insights—delivered every Tuesday.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) setSubscribed(true);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="th-input"
                />
                <button type="submit" className="th-btn th-btn-primary">
                  Subscribe Free
                </button>
                {subscribed && (
                  <div style={{ fontSize: '0.84rem', color: 'var(--th-primary)', fontWeight: 600 }}>
                    ✓ Subscribed (Demo)! Check Health Blog &amp; Podcasts for recent issues.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
