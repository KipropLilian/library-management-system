import { useState } from 'react';

// The backend has no spaces or bookings endpoints yet, so this list is defined here.
const SPACES = [
  { id: 'study-a', name: 'Study Room A (4 seats)' },
  { id: 'study-b', name: 'Study Room B (6 seats)' },
  { id: 'quiet-hall', name: 'Quiet Reading Hall' },
  { id: 'media-lab', name: 'Media Lab (2 workstations)' },
];

const EMPTY_FORM = { spaceId: '', date: '', startTime: '', endTime: '' };

function todayIso() {
  // en-CA formats the date as YYYY-MM-DD in the user's local time zone.
  return new Date().toLocaleDateString('en-CA');
}

function validate(form) {
  if (!form.spaceId) return 'Choose a space.';
  if (!form.date) return 'Choose a date.';
  if (form.date < todayIso()) return 'The date cannot be in the past.';
  if (!form.startTime || !form.endTime) return 'Choose a start and end time.';
  if (form.endTime <= form.startTime) return 'The end time must be after the start time.';
  return null;
}

export default function SpaceBookingPage() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState(null);
  const [confirmed, setConfirmed] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setConfirmed(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const problem = validate(form);
    if (problem) {
      setError(problem);
      setConfirmed(null);
      return;
    }
    setError(null);
    const space = SPACES.find((s) => s.id === form.spaceId);
    setConfirmed({ ...form, spaceName: space.name });
    setForm(EMPTY_FORM);
  }

  return (
    <div className="booking-card">
      <h1>Book a space</h1>
      <form className="stack" onSubmit={handleSubmit}>
        <label className="field">
          Space
          <select name="spaceId" value={form.spaceId} onChange={handleChange} required>
            <option value="">Choose a space</option>
            {SPACES.map((space) => (
              <option key={space.id} value={space.id}>
                {space.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Date
          <input
            type="date"
            name="date"
            value={form.date}
            min={todayIso()}
            onChange={handleChange}
            required
          />
        </label>
        <div className="two-col">
          <label className="field">
            Start time
            <input type="time" name="startTime" value={form.startTime} onChange={handleChange} required />
          </label>
          <label className="field">
            End time
            <input type="time" name="endTime" value={form.endTime} onChange={handleChange} required />
          </label>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="primary">Request booking</button>
      </form>

      {confirmed && (
        <div className="notice" role="status">
          <strong>Booking requested</strong>
          <p>
            {confirmed.spaceName} on {confirmed.date}, {confirmed.startTime} to {confirmed.endTime}.
          </p>
          <p className="muted">
            Bookings aren't saved to the server yet, so this request is shown here only.
          </p>
        </div>
      )}
    </div>
  );
}
