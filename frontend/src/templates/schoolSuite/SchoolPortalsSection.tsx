import React, { useState } from 'react';
import { SchoolConfig, SchoolPortalRole } from './schoolData';

interface PortalsProps {
  cfg: SchoolConfig;
}

export const SchoolPortalsSection: React.FC<PortalsProps> = ({ cfg }) => {
  const [selectedRole, setSelectedRole] = useState<SchoolPortalRole>('student');
  const [inputId, setInputId] = useState(cfg.portals.student.id);
  const [loggedInRole, setLoggedInRole] = useState<SchoolPortalRole | null>('student');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Isolated Student interactive homework state
  const [doneHwIds, setDoneHwIds] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    cfg.portals.student.homework.forEach((h) => {
      map[h.id] = h.done;
    });
    return map;
  });

  // Isolated Teacher interactive attendance toggle
  const [teacherPresence, setTeacherPresence] = useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {};
    cfg.portals.teacher.myStudentsSampleRoster.forEach((s) => {
      map[s.roll] = s.presentToday;
    });
    return map;
  });

  const handleRoleSwitch = (role: SchoolPortalRole) => {
    setSelectedRole(role);
    setLoginError(null);
    const defaultId =
      role === 'student'
        ? cfg.portals.student.id
        : role === 'parent'
        ? cfg.portals.parent.id
        : cfg.portals.teacher.id;
    setInputId(defaultId);
    setLoggedInRole(role);
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputId.trim().toUpperCase();
    if (!cleaned) {
      setLoginError('Enter your assigned Demo ID (or click one of the role buttons above).');
      return;
    }
    const expectedId =
      selectedRole === 'student'
        ? cfg.portals.student.id
        : selectedRole === 'parent'
        ? cfg.portals.parent.id
        : cfg.portals.teacher.id;
    if (cleaned !== expectedId.toUpperCase()) {
      setLoginError(
        `Access denied to other records. Use the ${selectedRole} Demo ID "${expectedId}" to view only that user's records.`
      );
      setLoggedInRole(null);
      return;
    }
    setLoginError(null);
    setLoggedInRole(selectedRole);
  };

  const boxStyle: React.CSSProperties = {
    background: cfg.theme.surface,
    border: `1px solid ${cfg.theme.border}`,
    borderRadius: `${cfg.theme.radius}px`,
    padding: 20,
  };

  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div style={{ padding: '12px 16px', borderRadius: 10, background: cfg.theme.surfaceAlt, border: `1px solid ${cfg.theme.border}`, fontSize: '0.84rem', color: cfg.theme.text }}>
        <strong>Demo Privacy Isolation Active:</strong> Portals use sample data only. Signing in as a Student shows only that student&apos;s own attendance, homework, timetable, and marks; signing in as a Parent shows only their own child; signing in as a Teacher shows only their assigned class.
      </div>

      {/* Role switcher + Demo Login Form */}
      <div style={boxStyle}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          {(['student', 'parent', 'teacher'] as SchoolPortalRole[]).map((role) => {
            const label =
              role === 'student'
                ? `Student Demo (${cfg.portals.student.id})`
                : role === 'parent'
                ? `Parent Demo (${cfg.portals.parent.id})`
                : `Teacher Demo (${cfg.portals.teacher.id})`;
            const active = selectedRole === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSwitch(role)}
                style={{
                  padding: '9px 15px',
                  borderRadius: 10,
                  border: `2px solid ${active ? cfg.theme.primary : cfg.theme.border}`,
                  background: active ? cfg.theme.primary : cfg.theme.surfaceAlt,
                  color: active ? '#FFFFFF' : cfg.theme.text,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {label}
              </button>
            );
          })}
          {loggedInRole && (
            <button
              type="button"
              onClick={() => { setLoggedInRole(null); setInputId(''); }}
              style={{ marginLeft: 'auto', padding: '9px 14px', borderRadius: 10, border: `1px solid ${cfg.theme.border}`, background: 'transparent', color: cfg.theme.muted, fontWeight: 700, cursor: 'pointer' }}
            >
              Sign Out
            </button>
          )}
        </div>

        <form onSubmit={handleManualLogin} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <label htmlFor="portal-id-input" style={{ fontSize: '0.84rem', fontWeight: 700, color: cfg.theme.text }}>
            Verify {selectedRole.toUpperCase()} Demo ID:
          </label>
          <input
            id="portal-id-input"
            type="text"
            value={inputId}
            maxLength={24}
            onChange={(e) => setInputId(e.target.value)}
            placeholder="e.g. STU-101"
            style={{ padding: '8px 12px', borderRadius: 8, border: `1px solid ${cfg.theme.border}`, color: cfg.theme.text, background: cfg.theme.bg }}
          />
          <button
            type="submit"
            style={{ padding: '9px 16px', borderRadius: 8, border: 'none', background: cfg.theme.primary, color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
          >
            Open My Dashboard (Demo)
          </button>
        </form>
        {loginError && (
          <div role="alert" style={{ marginTop: 10, padding: 10, borderRadius: 8, background: '#FEE2E2', color: '#991B1B', fontSize: '0.83rem', fontWeight: 600 }}>
            {loginError}
          </div>
        )}
      </div>

      {/* Strict Logged-in Record Views */}
      {loggedInRole === 'student' && (
        <div style={boxStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 14, borderBottom: `1px solid ${cfg.theme.border}`, paddingBottom: 12 }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary }}>LOGGED IN: SINGLE STUDENT RECORD ONLY</span>
              <h3 style={{ margin: '2px 0 0', fontSize: '1.25rem', color: cfg.theme.text }}>{cfg.portals.student.name}</h3>
              <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>{cfg.portals.student.grade} · {cfg.portals.student.house} · Mentor: {cfg.portals.student.mentor}</div>
            </div>
            <div style={{ padding: '8px 16px', borderRadius: 10, background: '#D1FAE5', color: '#065F46', fontWeight: 800, alignSelf: 'center' }}>
              My Attendance: {cfg.portals.student.attendancePct}%
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            <div>
              <h4 style={{ margin: '0 0 8px', color: cfg.theme.text }}>My Homework</h4>
              {cfg.portals.student.homework.map((hw) => {
                const isDone = !!doneHwIds[hw.id];
                return (
                  <div key={hw.id} style={{ padding: 10, marginBottom: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, background: cfg.theme.bg }}>
                    <div style={{ fontWeight: 700, color: cfg.theme.text, fontSize: '0.86rem' }}>{hw.subject} · Due {hw.due}</div>
                    <div style={{ fontSize: '0.82rem', color: cfg.theme.muted, margin: '4px 0 8px' }}>{hw.task}</div>
                    <button
                      type="button"
                      onClick={() => setDoneHwIds((p) => ({ ...p, [hw.id]: !p[hw.id] }))}
                      style={{ padding: '5px 10px', borderRadius: 6, border: 'none', background: isDone ? '#065F46' : cfg.theme.primary, color: '#FFFFFF', fontSize: '0.76rem', fontWeight: 700, cursor: 'pointer' }}
                    >
                      {isDone ? '✓ Completed (Click to Undo)' : 'Mark Homework Done'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div>
              <h4 style={{ margin: '0 0 8px', color: cfg.theme.text }}>My Timetable &amp; Exam Results</h4>
              {cfg.portals.student.timetable.map((t) => (
                <div key={t.day} style={{ padding: 8, marginBottom: 6, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.8rem', color: cfg.theme.text }}>
                  <strong>{t.day}:</strong> {t.p1} · {t.p2} · {t.p3} · {t.p4}
                </div>
              ))}
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginTop: 10 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${cfg.theme.border}`, textAlign: 'left', color: cfg.theme.muted }}>
                    <th style={{ padding: 6 }}>Subject</th>
                    <th style={{ padding: 6 }}>Score</th>
                    <th style={{ padding: 6 }}>Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {cfg.portals.student.examResults.map((er) => (
                    <tr key={er.subject} style={{ borderBottom: `1px solid ${cfg.theme.border}`, color: cfg.theme.text }}>
                      <td style={{ padding: 6 }}>{er.subject}</td>
                      <td style={{ padding: 6 }}>{er.term1} / {er.max}</td>
                      <td style={{ padding: 6, fontWeight: 700 }}>{er.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {loggedInRole === 'parent' && (
        <div style={boxStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 14, borderBottom: `1px solid ${cfg.theme.border}`, paddingBottom: 12 }}>
            <div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary }}>LOGGED IN: PARENT RECORD (LINKED CHILD ONLY)</span>
              <h3 style={{ margin: '2px 0 0', fontSize: '1.25rem', color: cfg.theme.text }}>{cfg.portals.parent.parentName}</h3>
              <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>Ward: {cfg.portals.parent.childName} · {cfg.portals.parent.childGrade}</div>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ padding: '7px 12px', borderRadius: 8, background: '#D1FAE5', color: '#065F46', fontWeight: 800, fontSize: '0.82rem' }}>
                Attendance: {cfg.portals.parent.childAttendancePct}%
              </span>
              <span style={{ padding: '7px 12px', borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontWeight: 800, fontSize: '0.82rem' }}>
                Term Balance: ₹{cfg.portals.parent.pendingFeeInr.toLocaleString('en-IN')} (Demo)
              </span>
            </div>
          </div>
          <p style={{ margin: '0 0 12px', padding: 10, borderRadius: 8, background: cfg.theme.surfaceAlt, color: cfg.theme.text, fontSize: '0.86rem' }}>
            <strong>Mentor Remark:</strong> {cfg.portals.parent.teacherNote}
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
            <div>
              <h4 style={{ margin: '0 0 8px', color: cfg.theme.text }}>Ward&apos;s Homework Status</h4>
              {cfg.portals.parent.childHomework.map((c) => (
                <div key={c.subject} style={{ padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginBottom: 6, fontSize: '0.82rem', color: cfg.theme.text }}>
                  <strong>{c.subject}:</strong> {c.status} ({c.due})
                </div>
              ))}
            </div>
            <div>
              <h4 style={{ margin: '0 0 8px', color: cfg.theme.text }}>Ward&apos;s Exam Report</h4>
              {cfg.portals.parent.childResults.map((r) => (
                <div key={r.subject} style={{ padding: 8, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, marginBottom: 6, fontSize: '0.82rem', color: cfg.theme.text }}>
                  <strong>{r.subject}:</strong> {r.score} — {r.remark}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {loggedInRole === 'teacher' && (
        <div style={boxStyle}>
          <div style={{ marginBottom: 14, borderBottom: `1px solid ${cfg.theme.border}`, paddingBottom: 12 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: cfg.theme.primary }}>LOGGED IN: EDUCATOR WORKSPACE (ASSIGNED CLASS ONLY)</span>
            <h3 style={{ margin: '2px 0 0', fontSize: '1.25rem', color: cfg.theme.text }}>{cfg.portals.teacher.teacherName}</h3>
            <div style={{ fontSize: '0.84rem', color: cfg.theme.muted }}>{cfg.portals.teacher.assignedClass} · {cfg.portals.teacher.subject}</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
            <div>
              <h4 style={{ margin: '0 0 8px', color: cfg.theme.text }}>Assigned Homeroom Attendance (Demo Toggle)</h4>
              {cfg.portals.teacher.myStudentsSampleRoster.map((st) => {
                const present = !!teacherPresence[st.roll];
                return (
                  <div key={st.roll} style={{ padding: 9, marginBottom: 6, borderRadius: 8, border: `1px solid ${cfg.theme.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: cfg.theme.text }}>
                    <span><strong>{st.roll}</strong> {st.name} · HW: {st.homeworkStatus}</span>
                    <button
                      type="button"
                      onClick={() => setTeacherPresence((p) => ({ ...p, [st.roll]: !p[st.roll] }))}
                      style={{ padding: '4px 10px', borderRadius: 6, border: 'none', background: present ? '#065F46' : '#B91C1C', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer', fontSize: '0.75rem' }}
                    >
                      {present ? 'Present' : 'Absent'}
                    </button>
                  </div>
                );
              })}
            </div>
            <div>
              <h4 style={{ margin: '0 0 8px', color: cfg.theme.text }}>Today&apos;s Teaching Timetable &amp; Grading</h4>
              {cfg.portals.teacher.teachingSchedule.map((ts) => (
                <div key={ts.period} style={{ padding: 8, marginBottom: 6, borderRadius: 8, background: cfg.theme.surfaceAlt, fontSize: '0.82rem', color: cfg.theme.text }}>
                  <strong>{ts.period} ({ts.time})</strong> · {ts.classRoom} — {ts.topic}
                </div>
              ))}
              {cfg.portals.teacher.gradingQueue.map((gq) => (
                <div key={gq.title} style={{ padding: 8, borderRadius: 8, background: '#FEF3C7', color: '#92400E', fontSize: '0.82rem', fontWeight: 700 }}>
                  Grading Queue: {gq.title} ({gq.pendingCount} pending in {gq.classRoom})
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
