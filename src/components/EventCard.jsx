export default function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-card-top">
        <h3>{event.title}</h3>
        <span className={`status ${event.statusClass}`}>{event.status}</span>
      </div>
      <p className="event-meta">📍 {event.city}</p>
      <p className="event-meta">📅 {event.date}</p>
    </article>
  );
}
