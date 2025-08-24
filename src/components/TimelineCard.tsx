import "./TimelineCard.css";

function TimelineCard({ event }) {
  return (
    <div className="timeline-card">
      <h3>{event.title}</h3>
      <p>{event.date}</p>
      <p>{event.description}</p>
    </div>
  );
}

export default TimelineCard;
