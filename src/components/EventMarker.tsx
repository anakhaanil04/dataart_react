import React from 'react';
import { EventItem } from './types/EventItem.ts';

interface EventMarkerProps {
  event: EventItem;
  onSelect: () => void;
}

const EventMarker: React.FC<EventMarkerProps> = ({ event, onSelect }) => {
  return (
    <div style={{ textAlign: "center", position: "relative", flex: 1, zIndex: 1 }} onClick={onSelect}>
      <div style={{ width: "20px", height: "20px", backgroundColor: "red", borderRadius: "50%", margin: "0 auto", cursor: "pointer" }}></div>
      <h3 style={{ marginTop: "0.5rem", fontSize: "1rem" }}>{event.year}</h3>
      <p>{event.title}</p>
      <img src={event.imageURL} alt={event.title} style={{ maxWidth: "80px", marginTop: "0.5rem" }} />
    </div>
  );
};

export default EventMarker;
