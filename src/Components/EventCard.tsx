import { useState } from "react";
import StudentList from "./StudentList";

type EventCardProps = {
  eventName: string;
  venue: string;
  date: string;
  organizer: string;
  capacity: number;
  registeredStudents: string[];
};

function EventCard({ eventName, venue, date, organizer, capacity, registeredStudents }: EventCardProps) {
  const [showStudents, setShowStudents] = useState(false);

  return (
    <div className="event-card">
      <h2>{eventName}</h2>
      <p><strong>Venue:</strong> {venue}</p>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Organizer:</strong> {organizer}</p>
      <p><strong>Capacity:</strong> {capacity}</p>
      <p><strong>Registered:</strong> {registeredStudents.length} students</p>

      <button onClick={() => setShowStudents(!showStudents)}>
        {showStudents ? "Hide Students" : "Show Students"}
      </button>

      {showStudents && <StudentList students={registeredStudents} />}
    </div>
  );
}

export default EventCard;