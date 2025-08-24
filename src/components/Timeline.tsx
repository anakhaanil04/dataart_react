import React from 'react';
import EventMarker from './EventMarker.tsx';
import { EventItem } from './types/EventItem.ts';

interface TimelineProps {
  events: EventItem[];
  onSelectEvent: (event: EventItem) => void;
}

const Timeline: React.FC<TimelineProps> = ({ events, onSelectEvent }) => {
  return (
    <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", margin: "3rem auto", maxWidth: "1200px", padding: "2rem" }}>
      <div style={{ content: '', position: "absolute", top: "40px", left: 0, width: "100%", height: "4px", backgroundColor: "red", zIndex: 0 }} />
      {events.map((event, index) => (
        <EventMarker key={index} event={event} onSelect={() => onSelectEvent(event)} />
      ))}
    </div>
  );
};

export default Timeline;
