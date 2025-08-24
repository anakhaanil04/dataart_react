import React from 'react';
import { EventItem } from './types/EventItem.ts';

interface EventModalProps {
  event: EventItem | null;
  onClose: () => void;
}

const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  if (!event) return null;

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0, 0, 0, 0.6)", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ background: "#fff", padding: "2rem", borderRadius: "8px", maxWidth: "400px", textAlign: "center" }}>
        <button onClick={onClose} style={{ float: "right", background: "transparent", border: "none", fontSize: "1.5rem" }}>×</button>
        <h2>{event.title}</h2>
        <p>{event.year}</p>
        <img src={event.imageURL} alt={event.title} style={{ maxWidth: "200px" }} />
        <p>{event.description}</p>
      </div>
    </div>
  );
};

export default EventModal;
