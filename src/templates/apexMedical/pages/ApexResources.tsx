import React, { useState } from 'react';
import {
  APEX_BLOG_POSTS,
  APEX_JOBS,
  APEX_LIBRARY_ARTICLES,
  APEX_PODCASTS,
  ApexJob,
  ApexLibraryArticle,
} from '../apexData';

interface ApexResourcesProps {
  page: 'health-library' | 'blog-podcasts' | 'giving' | 'careers' | 'help-contact' | 'legal-reference';
  payload?: string;
}

export const ApexResources: React.FC<ApexResourcesProps> = ({ page, payload }) => {
  // Library state
  const [libQuery, setLibQuery] = useState('');
  const [libCat, setLibCat] = useState<'All' | 'Disease' | 'Symptom' | 'Treatment'>('All');
  const [libLetter, setLibLetter] = useState('All');
  const [activeArticle, setActiveArticle] = useState<ApexLibraryArticle | null>(null);

  // Blog/Podcast state
  const [blogCat, setBlogCat] = useState('All');
  const [activePostId, setActivePostId] = useState(payload || '');
  const [playingEp, setPlayingEp] = useState<string | null>(null);
  const [subEmail, setSubEmail] = useState('');
  const [subDone, setSubDone] = useState(false);

  // Giving state
  const [giftAmount, setGiftAmount] = useState(100);
  const [giftDonor, setGiftDonor] = useState('');
  const [giftDone, setGiftDone] = useState(false);

  // Careers state
  const [jobQuery, setJobQuery] = useState('');
  const [jobType, setJobType] = useState('All');
  const [selectedJob, setSelectedJob] = useState<ApexJob | null>(null);
  const [jobApplied, setJobApplied] = useState(false);

  // Help & Contact state
  const [contactSent, setContactSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 13. HEALTH LIBRARY
  if (page === 'health-library') {
    if (activeArticle) {
      return (
        <section className="th-section">
          <div className="th-container" style={{ maxWidth: 820 }}>
            <button type="button" onClick={() => setActiveArticle(null)} className="th-btn th-btn-secondary" style={{ marginBottom: 20 }}>
              ← Back to Health Library
            </button>
            <article className="th-card" style={{ padding: 36 }}>
              <span className="th-tag">{activeArticle.category}</span>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: 10 }}>{activeArticle.title}</h1>
              <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)', marginTop: 6, marginBottom: 24 }}>
                Medically reviewed by {activeArticle.reviewedBy} · {activeArticle.readTime}
              </p>
              {activeArticle.sections.map((s) => (
                <div key={s.heading} style={{ marginBottom: 20 }}>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 6 }}>{s.heading}</h2>
                  <p style={{ color: 'var(--th-muted)', lineHeight: 1.7 }}>{s.body}</p>
                </div>
              ))}
            </article>
          </div>
        </section>
      );
    }

    const letters = ['All', 'A', 'C', 'H', 'M'];
    const filtered = APEX_LIBRARY_ARTICLES.filter((a) => {
      if (libCat !== 'All' && a.category !== libCat) return false;
      if (libLetter !== 'All' && a.letter !== libLetter) return false;
      if (libQuery.trim() && !a.title.toLowerCase().includes(libQuery.toLowerCase())) return false;
      return true;
    });

    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header">
            <span className="th-eyebrow">Physician-Reviewed Encyclopedia</span>
            <h1 className="th-section-title">Apex Health Library (A–Z)</h1>
            <p className="th-section-subtitle">Explore diseases, symptoms, and modern treatments written in plain language.</p>
          </div>
          <div className="th-filter-bar">
            <input className="th-input" style={{ maxWidth: 280 }} placeholder="Search conditions or symptoms..." value={libQuery} onChange={(e) => setLibQuery(e.target.value)} />
            {(['All', 'Disease', 'Symptom', 'Treatment'] as const).map((c) => (
              <button key={c} type="button" onClick={() => setLibCat(c)} className={`th-pill ${libCat === c ? 'is-active' : ''}`}>{c}</button>
            ))}
          </div>
          <div className="th-apex-az-bar">
            {letters.map((l) => (
              <button key={l} type="button" onClick={() => setLibLetter(l)} className={`th-apex-az-btn ${libLetter === l ? 'is-active' : ''}`} style={{ width: l === 'All' ? 46 : 32 }}>{l}</button>
            ))}
          </div>
          <div className="th-grid-2">
            {filtered.map((art) => (
              <div key={art.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span className="th-tag">{art.category}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--th-muted)' }}>{art.readTime}</span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{art.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--th-muted)' }}>{art.summary}</p>
                <button type="button" onClick={() => setActiveArticle(art)} className="th-btn th-btn-secondary" style={{ marginTop: 'auto' }}>Read Full Guide</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 14. HEALTH BLOG, PODCASTS & NEWSLETTER
  if (page === 'blog-podcasts') {
    const activePost = APEX_BLOG_POSTS.find((p) => p.id === activePostId);
    if (activePost) {
      return (
        <section className="th-section">
          <div className="th-container" style={{ maxWidth: 800 }}>
            <button type="button" onClick={() => setActivePostId('')} className="th-btn th-btn-secondary" style={{ marginBottom: 20 }}>← All Blog Articles</button>
            <div className="th-card" style={{ padding: 36 }}>
              <span className="th-tag">{activePost.category}</span>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, marginTop: 10 }}>{activePost.title}</h1>
              <p style={{ fontSize: '0.84rem', color: 'var(--th-muted)', margin: '8px 0 20px' }}>{activePost.author} · {activePost.date}</p>
              <p style={{ lineHeight: 1.8 }}>{activePost.body}</p>
            </div>
          </div>
        </section>
      );
    }

    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header">
            <span className="th-eyebrow">Editorial &amp; Audio</span>
            <h1 className="th-section-title">Health Blog, Podcasts &amp; Newsletter</h1>
          </div>
          <div className="th-filter-bar">
            {['All', 'Heart Health', 'Wellness', 'Pediatrics'].map((c) => (
              <button key={c} type="button" onClick={() => setBlogCat(c)} className={`th-pill ${blogCat === c ? 'is-active' : ''}`}>{c}</button>
            ))}
          </div>
          <div className="th-grid-3" style={{ marginBottom: 40 }}>
            {APEX_BLOG_POSTS.filter((p) => blogCat === 'All' || p.category === blogCat).map((p) => (
              <div key={p.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="th-tag">{p.category}</span>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 700 }}>{p.title}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>{p.excerpt}</p>
                <button type="button" onClick={() => setActivePostId(p.id)} className="th-btn th-btn-secondary" style={{ marginTop: 'auto' }}>Read Article</button>
              </div>
            ))}
          </div>

          <div className="th-grid-2">
            <div className="th-card">
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 14 }}>Apex Health Essentials Podcast</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {APEX_PODCASTS.map((ep) => (
                  <div key={ep.id} style={{ padding: 12, borderRadius: 10, border: '1px solid var(--th-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="th-tag">{ep.number} · {ep.duration}</span>
                      <button type="button" onClick={() => setPlayingEp(playingEp === ep.id ? null : ep.id)} className="th-btn th-btn-primary" style={{ padding: '5px 12px', fontSize: '0.76rem' }}>
                        {playingEp === ep.id ? '⏸ Pause (Demo)' : '▶ Play (Demo)'}
                      </button>
                    </div>
                    <strong style={{ display: 'block', marginTop: 6 }}>{ep.title}</strong>
                    <div style={{ fontSize: '0.82rem', color: 'var(--th-muted)', marginTop: 4 }}>{ep.summary}</div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); if (subEmail.trim()) setSubDone(true); }}
              className="th-card"
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Subscribe to Health Essentials</h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--th-muted)' }}>Get physician-authored tips and podcast drops every week.</p>
              <input type="email" className="th-input" placeholder="Email address" value={subEmail} onChange={(e) => setSubEmail(e.target.value)} required />
              <button type="submit" className="th-btn th-btn-primary">Subscribe</button>
              {subDone && <div style={{ color: 'var(--th-primary)', fontWeight: 600, fontSize: '0.86rem' }}>✓ Subscribed (Demo)!</div>}
            </form>
          </div>
        </div>
      </section>
    );
  }

  // 15. GIVING
  if (page === 'giving') {
    return (
      <section className="th-section">
        <div className="th-container" style={{ maxWidth: 640 }}>
          <div className="th-apex-demo-banner"><strong>Demo Donation Form:</strong> No real payment is processed. Never enter real card numbers.</div>
          <form onSubmit={(e) => { e.preventDefault(); setGiftDone(true); }} className="th-card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <span className="th-eyebrow">Apex Philanthropy</span>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Support Lifesaving Research &amp; Patient Care</h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {[25, 50, 100, 250, 500].map((amt) => (
                <button key={amt} type="button" onClick={() => setGiftAmount(amt)} className={`th-pill ${giftAmount === amt ? 'is-active' : ''}`}>${amt}</button>
              ))}
            </div>
            <input className="th-input" placeholder="Donor Full Name (Demo)" value={giftDonor} onChange={(e) => setGiftDonor(e.target.value)} required />
            <input className="th-input" type="email" placeholder="Email for Demo Receipt" required />
            <button type="submit" className="th-btn th-btn-primary">Complete ${giftAmount} Demo Gift</button>
            {giftDone && (
              <div style={{ padding: 14, borderRadius: 10, background: 'color-mix(in srgb, var(--th-primary) 10%, transparent)', fontWeight: 600 }}>
                ✓ Thank you, {giftDonor}! Your ${giftAmount} demo pledge to Apex Medical Foundation is confirmed.
              </div>
            )}
          </form>
        </div>
      </section>
    );
  }

  // 16. CAREERS
  if (page === 'careers') {
    if (selectedJob) {
      return (
        <section className="th-section">
          <div className="th-container" style={{ maxWidth: 760 }}>
            <button type="button" onClick={() => { setSelectedJob(null); setJobApplied(false); }} className="th-btn th-btn-secondary" style={{ marginBottom: 20 }}>← Back to Open Roles</button>
            <div className="th-card" style={{ padding: 32 }}>
              <span className="th-tag">{selectedJob.department} · {selectedJob.type}</span>
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: 8 }}>{selectedJob.title}</h1>
              <p style={{ color: 'var(--th-muted)', margin: '8px 0 18px' }}>{selectedJob.location} · Posted {selectedJob.posted}</p>
              <p style={{ marginBottom: 16 }}>{selectedJob.summary}</p>
              <h3 style={{ fontWeight: 700, marginBottom: 8 }}>Requirements</h3>
              <ul style={{ marginBottom: 24, paddingLeft: 18 }}>
                {selectedJob.requirements.map((r) => <li key={r}>{r}</li>)}
              </ul>
              <form onSubmit={(e) => { e.preventDefault(); setJobApplied(true); }} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <input className="th-input" placeholder="Full Name" required />
                <input className="th-input" type="email" placeholder="Email Address" required />
                <button type="submit" className="th-btn th-btn-primary">Submit Demo Application</button>
                {jobApplied && <div style={{ color: 'var(--th-primary)', fontWeight: 600 }}>✓ Application received (Demo) for {selectedJob.title}!</div>}
              </form>
            </div>
          </div>
        </section>
      );
    }

    const filteredJobs = APEX_JOBS.filter((j) => {
      if (jobType !== 'All' && j.type !== jobType) return false;
      if (jobQuery.trim() && !j.title.toLowerCase().includes(jobQuery.toLowerCase())) return false;
      return true;
    });

    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-section-header">
            <span className="th-eyebrow">Join Our Team</span>
            <h1 className="th-section-title">Careers at Apex Medical Center</h1>
          </div>
          <div className="th-filter-bar">
            <input className="th-input" style={{ maxWidth: 280 }} placeholder="Search job title..." value={jobQuery} onChange={(e) => setJobQuery(e.target.value)} />
            {['All', 'Full-Time', 'Remote'].map((t) => (
              <button key={t} type="button" onClick={() => setJobType(t)} className={`th-pill ${jobType === t ? 'is-active' : ''}`}>{t}</button>
            ))}
          </div>
          <div className="th-grid-3">
            {filteredJobs.map((j) => (
              <div key={j.id} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="th-tag">{j.department} · {j.type}</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{j.title}</h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--th-muted)' }}>{j.location} · {j.posted}</div>
                <p style={{ fontSize: '0.86rem', color: 'var(--th-muted)' }}>{j.summary}</p>
                <button type="button" onClick={() => setSelectedJob(j)} className="th-btn th-btn-secondary" style={{ marginTop: 'auto' }}>View &amp; Apply</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // 17. HELP & CONTACT
  if (page === 'help-contact') {
    const faqs = [
      { q: 'How do I book or reschedule an appointment?', a: 'Visit the Appointments page to schedule, reschedule, cancel, or complete pre-visit check-in.' },
      { q: 'Do Express Care clinics accept walk-ins?', a: 'Yes, all Express & Urgent Care locations welcome walk-ins daily from 8:00 AM to 8:00 PM.' },
      { q: 'How do I access lab results?', a: 'Sign in to the Apex MyHealth portal (demo) under Test Results & Immunizations.' },
    ];
    return (
      <section className="th-section">
        <div className="th-container">
          <div className="th-grid-2">
            <div>
              <span className="th-eyebrow">Support</span>
              <h1 className="th-section-title">Frequently Asked Questions</h1>
              <div className="th-faq-list" style={{ marginTop: 18 }}>
                {faqs.map((f, idx) => (
                  <div key={f.q} className="th-faq-item">
                    <button type="button" className="th-faq-trigger" onClick={() => setOpenFaq(openFaq === idx ? null : idx)}>
                      <span>{f.q}</span><span>{openFaq === idx ? '−' : '+'}</span>
                    </button>
                    {openFaq === idx && <div className="th-faq-body">{f.a}</div>}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setContactSent(true); }} className="th-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Contact Apex Medical Center</h2>
              <input className="th-input" placeholder="Your Name" required />
              <input className="th-input" type="email" placeholder="Email Address" required />
              <textarea className="th-input" rows={4} placeholder="How can we help?" required />
              <button type="submit" className="th-btn th-btn-primary">Send Message (Demo)</button>
              {contactSent && <div style={{ color: 'var(--th-primary)', fontWeight: 600 }}>✓ Message received (Demo)!</div>}
            </form>
          </div>
        </div>
      </section>
    );
  }

  // 18. PRIVACY, TERMS, ACCESSIBILITY & DESIGN REFERENCE
  return (
    <section className="th-section">
      <div className="th-container" style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="th-card">
          <span className="th-eyebrow">Governance &amp; Attribution</span>
          <h1 className="th-section-title" style={{ marginTop: 8 }}>Privacy, Terms, Accessibility &amp; Design Reference</h1>
        </div>
        <div className="th-card">
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>Design Reference</h2>
          <p style={{ color: 'var(--th-muted)' }}>
            Structure and features were inspired by the public Cleveland Clinic website (my.clevelandclinic.org), reviewed in December 2026. Apex Medical Center is not affiliated with or endorsed by Cleveland Clinic.
          </p>
        </div>
        <div className="th-card">
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>Privacy Notice (Demo)</h2>
          <p style={{ color: 'var(--th-muted)' }}>
            This template operates strictly in browser demo mode using sample data and localStorage. Do not submit real protected health information (PHI) or payment card numbers.
          </p>
        </div>
        <div className="th-card">
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: 6 }}>Terms &amp; Accessibility</h2>
          <p style={{ color: 'var(--th-muted)' }}>
            Designed with semantic headings, keyboard-focusable controls, high-contrast color tokens, and responsive layouts targeting WCAG 2.1 AA standards.
          </p>
        </div>
      </div>
    </section>
  );
};
