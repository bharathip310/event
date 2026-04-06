export default function HostPanel({
  hostUnlocked,
  hostPassword,
  onPasswordChange,
  onPasswordCheck,
  newEvent,
  onNewEventChange,
  onCreateEvent
}) {
  return (
    <section id="create-event" className="reveal">
      <div className="card host-card">
        <div className="section-header">
          <span className="eyebrow">Host tools</span>
          <h2>Secure event creation</h2>
        </div>
        {!hostUnlocked ? (
          <div className="host-panel">
            <input
              type="password"
              placeholder="Enter Host Password"
              value={hostPassword}
              onChange={onPasswordChange}
            />
            <button type="button" className="btn btn-full" onClick={onPasswordCheck}>
              Unlock host mode
            </button>
          </div>
        ) : (
          <form className="form-grid" onSubmit={onCreateEvent}>
            <input
              name="name"
              type="text"
              placeholder="Event Name"
              value={newEvent.name}
              onChange={onNewEventChange}
              required
            />
            <input
              name="college"
              type="text"
              placeholder="College Name"
              value={newEvent.college}
              onChange={onNewEventChange}
              required
            />
            <input
              name="location"
              type="text"
              placeholder="Location"
              value={newEvent.location}
              onChange={onNewEventChange}
              required
            />
            <input
              name="date"
              type="date"
              value={newEvent.date}
              onChange={onNewEventChange}
              required
            />
            <textarea
              name="description"
              placeholder="Event Description"
              value={newEvent.description}
              onChange={onNewEventChange}
            />
            <button type="submit" className="btn btn-full">
              Create Event
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
