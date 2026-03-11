import EventCard from "./Components/EventCard.tsx";
import "./App.css";

const events = [
  {
    eventName: "Tech Symposium 2026",
    venue: "Engineering Hall, Room 301",
    date: "March 20, 2026",
    organizer: "School of Information Technology",
    capacity: 120,
    registeredStudents: ["Reyes, Maria", "Cruz, Juan", "Santos, Ana", "Dela Cruz, Pedro", "Bautista, Liza"],
  },
  {
    eventName: "Leadership Seminar",
    venue: "University Auditorium",
    date: "April 5, 2026",
    organizer: "Office of Student Affairs",
    capacity: 200,
    registeredStudents: ["Garcia, Carlo", "Mendoza, Rosa", "Torres, Ben", "Ramos, Celia"],
  },
  {
    eventName: "Sports Fest",
    venue: "University Gymnasium",
    date: "April 18–20, 2026",
    organizer: "University Athletics Office",
    capacity: 500,
    registeredStudents: ["Villanueva, Marco", "Castillo, Nia", "Flores, Diego", "Aguilar, Kim", "Navarro, Pat"],
  },
];

function App() {
  return (
    <>
      <header className="dashboard-header">
        <h1>University Event Registration Dashboard</h1>
        <p>University of Baguio — School of Information Technology</p>
      </header>

      <main className="dashboard-main">
        <section className="event-list">
          <h2>Upcoming Events</h2>
          {events.map((event) => (
            <EventCard key={event.eventName} {...event} />
          ))}
        </section>
      </main>
    </>
  );
}

export default App;