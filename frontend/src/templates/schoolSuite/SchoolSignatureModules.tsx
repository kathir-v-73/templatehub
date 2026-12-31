import React, { useState } from 'react';
import { clampText } from '../shared/templateUtils';
import { ClubItem, HouseStanding, OnlineAssignment, SchoolConfig } from './schoolData';
import type { SchoolImageSet } from './schoolImages';
import { T5_I18N, SchoolLang } from './schoolI18n';

interface SignatureProps {
  cfg: SchoolConfig;
  imgs: SchoolImageSet;
  lang: SchoolLang;
  showVisual?: boolean;
  onNavigate?: (page: any) => void;
}

export const SchoolSignatureModules: React.FC<SignatureProps> = ({ cfg, imgs, lang, showVisual = true }) => {
  // 1. T1 Classic Academy: House System & Merit Leaderboard
  const [houses, setHouses] = useState<HouseStanding[]>(cfg.houses || []);
  const [houseAwardTarget, setHouseAwardTarget] = useState(cfg.houses?.[0]?.id || 'phoenix');
  const [houseAwardCategory, setHouseAwardCategory] = useState<'academicPts' | 'sportsPts' | 'artsPts'>('academicPts');
  const [houseAwardMsg, setHouseAwardMsg] = useState<string | null>(null);

  // 2. T2 Little Learners: Parent Daily Activity Diary
  const [diaryIdx, setDiaryIdx] = useState(0);
  const [parentReply, setParentReply] = useState('');
  const [savedReplies, setSavedReplies] = useState<Record<string, string[]>>({});
  const [replyError, setReplyError] = useState<string | null>(null);

  // 3. T3 Smart School: Online Classes & Assignment Submission
  const [joinedRoom, setJoinedRoom] = useState<string | null>(null);
  const [assignments, setAssignments] = useState<OnlineAssignment[]>(cfg.assignments || []);
  const [submissionLink, setSubmissionLink] = useState<Record<string, string>>({});
  const [submittingAsgId, setSubmittingAsgId] = useState<string | null>(null);
  const [asgError, setAsgError] = useState<string | null>(null);

  // 4. T4 Sports & Arts: Club & Activity Registration
  const [clubCat, setClubCat] = useState<'All' | ClubItem['category']>('All');
  const [clubs, setClubs] = useState<ClubItem[]>(cfg.clubs || []);
  const [registeredClubIds, setRegisteredClubIds] = useState<string[]>(['c1']);
  const [clubNotice, setClubNotice] = useState<string | null>(null);

  // 5. T5 International School: 6-Zone Virtual Campus Tour
  const [activeTourId, setActiveTourId] = useState(cfg.tourZones?.[0]?.id || 'tz1');

  const cardStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: `${cfg.theme.radius}px`,
    padding: 20,
  };

  if (cfg.specialFeature === 'house-leaderboard') {
    const sorted = [...houses].sort(
      (a, b) => (b.academicPts + b.sportsPts + b.artsPts) - (a.academicPts + a.sportsPts + a.artsPts)
    );
    const awardPoints = () => {
      setHouses((prev) =>
        prev.map((h) =>
          h.id === houseAwardTarget
            ? { ...h, [houseAwardCategory]: h[houseAwardCategory] + 10 }
            : h
        )
      );
      const name = houses.find((h) => h.id === houseAwardTarget)?.name || 'House';
      setHouseAwardMsg(`+10 Merit Points awarded to ${name} (Sample Demo Update).`);
    };

    return (
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: cfg.theme.accent }}>
              Heritage Signature · Live Merit Standings
            </span>
            <h3 style={{ margin: '4px 0 0', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem', color: cfg.theme.text }}>
              Inter-House Shield &amp; Merit Leaderboard
            </h3>
          </div>
          {showVisual && (
            <img
              src={imgs.uniqueFeatureVisual}
              alt="Four Heritage Academy House Shields Illustration"
              loading="lazy"
              decoding="async"
              style={{ width: 160, height: 100, objectFit: 'cover', borderRadius: 8, border: `1px solid ${cfg.theme.border}` }}
            />
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12, marginBottom: 18 }}>
          {sorted.map((h, idx) => {
            const total = h.academicPts + h.sportsPts + h.artsPts;
            return (
              <div key={h.id} style={{ padding: 14, borderRadius: 10, border: `2px solid ${idx === 0 ? h.color : cfg.theme.border}`, background: cfg.theme.surfaceAlt }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontWeight: 800, color: h.color }}>{idx + 1}. {h.name}</span>
                  <strong style={{ fontSize: '1.1rem', color: cfg.theme.text }}>{total} pts</strong>
                </div>
                <div style={{ fontSize: '0.78rem', color: cfg.theme.muted, fontStyle: 'italic', marginBottom: 8 }}>"{h.motto}" · Captain: {h.captainSample}</div>
                <div style={{ fontSize: '0.76rem', color: cfg.theme.text, display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                  <span>Acad: {h.academicPts}</span>
                  <span>Sports: {h.sportsPts}</span>
                  <span>Arts: {h.artsPts}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', padding: 12, background: cfg.theme.surfaceAlt, borderRadius: 10 }}>
          <label htmlFor="house-award-sel" style={{ fontSize: '0.82rem', fontWeight: 700, color: cfg.theme.text }}>
            Teacher House Point Simulator:
          </label>
          <select
            id="house-award-sel"
            value={houseAwardTarget}
            onChange={(e) => setHouseAwardTarget(e.target.value)}
            style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surface, color: cfg.theme.text }}
          >
            {houses.map((h) => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </select>
          <select
            aria-label="Merit category"
            value={houseAwardCategory}
            onChange={(e) => setHouseAwardCategory(e.target.value as any)}
            style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.surface, color: cfg.theme.text }}
          >
            <option value="academicPts">Academic Merit (+10)</option>
            <option value="sportsPts">Track &amp; Field (+10)</option>
            <option value="artsPts">Debate &amp; Choir (+10)</option>
          </select>
          <button
            type="button"
            onClick={awardPoints}
            style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
          >
            + Award 10 Points (Demo)
          </button>
          {houseAwardMsg && (
            <span role="status" style={{ fontSize: '0.82rem', fontWeight: 700, color: '#047857' }}>
              {houseAwardMsg}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (cfg.specialFeature === 'parent-daily-diary') {
    const entries = cfg.diaryEntries || [];
    const current = entries[diaryIdx] || entries[0];
    if (!current) return null;

    const handleAddReply = (e: React.FormEvent) => {
      e.preventDefault();
      if (!parentReply.trim()) {
        setReplyError('Please enter a short parent note before sending.');
        return;
      }
      setReplyError(null);
      setSavedReplies((prev) => ({
        ...prev,
        [current.childId]: [...(prev[current.childId] || []), clampText(parentReply.trim(), 160)],
      }));
      setParentReply('');
    };

    return (
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.accent, textTransform: 'uppercase' }}>
              Parent Daily Care Connection · Sample Child Log
            </span>
            <h3 style={{ margin: '4px 0 0', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem', color: cfg.theme.text }}>
              Parent Daily Activity Diary
            </h3>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {entries.map((ent, idx) => (
              <button
                key={ent.childId}
                type="button"
                onClick={() => { setDiaryIdx(idx); setReplyError(null); }}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  border: `2px solid ${idx === diaryIdx ? cfg.theme.primary : cfg.theme.border}`,
                  background: idx === diaryIdx ? cfg.theme.primary : cfg.theme.surfaceAlt,
                  color: idx === diaryIdx ? '#FFFFFF' : cfg.theme.text,
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                }}
              >
                {ent.childLabel}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, alignItems: 'start' }}>
          <div>
            {showVisual && (
              <img
                src={imgs.uniqueFeatureVisual}
                alt="Playful Parent Daily Activity Diary Board Illustration"
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: 185, objectFit: 'cover', borderRadius: 16, border: `2px solid ${cfg.theme.border}`, marginBottom: 12 }}
              />
            )}
            <div style={{ padding: 12, borderRadius: 12, background: cfg.theme.surfaceAlt, fontSize: '0.84rem', color: cfg.theme.text }}>
              <div><strong>Classroom:</strong> {current.ageGroup} · {current.dateLabel}</div>
              <div><strong>Mood:</strong> {current.mood}</div>
              <div><strong>Nutrition:</strong> {current.mealStatus}</div>
              <div><strong>Rest:</strong> {current.napWindow}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {current.activities.map((act) => (
              <div key={act.time} style={{ padding: 12, borderRadius: 14, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 800, color: cfg.theme.primary }}>
                  <span>{act.time} · {act.icon}</span>
                </div>
                <div style={{ fontWeight: 700, color: cfg.theme.text, marginTop: 2 }}>{act.title}</div>
                <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>{act.detail}</div>
              </div>
            ))}
            <div style={{ padding: 12, borderRadius: 12, background: '#E0F2FE', color: '#0C4A6E', fontSize: '0.84rem' }}>
              <strong>Educator Observation:</strong> {current.teacherObservation}
            </div>
            <form onSubmit={handleAddReply} style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <input
                type="text"
                aria-label="Send quick reply note to classroom teacher"
                placeholder="Write parent reply (e.g. Pickup at 3:15 PM by Grandma)..."
                value={parentReply}
                maxLength={160}
                onChange={(e) => setParentReply(e.target.value)}
                style={{ flex: '1 1 200px', padding: '9px 12px', borderRadius: 12, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.surface }}
              />
              <button
                type="submit"
                style={{ padding: '9px 16px', borderRadius: 12, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
              >
                Post Parent Note (Demo)
              </button>
            </form>
            {replyError && <div role="alert" style={{ fontSize: '0.8rem', color: '#B91C1C', fontWeight: 600 }}>{replyError}</div>}
            {(savedReplies[current.childId] || []).map((note, i) => (
              <div key={i} style={{ padding: '8px 12px', borderRadius: 10, background: '#DCFCE7', color: '#14532D', fontSize: '0.82rem' }}>
                <strong>Parent Note Logged:</strong> {note}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (cfg.specialFeature === 'online-classes-assignments') {
    const handleSubmitAsg = (id: string) => {
      if (submittingAsgId) return;
      const val = (submissionLink[id] || '').trim();
      if (!val || val.length < 4) {
        setAsgError('Enter a sample filename (e.g. lab_report.pdf) or demo project link before submitting.');
        return;
      }
      setAsgError(null);
      setSubmittingAsgId(id);
      setTimeout(() => {
        setAssignments((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status: 'Submitted (Demo)' } : a))
        );
        setSubmittingAsgId(null);
      }, 220);
    };

    return (
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>
              Hybrid Classroom LMS · Sample Schedule
            </span>
            <h3 style={{ margin: '4px 0 0', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem', color: cfg.theme.text }}>
              Online Classes &amp; Assignment Submission
            </h3>
          </div>
          {showVisual && (
            <img
              src={imgs.uniqueFeatureVisual}
              alt="Smart School Digital Classroom Desk Illustration"
              loading="lazy"
              decoding="async"
              style={{ width: 170, height: 104, objectFit: 'cover', borderRadius: 10, border: `1px solid ${cfg.theme.border}` }}
            />
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 12, marginBottom: 18 }}>
          {(cfg.liveClasses || []).map((cls) => (
            <div key={cls.id} style={{ padding: 14, borderRadius: 12, background: cfg.theme.surfaceAlt, border: `1px solid ${cfg.theme.border}` }}>
              <div style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.primary }}>{cls.time} · {cls.grade}</div>
              <div style={{ fontWeight: 700, color: cfg.theme.text, margin: '4px 0' }}>{cls.subject}</div>
              <div style={{ fontSize: '0.8rem', color: cfg.theme.muted, marginBottom: 10 }}>{cls.faculty} · Room {cls.roomLink}</div>
              <button
                type="button"
                onClick={() => setJoinedRoom(`${cls.subject} (${cls.roomLink})`)}
                style={{ padding: '7px 12px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}
              >
                Join Live Stream (Demo)
              </button>
            </div>
          ))}
        </div>

        {joinedRoom && (
          <div role="dialog" aria-modal="true" style={{ padding: 14, marginBottom: 16, borderRadius: 12, background: '#0F172A', color: '#FFFFFF', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <strong>Live Demo Stream Connected:</strong> {joinedRoom} · Screen-share &amp; captions active (Simulated Classroom Audio/Video)
            </div>
            <button
              type="button"
              onClick={() => setJoinedRoom(null)}
              style={{ padding: '6px 12px', borderRadius: 8, border: '1px solid #475569', background: '#1E293B', color: '#FFFFFF', cursor: 'pointer', fontWeight: 700 }}
            >
              Leave Stream
            </button>
          </div>
        )}

        <h4 style={{ margin: '0 0 10px', color: cfg.theme.text }}>Assignment Submissions Queue</h4>
        {asgError && <div role="alert" style={{ padding: 8, marginBottom: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.82rem', fontWeight: 600 }}>{asgError}</div>}
        <div style={{ display: 'grid', gap: 10 }}>
          {assignments.map((a) => (
            <div key={a.id} style={{ padding: 14, borderRadius: 12, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: '1 1 240px' }}>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: cfg.theme.accent }}>{a.subject} · Due {a.dueDate} · {a.points} Pts</div>
                <div style={{ fontWeight: 700, color: cfg.theme.text }}>{a.title}</div>
                <div style={{ fontSize: '0.78rem', color: cfg.theme.muted }}>Mentor: {a.teacher}</div>
              </div>
              {a.status === 'Submitted (Demo)' ? (
                <span style={{ padding: '6px 12px', borderRadius: 999, background: '#D1FAE5', color: '#065F46', fontWeight: 800, fontSize: '0.78rem' }}>
                  ✓ Submitted (Demo)
                </span>
              ) : (
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    aria-label={`Sample submission file for ${a.title}`}
                    placeholder="e.g. circuit_v1.pdf"
                    value={submissionLink[a.id] || ''}
                    maxLength={80}
                    onChange={(e) => setSubmissionLink((p) => ({ ...p, [a.id]: e.target.value }))}
                    style={{ padding: '7px 10px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.surface }}
                  />
                  <button
                    type="button"
                    disabled={submittingAsgId === a.id}
                    onClick={() => handleSubmitAsg(a.id)}
                    style={{ padding: '8px 14px', borderRadius: 8, border: 'none', background: cfg.theme.accent, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
                  >
                    {submittingAsgId === a.id ? 'Uploading...' : 'Submit (Demo)'}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cfg.specialFeature === 'club-registration') {
    const categories: ('All' | ClubItem['category'])[] = ['All', 'Athletics', 'Performing Arts', 'Visual Arts', 'STEM'];
    const filteredClubs = clubCat === 'All' ? clubs : clubs.filter((c) => c.category === clubCat);

    const toggleRegister = (club: ClubItem) => {
      if (registeredClubIds.includes(club.id)) {
        setRegisteredClubIds((prev) => prev.filter((id) => id !== club.id));
        setClubs((prev) => prev.map((c) => (c.id === club.id ? { ...c, seatsLeft: c.seatsLeft + 1 } : c)));
        setClubNotice(`Cancelled seat in ${club.name}.`);
        return;
      }
      if (club.seatsLeft <= 0) {
        setClubNotice(`${club.name} is full right now.`);
        return;
      }
      const conflict = clubs.find(
        (other) => registeredClubIds.includes(other.id) && other.scheduleSlot === club.scheduleSlot
      );
      if (conflict) {
        setClubNotice(`Schedule clash with "${conflict.name}" (${club.scheduleSlot}). Pick another time slot.`);
        return;
      }
      setRegisteredClubIds((prev) => [...prev, club.id]);
      setClubs((prev) => prev.map((c) => (c.id === club.id ? { ...c, seatsLeft: Math.max(0, c.seatsLeft - 1) } : c)));
      setClubNotice(`Demo Pass Confirmed for ${club.name} (${club.scheduleSlot}).`);
    };

    return (
      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary, textTransform: 'uppercase' }}>
              Varsity Squads &amp; Conservatory · Seat Capacity Demo
            </span>
            <h3 style={{ margin: '4px 0 0', fontFamily: cfg.theme.headingFont, fontSize: '1.45rem', color: cfg.theme.text }}>
              Club &amp; Activity Registration
            </h3>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setClubCat(cat)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: `1px solid ${clubCat === cat ? cfg.theme.primary : cfg.theme.border}`,
                  background: clubCat === cat ? cfg.theme.primary : cfg.theme.surfaceAlt,
                  color: clubCat === cat ? '#FFFFFF' : cfg.theme.text,
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {clubNotice && (
          <div role="status" style={{ padding: '10px 14px', borderRadius: 10, background: cfg.theme.surfaceAlt, border: `1px solid ${cfg.theme.primary}`, color: cfg.theme.text, fontWeight: 700, fontSize: '0.85rem', marginBottom: 14 }}>
            {clubNotice}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
          {filteredClubs.map((club) => {
            const isJoined = registeredClubIds.includes(club.id);
            return (
              <div key={club.id} style={{ padding: 14, borderRadius: 12, border: `2px solid ${isJoined ? cfg.theme.primary : cfg.theme.border}`, background: cfg.theme.bg }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: cfg.theme.primary }}>{club.category}</div>
                <div style={{ fontWeight: 800, color: cfg.theme.text, margin: '4px 0' }}>{club.name}</div>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted }}>{club.scheduleSlot}</div>
                <div style={{ fontSize: '0.8rem', color: cfg.theme.muted, marginBottom: 10 }}>Coach: {club.coach} · <strong>{club.seatsLeft} / {club.maxSeats}</strong> seats left</div>
                <button
                  type="button"
                  onClick={() => toggleRegister(club)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 8,
                    border: 'none',
                    background: isJoined ? '#065F46' : cfg.theme.primary,
                    color: '#FFFFFF',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {isJoined ? '✓ Registered (Click to Drop)' : 'Reserve Club Spot (Demo)'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 5. T5 International School: Interactive Virtual Campus Tour
  const zones = cfg.tourZones || [];
  const activeZone = zones.find((z) => z.id === activeTourId) || zones[0];
  const t5Text = T5_I18N[lang];
  if (!activeZone) return null;

  return (
    <div style={cardStyle}>
      <div style={{ marginBottom: 14 }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.accent, textTransform: 'uppercase' }}>
          Interactive Eco-Campus Walkthrough · {zones.length} Stops
        </span>
        <h3 style={{ margin: '4px 0 0', fontFamily: cfg.theme.headingFont, fontSize: '1.35rem', color: cfg.theme.text }}>
          {t5Text.sectionTitles.tourHeading}
        </h3>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        {zones.map((z, idx) => (
          <button
            key={z.id}
            type="button"
            onClick={() => setActiveTourId(z.id)}
            style={{
              padding: '8px 12px',
              borderRadius: 10,
              border: `1px solid ${activeZone.id === z.id ? cfg.theme.primary : cfg.theme.border}`,
              background: activeZone.id === z.id ? cfg.theme.primary : cfg.theme.surfaceAlt,
              color: activeZone.id === z.id ? '#FFFFFF' : cfg.theme.text,
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer',
            }}
          >
            {idx + 1}. {z.zoneName}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: showVisual ? 'repeat(auto-fit, minmax(250px, 1fr))' : '1fr', gap: 16, alignItems: 'center' }}>
        {showVisual && (
          <img
            src={imgs.uniqueFeatureVisual}
            alt={activeZone.zoneName}
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 14, border: `1px solid ${cfg.theme.border}` }}
          />
        )}
        <div>
          <div style={{ fontSize: '0.78rem', fontWeight: 800, color: cfg.theme.accent }}>{activeZone.floor}</div>
          <h4 style={{ margin: '4px 0 8px', fontSize: '1.2rem', color: cfg.theme.text }}>{activeZone.zoneName}</h4>
          <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: cfg.theme.muted, lineHeight: 1.55 }}>{activeZone.description}</p>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.85rem', color: cfg.theme.text, display: 'grid', gap: 6 }}>
            {activeZone.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
