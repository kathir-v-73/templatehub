import React, { useEffect, useState } from 'react';
import { clampText, getTodayIso, isNotPastDate, isValidPhone } from '../shared/templateUtils';
import { EduTemplateConfig } from './eduTypes';
import { cardStylesForVariant } from './EduSharedComponents';

/**
 * Renders the distinct, end-to-end interactive Signature Feature for all 20 Education templates:
 * 5 College + 5 Online Courses + 5 Coaching + 5 Preschool.
 * Every state persists to localStorage under per-template keys so Refresh retains user progress/actions.
 */
export const EduUniqueFeatureModule: React.FC<{
  cfg: EduTemplateConfig;
  previewMode?: boolean;
  onOpenFull?: () => void;
}> = ({ cfg, previewMode = false, onOpenFull }) => {
  const { kind, data } = cfg.uniqueFeature;
  const cStyle = cardStylesForVariant(cfg.cardStyle, cfg.theme);
  const storeKey = `th_edu_uniq_${cfg.id}`;

  const [savedState, setSavedState] = useState<any>(() => {
    try {
      const raw = localStorage.getItem(storeKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const persist = (patch: any) => {
    setSavedState((prev: any) => {
      const merged = { ...(prev || {}), ...patch };
      try {
        localStorage.setItem(storeKey, JSON.stringify(merged));
      } catch {
        // ignore
      }
      return merged;
    });
  };

  // ---------------- COLLEGE (5) ----------------
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [compFilter, setCompFilter] = useState<string>('All');
  const [deptSearch, setDeptSearch] = useState('');
  const [mentorName, setMentorName] = useState('');
  const [mentorMsg, setMentorMsg] = useState('');
  const [mentorStatus, setMentorStatus] = useState<string | null>(null);
  const [gpa, setGpa] = useState<number>(8.6);
  const [incomeBand, setIncomeBand] = useState<'under5' | '5to10' | 'above10'>('under5');

  // ---------------- ONLINE COURSES (5) ----------------
  const [quizAns, setQuizAns] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(!!savedState?.quizSubmitted);
  const [quizSecs, setQuizSecs] = useState<number>(180);
  const [certRecipient, setCertRecipient] = useState<string>(savedState?.certRecipient || '');
  const [certVerifyInput, setCertVerifyInput] = useState<string>(savedState?.certId || '');

  // ---------------- COACHING (5) ----------------
  const [mockQIdx, setMockQIdx] = useState<number>(0);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>(savedState?.mockAnswers || {});
  const [mockSubmitted, setMockSubmitted] = useState<boolean>(!!savedState?.mockSubmitted);
  const [mockSecs, setMockSecs] = useState<number>(300);
  const [selectedSubjectChart, setSelectedSubjectChart] = useState<string>(data.subjects?.[0]?.name || 'Physics');
  const [doubtTitle, setDoubtTitle] = useState('');
  const [doubtPhoto, setDoubtPhoto] = useState('');
  const [doubtErr, setDoubtErr] = useState<string | null>(null);
  const [targetInput, setTargetInput] = useState('');
  const [targetErr, setTargetErr] = useState<string | null>(null);

  // ---------------- PRESCHOOL (5) ----------------
  const [diaryNoteInput, setDiaryNoteInput] = useState('');
  const [diaryErr, setDiaryErr] = useState<string | null>(null);
  const [pickupName, setPickupName] = useState('');
  const [pickupRelation, setPickupRelation] = useState('Grandmother');
  const [pickupPhone, setPickupPhone] = useState('');
  const [pickupErr, setPickupErr] = useState<string | null>(null);
  const [milestoneNote, setMilestoneNote] = useState('');
  const [visitCentre, setVisitCentre] = useState<string>(data.centres?.[0]?.name || 'Main Campus');
  const [visitDate, setVisitDate] = useState(getTodayIso());
  const [visitSlot, setVisitSlot] = useState('09:30 AM');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitErr, setVisitErr] = useState<string | null>(null);

  // Countdown tick for timed Quiz (course-timed-quiz) & Mock Test (coaching-mock-test)
  useEffect(() => {
    if (kind === 'course-timed-quiz' && !quizSubmitted && quizSecs > 0) {
      const t = setInterval(() => setQuizSecs((s) => Math.max(0, s - 1)), 1000);
      return () => clearInterval(t);
    }
    if (kind === 'coaching-mock-test' && !mockSubmitted && mockSecs > 0) {
      const t = setInterval(() => setMockSecs((s) => Math.max(0, s - 1)), 1000);
      return () => clearInterval(t);
    }
  }, [kind, quizSubmitted, quizSecs, mockSubmitted, mockSecs]);

  const HeaderBanner = (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
      <div>
        <span style={{ fontSize: '0.73rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: cfg.theme.primary }}>
          Signature Interactive Feature · Sample Demo Data
        </span>
        <h3 style={{ margin: '4px 0 0', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem', color: cfg.theme.text }}>
          {cfg.uniqueFeature.title}
        </h3>
        <p style={{ margin: '4px 0 0', fontSize: '0.86rem', color: cfg.theme.muted }}>{cfg.uniqueFeature.subtitle}</p>
      </div>
      {previewMode && onOpenFull ? (
        <button type="button" onClick={onOpenFull} style={{ padding: '9px 15px', borderRadius: 10, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
          Open Full {cfg.uniqueFeature.navLabel} →
        </button>
      ) : (
        <img src={cfg.images.feature} alt={cfg.uniqueFeature.title} loading="lazy" decoding="async" style={{ width: 150, height: 94, objectFit: 'cover', borderRadius: 10, border: `1px solid ${cfg.theme.border}` }} />
      )}
    </div>
  );

  // 1. COLLEGE T1: Placement Tracker by Year & Company
  if (kind === 'college-placement-tracker') {
    const rows: { year: string; company: string; branch: string; offers: number; ctcLpa: string }[] = data.placements || [];
    const companies = ['All', ...Array.from(new Set(rows.map((r) => r.company)))];
    const filtered = rows.filter((r) => (yearFilter === 'All' || r.year === yearFilter) && (compFilter === 'All' || r.company === compFilter));

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {['All', '2026', '2025', '2024'].map((y) => (
            <button key={y} type="button" onClick={() => setYearFilter(y)} style={{ padding: '6px 12px', borderRadius: 999, border: `1px solid ${yearFilter === y ? cfg.theme.primary : cfg.theme.border}`, background: yearFilter === y ? cfg.theme.primary : cfg.theme.surfaceAlt, color: yearFilter === y ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
              {y}
            </button>
          ))}
          <select aria-label="Filter recruiting company" value={compFilter} onChange={(e) => setCompFilter(e.target.value)} style={{ padding: '6px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}>
            {companies.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Companies' : c}</option>)}
          </select>
        </div>
        {filtered.length === 0 ? (
          <div style={{ padding: 12, borderRadius: 8, background: cfg.theme.surfaceAlt }}>
            No matching placement rows. <button type="button" onClick={() => { setYearFilter('All'); setCompFilter('All'); }} style={{ color: cfg.theme.primary, fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>Reset</button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', minWidth: 460 }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${cfg.theme.border}`, textAlign: 'left', color: cfg.theme.muted }}>
                  <th style={{ padding: 8 }}>Year</th><th style={{ padding: 8 }}>Recruiter (Sample)</th><th style={{ padding: 8 }}>Branch</th><th style={{ padding: 8 }}>Offers</th><th style={{ padding: 8 }}>Median CTC</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${cfg.theme.border}` }}>
                    <td style={{ padding: 8, fontWeight: 700 }}>{r.year}</td><td style={{ padding: 8, fontWeight: 700 }}>{r.company}</td><td style={{ padding: 8 }}>{r.branch}</td><td style={{ padding: 8 }}>{r.offers}</td><td style={{ padding: 8, color: cfg.theme.primary, fontWeight: 700 }}>{r.ctcLpa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  // 2. COLLEGE T2: Department & Course Explorer with Filters
  if (kind === 'college-dept-explorer') {
    const depts: { id: string; dept: string; degree: string; intake: number; cutoff: string }[] = data.departments || [];
    const shortlisted: string[] = savedState?.shortlisted || [];
    const filtered = depts.filter((d) => (compFilter === 'All' || d.dept === compFilter) && (!deptSearch.trim() || d.degree.toLowerCase().includes(deptSearch.toLowerCase())));
    const toggleShortlist = (id: string) => {
      const next = shortlisted.includes(id) ? shortlisted.filter((x) => x !== id) : [...shortlisted, id];
      persist({ shortlisted: next });
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          <input type="text" aria-label="Filter department degree" placeholder="Search degree..." value={deptSearch} onChange={(e) => setDeptSearch(e.target.value)} style={{ flex: '1 1 180px', padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <select aria-label="Filter faculty department" value={compFilter} onChange={(e) => setCompFilter(e.target.value)} style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}>
            <option value="All">All Faculties</option>
            {Array.from(new Set(depts.map((d) => d.dept))).map((dn) => <option key={dn} value={dn}>{dn}</option>)}
          </select>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 10 }}>
          {filtered.map((d) => {
            const picked = shortlisted.includes(d.id);
            return (
              <div key={d.id} style={{ padding: 12, borderRadius: 10, border: `1px solid ${picked ? cfg.theme.primary : cfg.theme.border}`, background: cfg.theme.surfaceAlt }}>
                <div style={{ fontSize: '0.73rem', fontWeight: 800, color: cfg.theme.primary }}>{d.dept} · Intake {d.intake}</div>
                <div style={{ fontWeight: 700, margin: '4px 0' }}>{d.degree}</div>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted, marginBottom: 8 }}>Sample Cutoff: {d.cutoff}</div>
                <button type="button" onClick={() => toggleShortlist(d.id)} style={{ width: '100%', padding: '7px 10px', borderRadius: 8, border: 'none', background: picked ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }}>
                  {picked ? '✓ Shortlisted' : 'Shortlist Program'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 3. COLLEGE T3: Hostel Room Booking with Availability
  if (kind === 'college-hostel-booking') {
    const rooms: { id: string; block: string; type: string; feeYr: number; bedsLeft: number }[] = data.rooms || [];
    const bookedRoomId: string | null = savedState?.bookedRoomId || null;

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 12 }}>
          {rooms.map((r) => {
            const isMine = bookedRoomId === r.id;
            const liveBeds = isMine ? Math.max(0, r.bedsLeft - 1) : r.bedsLeft;
            return (
              <div key={r.id} style={{ padding: 14, borderRadius: 10, border: `2px solid ${isMine ? cfg.theme.primary : cfg.theme.border}`, background: cfg.theme.surfaceAlt }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary }}>{r.block}</div>
                <div style={{ fontWeight: 800, margin: '4px 0' }}>{r.type}</div>
                <div style={{ fontSize: '0.82rem', color: cfg.theme.muted }}>₹{r.feeYr.toLocaleString('en-IN')} / yr · <strong>{liveBeds} beds open</strong></div>
                <button type="button" onClick={() => persist({ bookedRoomId: isMine ? null : r.id })} style={{ marginTop: 10, width: '100%', padding: '8px 10px', borderRadius: 8, border: 'none', background: isMine ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  {isMine ? `✓ Reserved (${r.id}) · Release` : 'Book Bed (Demo)'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 4. COLLEGE T4: Alumni Directory & Mentor Request
  if (kind === 'college-alumni-mentor') {
    const alumni: { id: string; name: string; batch: string; company: string; track: string }[] = data.alumni || [];
    const requests: string[] = savedState?.mentorReqs || [];
    const submitMentor = (e: React.FormEvent) => {
      e.preventDefault();
      if (mentorName.trim().length < 2 || mentorMsg.trim().length < 6) {
        return setMentorStatus('ERR: Enter your sample name and a short mentorship goal.');
      }
      const note = `${clampText(mentorName, 36)}: "${clampText(mentorMsg, 90)}"`;
      persist({ mentorReqs: [note, ...requests] });
      setMentorStatus(`OK: Mentor request sent (Demo) — persisted locally.`);
      setMentorMsg('');
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))', gap: 10, marginBottom: 14 }}>
          {alumni.map((a) => (
            <div key={a.id} style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt, border: `1px solid ${cfg.theme.border}` }}>
              <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>Class of {a.batch}</div>
              <div style={{ fontWeight: 700 }}>{a.name}</div>
              <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>{a.company} · {a.track}</div>
            </div>
          ))}
        </div>
        <form onSubmit={submitMentor} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <input type="text" placeholder="Your Sample Name *" value={mentorName} onChange={(e) => setMentorName(e.target.value)} style={{ flex: '1 1 160px', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <input type="text" placeholder="Topic (e.g. Agri-Tech Research Mentor) *" value={mentorMsg} onChange={(e) => setMentorMsg(e.target.value)} style={{ flex: '2 1 220px', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Request Mentor</button>
        </form>
        {mentorStatus && <div role={mentorStatus.startsWith('ERR') ? 'alert' : 'status'} style={{ marginTop: 8, fontSize: '0.82rem', fontWeight: 700, color: mentorStatus.startsWith('ERR') ? '#B91C1C' : '#065F46' }}>{mentorStatus.replace(/^(ERR|OK): /, '')}</div>}
      </div>
    );
  }

  // 5. COLLEGE T5: Scholarship Eligibility Checker
  if (kind === 'college-scholarship-checker') {
    const grantPct = gpa >= 9.0 && incomeBand === 'under5' ? 75 : gpa >= 8.5 ? 50 : gpa >= 7.5 ? 25 : 0;
    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: 14, alignItems: 'center' }}>
          <div style={{ display: 'grid', gap: 10 }}>
            <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
              Qualifying Merit GPA / CGPA: <strong>{gpa.toFixed(1)}</strong>
              <input type="range" min="6.0" max="10.0" step="0.1" value={gpa} onChange={(e) => setGpa(Number(e.target.value))} style={{ width: '100%', accentColor: cfg.theme.primary }} />
            </label>
            <select aria-label="Family Income Bracket" value={incomeBand} onChange={(e) => setIncomeBand(e.target.value as any)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}>
              <option value="under5">Below ₹5L Annual Income (Need + Merit)</option>
              <option value="5to10">₹5L – ₹10L Annual Income</option>
              <option value="above10">Above ₹10L (Merit Grant Only)</option>
            </select>
          </div>
          <div style={{ padding: 18, borderRadius: 14, background: cfg.theme.surfaceAlt, border: `2px solid ${cfg.theme.primary}`, textAlign: 'center' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: cfg.theme.muted }}>ESTIMATED TUITION WAIVER (SAMPLE)</div>
            <div style={{ fontSize: '2.2rem', fontWeight: 800, color: cfg.theme.primary }}>{grantPct}%</div>
            <div style={{ fontSize: '0.84rem', color: cfg.theme.text }}>{grantPct > 0 ? 'Eligible for Aurelia Honours Merit Award' : 'Raise GPA above 7.5 for tuition grant'}</div>
          </div>
        </div>
      </div>
    );
  }

  // 6. ONLINE COURSE T1: Video Lessons with Saved Progress
  if (kind === 'course-video-progress') {
    const lessons: { id: string; title: string; mins: string }[] = data.lessons || [];
    const watched: string[] = savedState?.watchedIds || [lessons[0]?.id];
    const pct = Math.round((watched.length / Math.max(1, lessons.length)) * 100);
    const activeLessonId = savedState?.activeLesson || lessons[0]?.id;
    const toggleLesson = (id: string) => {
      const next = watched.includes(id) ? watched.filter((x) => x !== id) : [...watched, id];
      persist({ watchedIds: next, activeLesson: id });
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt, marginBottom: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '0.84rem', marginBottom: 6 }}>
            <span>Course Completion (Saved on Refresh)</span><span>{pct}%</span>
          </div>
          <div style={{ height: 10, borderRadius: 999, background: cfg.theme.border, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: cfg.theme.primary, transition: 'width 0.25s' }} />
          </div>
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          {lessons.map((l, idx) => {
            const done = watched.includes(l.id);
            const current = activeLessonId === l.id;
            return (
              <div key={l.id} style={{ padding: 10, borderRadius: 8, border: `1px solid ${current ? cfg.theme.primary : cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span><strong>{idx + 1}. {l.title}</strong> ({l.mins})</span>
                <button type="button" onClick={() => toggleLesson(l.id)} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: done ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                  {done ? '✓ Watched' : 'Mark Watched'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 7. ONLINE COURSE T2: Timed Quiz with Score & Explanations
  if (kind === 'course-timed-quiz') {
    const qs: { q: string; opts: string[]; ansIdx: number; exp: string }[] = data.questions || [];
    const score = qs.reduce((acc, q, i) => acc + (quizAns[i] === q.ansIdx ? 1 : 0), 0);

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 8, background: cfg.theme.surfaceAlt, marginBottom: 12, fontWeight: 800, fontSize: '0.84rem' }}>
          <span>Timer: {Math.floor(quizSecs / 60)}:{String(quizSecs % 60).padStart(2, '0')}</span>
          <span>{quizSubmitted ? `Final Score: ${score} / ${qs.length}` : `${Object.keys(quizAns).length} / ${qs.length} Answered`}</span>
        </div>
        <div style={{ display: 'grid', gap: 12 }}>
          {qs.map((q, qi) => (
            <div key={qi} style={{ padding: 12, borderRadius: 10, border: `1px solid ${cfg.theme.border}` }}>
              <div style={{ fontWeight: 700, marginBottom: 8 }}>{qi + 1}. {q.q}</div>
              <div style={{ display: 'grid', gap: 6 }}>
                {q.opts.map((opt, oi) => (
                  <button key={oi} type="button" onClick={() => !quizSubmitted && setQuizAns((p) => ({ ...p, [qi]: oi }))} style={{ textAlign: 'left', padding: '7px 10px', borderRadius: 8, border: `1px solid ${quizAns[qi] === oi ? cfg.theme.primary : cfg.theme.border}`, background: quizAns[qi] === oi ? cfg.theme.surfaceAlt : 'transparent', color: cfg.theme.text, cursor: 'pointer', fontWeight: quizAns[qi] === oi ? 700 : 500 }}>
                    {opt}
                  </button>
                ))}
              </div>
              {quizSubmitted && (
                <div style={{ marginTop: 8, padding: 8, borderRadius: 8, background: quizAns[qi] === q.ansIdx ? '#D1FAE5' : '#FEE2E2', color: '#0F172A', fontSize: '0.8rem' }}>
                  <strong>{quizAns[qi] === q.ansIdx ? '✓ Correct:' : '✗ Explanation:'}</strong> {q.exp}
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
          <button type="button" onClick={() => { setQuizSubmitted(true); persist({ quizSubmitted: true }); }} style={{ padding: '9px 16px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
            Submit Quiz &amp; View Explanations
          </button>
          {quizSubmitted && (
            <button type="button" onClick={() => { setQuizAns({}); setQuizSubmitted(false); setQuizSecs(180); persist({ quizSubmitted: false }); }} style={{ padding: '9px 14px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: 'transparent', fontWeight: 700, cursor: 'pointer', color: cfg.theme.text }}>
              Retake
            </button>
          )}
        </div>
      </div>
    );
  }

  // 8. ONLINE COURSE T3: Certificate Generator + Sample Verification ID
  if (kind === 'course-certificate-id') {
    const issuedName = savedState?.certRecipient || '';
    const issuedId = savedState?.certId || '';
    const issueCert = (e: React.FormEvent) => {
      e.preventDefault();
      if (certRecipient.trim().length < 2) return;
      const newId = `CRT-${cfg.shortName.slice(0, 3).toUpperCase()}-${Math.floor(10000 + Math.random() * 89999)}`;
      setCertVerifyInput(newId);
      persist({ certRecipient: clampText(certRecipient.trim(), 50), certId: newId });
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <form onSubmit={issueCert} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          <input type="text" placeholder="Enter Learner Name (Sample) *" value={certRecipient} onChange={(e) => setCertRecipient(e.target.value)} style={{ flex: '1 1 200px', padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <button type="submit" style={{ padding: '9px 16px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
            Generate Sample Certificate
          </button>
        </form>
        {issuedId && (
          <div style={{ padding: 18, borderRadius: 12, border: `2px dashed ${cfg.theme.primary}`, background: cfg.theme.surfaceAlt, textAlign: 'center', marginBottom: 12 }}>
            <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>SAMPLE CERTIFICATE OF COMPLETION</div>
            <h4 style={{ margin: '6px 0', fontSize: '1.35rem', fontFamily: cfg.theme.headingFont }}>{issuedName}</h4>
            <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Verification ID: <code>{issuedId}</code> (Persisted locally)</div>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', fontSize: '0.82rem' }}>
          <span>Verify Sample ID:</span>
          <input type="text" value={certVerifyInput} onChange={(e) => setCertVerifyInput(e.target.value)} placeholder="CRT-..." style={{ padding: '6px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          {certVerifyInput.trim() && (
            <strong style={{ color: certVerifyInput.trim() === issuedId ? '#065F46' : '#B91C1C' }}>
              {certVerifyInput.trim() === issuedId ? `✓ Verified Owner: ${issuedName}` : 'ID not matched in local demo registry'}
            </strong>
          )}
        </div>
      </div>
    );
  }

  // 9. ONLINE COURSE T4: Live Class Calendar with Reminders
  if (kind === 'course-live-calendar') {
    const sessions: { id: string; day: string; title: string; host: string }[] = data.sessions || [];
    const reminded: string[] = savedState?.reminded || [];
    const toggleRem = (id: string) => {
      const next = reminded.includes(id) ? reminded.filter((x) => x !== id) : [...reminded, id];
      persist({ reminded: next });
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gap: 10 }}>
          {sessions.map((s) => {
            const on = reminded.includes(s.id);
            return (
              <div key={s.id} style={{ padding: 12, borderRadius: 10, border: `1px solid ${on ? cfg.theme.primary : cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary }}>{s.day}</div>
                  <div style={{ fontWeight: 700 }}>{s.title}</div>
                  <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>Instructor: {s.host}</div>
                </div>
                <button type="button" onClick={() => toggleRem(s.id)} style={{ padding: '7px 14px', borderRadius: 999, border: 'none', background: on ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  {on ? '🔔 Reminder Saved' : 'Set Reminder'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 10. ONLINE COURSE T5: Career Learning Path with Milestones
  if (kind === 'course-career-path') {
    const steps: { id: string; stage: string; title: string; hours: string }[] = data.pathSteps || [];
    const cleared: string[] = savedState?.cleared || [steps[0]?.id];
    const toggleStep = (id: string) => {
      const next = cleared.includes(id) ? cleared.filter((x) => x !== id) : [...cleared, id];
      persist({ cleared: next });
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gap: 10 }}>
          {steps.map((st, idx) => {
            const ok = cleared.includes(st.id);
            return (
              <div key={st.id} style={{ padding: 12, borderRadius: 14, borderLeft: `5px solid ${ok ? '#059669' : cfg.theme.border}`, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>Milestone {idx + 1} · {st.stage} ({st.hours})</div>
                  <div style={{ fontWeight: 700 }}>{st.title}</div>
                </div>
                <button type="button" onClick={() => toggleStep(st.id)} style={{ padding: '6px 12px', borderRadius: 999, border: 'none', background: ok ? '#059669' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  {ok ? '✓ Unlocked' : 'Complete Milestone'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 11. COACHING T1: Mock Test with Timer & Question Palette
  if (kind === 'coaching-mock-test') {
    const qs: { q: string; opts: string[]; ans: number }[] = data.mockQs || [];
    const cur = qs[mockQIdx] || qs[0];
    const score = qs.reduce((s, q, i) => s + (mockAnswers[i] === q.ans ? 4 : mockAnswers[i] !== undefined ? -1 : 0), 0);

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, padding: '8px 12px', borderRadius: 8, background: cfg.theme.surfaceAlt, marginBottom: 12, fontWeight: 800 }}>
          <span>Timer: {Math.floor(mockSecs / 60)}:{String(mockSecs % 60).padStart(2, '0')}</span>
          <span>Palette: {qs.map((_, i) => (
            <button key={i} type="button" onClick={() => setMockQIdx(i)} style={{ marginLeft: 4, width: 28, height: 28, borderRadius: 6, border: `1px solid ${cfg.theme.border}`, background: mockAnswers[i] !== undefined ? '#059669' : i === mockQIdx ? cfg.theme.primary : '#FFFFFF', color: mockAnswers[i] !== undefined || i === mockQIdx ? '#FFFFFF' : '#0F172A', fontWeight: 800, cursor: 'pointer' }}>
              {i + 1}
            </button>
          ))}</span>
        </div>
        {cur && (
          <div style={{ padding: 14, borderRadius: 10, border: `1px solid ${cfg.theme.border}`, marginBottom: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>Q{mockQIdx + 1}. {cur.q}</div>
            <div style={{ display: 'grid', gap: 6 }}>
              {cur.opts.map((op, oi) => (
                <button key={oi} type="button" onClick={() => { if (!mockSubmitted) { const n = { ...mockAnswers, [mockQIdx]: oi }; setMockAnswers(n); persist({ mockAnswers: n }); } }} style={{ textAlign: 'left', padding: '8px 10px', borderRadius: 8, border: `1px solid ${mockAnswers[mockQIdx] === oi ? cfg.theme.primary : cfg.theme.border}`, background: mockAnswers[mockQIdx] === oi ? cfg.theme.surfaceAlt : 'transparent', color: cfg.theme.text, cursor: 'pointer' }}>
                  {op}
                </button>
              ))}
            </div>
          </div>
        )}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <button type="button" onClick={() => { setMockSubmitted(true); persist({ mockSubmitted: true }); }} style={{ padding: '9px 16px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
            Submit Mock (+4 / -1 Scoring)
          </button>
          {mockSubmitted && (
            <>
              <strong style={{ color: '#065F46' }}>Sample Score: {score} / {qs.length * 4} (Saved)</strong>
              <button
                type="button"
                onClick={() => {
                  setMockSubmitted(false);
                  setMockAnswers({});
                  setMockQIdx(0);
                  setMockSecs(300);
                  persist({ mockSubmitted: false, mockAnswers: {} });
                }}
                style={{ padding: '7px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: 'transparent', color: cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}
              >
                Retake Mock
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // 12. COACHING T2: Score & Sample Rank Analysis Charts by Subject
  if (kind === 'coaching-rank-charts') {
    const subs: { name: string; yours: number; cutoff: number; topper: number; estRank: string }[] = data.subjects || [];
    const activeSub = subs.find((s) => s.name === selectedSubjectChart) || subs[0];

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
          {subs.map((s) => (
            <button key={s.name} type="button" onClick={() => setSelectedSubjectChart(s.name)} style={{ padding: '6px 12px', borderRadius: 999, border: `1px solid ${activeSub.name === s.name ? cfg.theme.primary : cfg.theme.border}`, background: activeSub.name === s.name ? cfg.theme.primary : cfg.theme.surfaceAlt, color: activeSub.name === s.name ? '#FFFFFF' : cfg.theme.text, fontWeight: 700, cursor: 'pointer' }}>
              {s.name}
            </button>
          ))}
        </div>
        {activeSub && (
          <div style={{ padding: 14, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
            <div style={{ fontWeight: 800, marginBottom: 10 }}>{activeSub.name} · Estimated Rank Band: {activeSub.estRank}</div>
            {[
              { label: 'Your Sample Score', val: activeSub.yours, color: cfg.theme.primary },
              { label: 'Batch Qualifying Cutoff', val: activeSub.cutoff, color: '#D97706' },
              { label: 'Centre Topper Benchmark', val: activeSub.topper, color: '#059669' },
            ].map((b) => (
              <div key={b.label} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 700 }}><span>{b.label}</span><span>{b.val}%</span></div>
                <div style={{ height: 10, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden' }}>
                  <div style={{ width: `${b.val}%`, height: '100%', background: b.color }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 13. COACHING T3: Batch Comparison & Seat Booking
  if (kind === 'coaching-batch-booking') {
    const batches: { id: string; name: string; timing: string; hoursWk: number; seatsLeft: number }[] = data.batches || [];
    const bookedBatch: string | null = savedState?.bookedBatch || null;

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: 12 }}>
          {batches.map((b) => {
            const booked = bookedBatch === b.id;
            return (
              <div key={b.id} style={{ padding: 14, borderRadius: 10, border: `2px solid ${booked ? cfg.theme.primary : cfg.theme.border}`, background: cfg.theme.surfaceAlt }}>
                <div style={{ fontWeight: 800, color: cfg.theme.primary }}>{b.name}</div>
                <div style={{ fontSize: '0.82rem', margin: '4px 0' }}>{b.timing} · {b.hoursWk} hrs/wk</div>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted, marginBottom: 10 }}>{booked ? Math.max(0, b.seatsLeft - 1) : b.seatsLeft} seats remaining</div>
                <button type="button" onClick={() => persist({ bookedBatch: booked ? null : b.id })} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: 'none', background: booked ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  {booked ? '✓ Seat Booked (Demo)' : 'Reserve Seat'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 14. COACHING T4: Doubt Posting with Image Upload (Demo) & Reply Status
  if (kind === 'coaching-doubt-upload') {
    const list: { id: string; q: string; file: string; status: string }[] = savedState?.doubts || data.initialDoubts || [];
    const postDoubt = (e: React.FormEvent) => {
      e.preventDefault();
      if (doubtTitle.trim().length < 5) return setDoubtErr('Describe your physics/chemistry/math doubt (min 5 chars).');
      setDoubtErr(null);
      const next = [{ id: `D-${Math.floor(100 + Math.random() * 899)}`, q: clampText(doubtTitle, 110), file: doubtPhoto || 'No image attached', status: 'Queued for Mentor Reply (Demo)' }, ...list];
      persist({ doubts: next });
      setDoubtTitle('');
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <form onSubmit={postDoubt} style={{ display: 'grid', gap: 8, marginBottom: 14 }}>
          <input type="text" placeholder="Type topic / question doubt *" value={doubtTitle} onChange={(e) => setDoubtTitle(e.target.value)} style={{ padding: '9px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>
              Attach Problem Photo (Simulated):{' '}
              <input type="file" accept="image/*" onChange={(e) => setDoubtPhoto(e.target.files?.[0]?.name || 'sample_question.jpg')} />
            </label>
            <button type="submit" style={{ marginLeft: 'auto', padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
              Post Doubt (Demo)
            </button>
          </div>
          {doubtErr && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', fontWeight: 700 }}>{doubtErr}</div>}
        </form>
        <div style={{ display: 'grid', gap: 8 }}>
          {list.map((d) => (
            <div key={d.id} style={{ padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.83rem' }}>
              <strong>{d.id}:</strong> {d.q} · <span style={{ color: cfg.theme.muted }}>Attachment: {d.file}</span><br />
              <strong style={{ color: cfg.theme.primary }}>Status: {d.status}</strong>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 15. COACHING T5: Study Planner with Daily Targets
  if (kind === 'coaching-study-planner') {
    const targets: { id: string; text: string; done: boolean }[] = savedState?.targets || data.initialTargets || [];
    const addTarget = (e: React.FormEvent) => {
      e.preventDefault();
      if (targetInput.trim().length < 3) return setTargetErr('Enter a daily study target (e.g. 40 Quant DI sets).');
      setTargetErr(null);
      persist({ targets: [{ id: `T-${Date.now()}`, text: clampText(targetInput, 80), done: false }, ...targets] });
      setTargetInput('');
    };
    const toggleTarget = (id: string) => {
      persist({ targets: targets.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) });
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <form onSubmit={addTarget} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <input type="text" placeholder="Add daily study target *" value={targetInput} onChange={(e) => setTargetInput(e.target.value)} style={{ flex: '1 1 200px', padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Add Target</button>
        </form>
        {targetErr && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', fontWeight: 700, marginBottom: 8 }}>{targetErr}</div>}
        <div style={{ display: 'grid', gap: 8 }}>
          {targets.map((t) => (
            <div key={t.id} style={{ padding: 10, borderRadius: 10, border: `1px solid ${cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ textDecoration: t.done ? 'line-through' : 'none', opacity: t.done ? 0.65 : 1 }}>{t.text}</span>
              <button type="button" onClick={() => toggleTarget(t.id)} style={{ padding: '5px 10px', borderRadius: 8, border: 'none', background: t.done ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, fontSize: '0.76rem', cursor: 'pointer' }}>
                {t.done ? 'Done' : 'Complete'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 16. PRESCHOOL T1: Daily Activity Diary
  if (kind === 'preschool-activity-diary') {
    const acts: { time: string; activity: string; detail: string }[] = data.entries || [];
    const parentNotes: string[] = savedState?.parentNotes || [];
    const addDiaryNote = (e: React.FormEvent) => {
      e.preventDefault();
      if (diaryNoteInput.trim().length < 3) return setDiaryErr('Write a short parent note.');
      setDiaryErr(null);
      persist({ parentNotes: [clampText(diaryNoteInput, 120), ...parentNotes] });
      setDiaryNoteInput('');
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
          {acts.map((a) => (
            <div key={a.time} style={{ padding: 10, borderRadius: 10, background: cfg.theme.surfaceAlt }}>
              <strong style={{ color: cfg.theme.primary }}>{a.time} · {a.activity}</strong> — {a.detail}
            </div>
          ))}
        </div>
        <form onSubmit={addDiaryNote} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input type="text" placeholder="Parent reply (e.g. Early pickup 2 PM) *" value={diaryNoteInput} onChange={(e) => setDiaryNoteInput(e.target.value)} style={{ flex: '1 1 200px', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Save Note</button>
        </form>
        {diaryErr && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', marginTop: 6 }}>{diaryErr}</div>}
        {parentNotes.map((pn, i) => (
          <div key={i} style={{ marginTop: 6, padding: 8, borderRadius: 8, background: '#DCFCE7', color: '#14532D', fontSize: '0.82rem' }}>Parent Note: {pn}</div>
        ))}
      </div>
    );
  }

  // 17. PRESCHOOL T2: Meal & Nap Log
  if (kind === 'preschool-meal-nap') {
    const logs: { id: string; window: string; menu: string; nap: string }[] = data.logs || [];
    const acked: string[] = savedState?.acked || [];

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <div style={{ display: 'grid', gap: 10 }}>
          {logs.map((l) => {
            const ok = acked.includes(l.id);
            return (
              <div key={l.id} style={{ padding: 12, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <strong>{l.window}</strong><br />
                  <span style={{ fontSize: '0.84rem' }}>Meal: {l.menu} · Nap: {l.nap}</span>
                </div>
                <button type="button" onClick={() => persist({ acked: ok ? acked.filter((x) => x !== l.id) : [...acked, l.id] })} style={{ padding: '6px 12px', borderRadius: 8, border: 'none', background: ok ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                  {ok ? '✓ Acknowledged' : 'Confirm Read'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 18. PRESCHOOL T3: Authorised Pickup List
  if (kind === 'preschool-pickup-list') {
    const guardians: { id: string; name: string; rel: string; phone: string }[] = savedState?.pickups || data.initialPickups || [];
    const addGuardian = (e: React.FormEvent) => {
      e.preventDefault();
      if (pickupName.trim().length < 2) return setPickupErr('Enter guardian name.');
      if (!isValidPhone(pickupPhone)) return setPickupErr('Enter valid 8–15 digit phone.');
      setPickupErr(null);
      persist({ pickups: [...guardians, { id: `G-${Date.now()}`, name: clampText(pickupName, 40), rel: pickupRelation, phone: pickupPhone.trim() }] });
      setPickupName(''); setPickupPhone('');
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <form onSubmit={addGuardian} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <input type="text" placeholder="Guardian Name *" value={pickupName} onChange={(e) => setPickupName(e.target.value)} style={{ flex: '1 1 150px', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <select value={pickupRelation} onChange={(e) => setPickupRelation(e.target.value)} style={{ padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }}>
            <option>Grandmother</option><option>Grandfather</option><option>Uncle / Aunt</option><option>Registered Nanny</option>
          </select>
          <input type="tel" placeholder="Phone *" value={pickupPhone} onChange={(e) => setPickupPhone(e.target.value)} style={{ flex: '1 1 130px', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Add Pickup (Demo)</button>
        </form>
        {pickupErr && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', marginBottom: 8 }}>{pickupErr}</div>}
        <div style={{ display: 'grid', gap: 8 }}>
          {guardians.map((g) => (
            <div key={g.id} style={{ padding: 10, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span><strong>{g.name}</strong> ({g.rel}) · {g.phone}</span>
              <button type="button" onClick={() => persist({ pickups: guardians.filter((x) => x.id !== g.id) })} style={{ background: 'none', border: 'none', color: '#B91C1C', fontWeight: 700, cursor: 'pointer' }}>Remove</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 19. PRESCHOOL T4: Child Milestone Journal
  if (kind === 'preschool-milestone-journal') {
    const items: { id: string; domain: string; text: string; done: boolean }[] = savedState?.milestones || data.milestones || [];
    const addM = (e: React.FormEvent) => {
      e.preventDefault();
      if (milestoneNote.trim().length < 4) return;
      persist({ milestones: [{ id: `M-${Date.now()}`, domain: 'Parent Observation', text: clampText(milestoneNote, 90), done: true }, ...items] });
      setMilestoneNote('');
    };

    return (
      <div style={cStyle}>
        {HeaderBanner}
        <form onSubmit={addM} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <input type="text" placeholder="Add new milestone observation (e.g. Tied shoelaces) *" value={milestoneNote} onChange={(e) => setMilestoneNote(e.target.value)} style={{ flex: '1 1 200px', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text }} />
          <button type="submit" style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>Log Milestone</button>
        </form>
        <div style={{ display: 'grid', gap: 8 }}>
          {items.map((m) => (
            <div key={m.id} style={{ padding: 10, borderRadius: 10, background: cfg.theme.surfaceAlt, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span><strong>{m.domain}:</strong> {m.text}</span>
              <button type="button" onClick={() => persist({ milestones: items.map((x) => (x.id === m.id ? { ...x, done: !x.done } : x)) })} style={{ padding: '5px 10px', borderRadius: 8, border: 'none', background: m.done ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
                {m.done ? '★ Achieved' : 'In Progress'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 20. PRESCHOOL T5: School Visit Slot Booking
  const bookedSlot = savedState?.visitBooked || null;
  const bookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isNotPastDate(visitDate)) return setVisitErr('Visit date cannot be in the past.');
    if (!isValidPhone(visitPhone)) return setVisitErr('Enter a valid 8–15 digit phone number.');
    setVisitErr(null);
    persist({ visitBooked: { centre: visitCentre, date: visitDate, slot: visitSlot, phone: visitPhone.trim() } });
  };

  return (
    <div style={cStyle}>
      {HeaderBanner}
      <form noValidate onSubmit={bookVisit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))', gap: 10, alignItems: 'end' }}>
        <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Centre:
          <select value={visitCentre} onChange={(e) => setVisitCentre(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }}>
            {(data.centres || [{ name: 'Indiranagar Wing' }]).map((c: any) => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
        </label>
        <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Date:
          <input type="date" min={getTodayIso()} value={visitDate} onChange={(e) => setVisitDate(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
        </label>
        <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Time Slot:
          <select value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }}>
            <option>09:30 AM</option><option>11:00 AM</option><option>04:00 PM</option>
          </select>
        </label>
        <label style={{ fontSize: '0.8rem', fontWeight: 700 }}>Parent Phone:
          <input type="tel" placeholder="98400 12345 *" value={visitPhone} onChange={(e) => setVisitPhone(e.target.value)} style={{ width: '100%', padding: '8px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, color: cfg.theme.text, marginTop: 4 }} />
        </label>
        <button type="submit" style={{ padding: '9px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
          Book Visit Slot
        </button>
      </form>
      {visitErr && <div role="alert" style={{ color: '#B91C1C', fontSize: '0.8rem', marginTop: 8 }}>{visitErr}</div>}
      {bookedSlot && (
        <div role="status" style={{ marginTop: 10, padding: 10, borderRadius: 8, background: '#D1FAE5', color: '#065F46', fontSize: '0.84rem', fontWeight: 700 }}>
          ✓ Visit Pass Confirmed: {bookedSlot.centre} on {bookedSlot.date} at {bookedSlot.slot} (Saved on Refresh)
        </div>
      )}
    </div>
  );
};
