import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [events, setEvents] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchEvents();
  }, []);

  // 🔄 Fetch all events
  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events", {
        headers: { Authorization: token }
      });
      setEvents(res.data);
    } catch (err) {
      console.log(err);
      alert("Error fetching events");
    }
  };

  // ➕ Create Event
  const createEvent = async () => {
    const title = prompt("Enter event title");
    if (!title) return;

    try {
      await axios.post(
        "http://localhost:5000/api/events",
        { title, participants: [] },
        { headers: { Authorization: token } }
      );
      fetchEvents();
    } catch (err) {
      alert("Error creating event");
    }
  };

  // 👤 Add Participant
  const addParticipant = async (eventId) => {
    const name = prompt("Enter participant name");
    if (!name) return;

    try {
      await axios.post(
        `http://localhost:5000/api/events/${eventId}/participant`,
        { name },
        { headers: { Authorization: token } }
      );
      fetchEvents();
    } catch (err) {
      alert("Error adding participant");
    }
  };

  // ⭐ Add Score
  const addScore = async (eventId, index) => {
    const judge = prompt("Judge name");
    const score = parseInt(prompt("Score"));

    if (!judge || isNaN(score)) return;

    try {
      await axios.post(
        `http://localhost:5000/api/events/${eventId}/score/${index}`,
        { judge, score },
        { headers: { Authorization: token } }
      );
      fetchEvents();
    } catch (err) {
      alert("Error adding score");
    }
  };

  // 🧮 Calculate Total Score
  const getTotal = (scores) => {
    return scores.reduce((acc, s) => acc + s.score, 0);
  };

  // 🏆 Sort leaderboard
  const getLeaderboard = (participants) => {
    return [...participants].sort(
      (a, b) => getTotal(b.scores) - getTotal(a.scores)
    );
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center">
        EvalDesk Dashboard
      </h2>

      {/* Create Event Button */}
      <div className="text-center">
        <button
          className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600"
          onClick={createEvent}
        >
          + Create Event
        </button>
      </div>

      {/* Events */}
      <div className="mt-6">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-white p-5 rounded-xl shadow-md mb-6"
          >
            <h3 className="text-xl font-semibold">{event.title}</h3>

            {/* Add Participant */}
            <button
              className="bg-blue-500 text-white px-3 py-1 rounded mt-3 hover:bg-blue-600"
              onClick={() => addParticipant(event._id)}
            >
              Add Participant
            </button>

            {/* Participants List */}
            <div className="mt-4">
              {event.participants.length === 0 && (
                <p className="text-gray-500">No participants yet</p>
              )}

              {event.participants.map((p, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b py-2"
                >
                  <span>
                    {p.name} | Total: {getTotal(p.scores)}
                  </span>

                  <button
                    className="bg-purple-500 text-white px-3 py-1 rounded hover:bg-purple-600"
                    onClick={() => addScore(event._id, i)}
                  >
                    Add Score
                  </button>
                </div>
              ))}
            </div>

            {/* Leaderboard */}
            <div className="mt-5">
              <h4 className="font-bold text-lg">🏆 Leaderboard</h4>

              {event.participants.length === 0 ? (
                <p className="text-gray-500">No data</p>
              ) : (
                getLeaderboard(event.participants).map((p, i) => (
                  <p key={i} className="mt-1">
                    {i + 1}. {p.name} — {getTotal(p.scores)}
                  </p>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;