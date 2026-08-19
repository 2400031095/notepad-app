import { useMemo, useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import NoteList from '../components/NoteList';
import EmptyState from '../components/EmptyState';

const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

function isoDateOnly(iso) {
  return new Date(iso).toDateString();
}

export default function CalendarPage() {
  const { notes, openEditNote } = useNotes();
  const [cursor, setCursor] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });
  const [selectedDate, setSelectedDate] = useState(new Date().toDateString());

  const notesByDate = useMemo(() => {
    const map = {};
    notes.forEach((n) => {
      const key = isoDateOnly(n.createdAt);
      map[key] = map[key] || [];
      map[key].push(n);
    });
    return map;
  }, [notes]);

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDow = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const today = new Date().toDateString();
  const monthLabel = cursor.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  const selectedNotes = notesByDate[selectedDate] || [];

  return (
    <div>
      <div className="page-title-row">
        <h2>🗓️ Calendar</h2>
      </div>

      <div className="calendar-wrap" style={{ marginBottom: 24 }}>
        <div className="calendar-header">
          <button className="icon-btn" onClick={() => setCursor(new Date(year, month - 1, 1))} aria-label="Previous month">
            ‹
          </button>
          <h3>{monthLabel}</h3>
          <button className="icon-btn" onClick={() => setCursor(new Date(year, month + 1, 1))} aria-label="Next month">
            ›
          </button>
        </div>
        <div className="calendar-grid">
          {DOW.map((d, i) => (
            <div className="calendar-dow" key={i}>
              {d}
            </div>
          ))}
          {cells.map((day, i) => {
            if (!day) return <div className="calendar-day empty" key={i} />;
            const dateObj = new Date(year, month, day);
            const dateStr = dateObj.toDateString();
            const hasNotes = !!notesByDate[dateStr];
            return (
              <div
                key={i}
                className={`calendar-day ${hasNotes ? 'has-notes' : ''} ${dateStr === selectedDate ? 'selected' : ''} ${
                  dateStr === today ? 'today' : ''
                }`}
                onClick={() => setSelectedDate(dateStr)}
              >
                {day}
                {hasNotes && <span className="calendar-dot" />}
              </div>
            );
          })}
        </div>
      </div>

      <NoteList
        notes={selectedNotes}
        title={`Notes on ${new Date(selectedDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`}
        onOpenNote={openEditNote}
        showSort={false}
        emptyState={<EmptyState emoji="🌷" title="Nothing written this day" description="Pick another date to browse your notes." />}
      />
    </div>
  );
}
