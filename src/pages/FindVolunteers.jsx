
import { useState } from "react";

export default function FindVolunteers() {
  const [city, setCity] = useState("");
  const [terrain, setTerrain] = useState("");
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function findVolunteers(e) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setVolunteers([]);

    try {
      const params = new URLSearchParams({ city });

      if (terrain) {
        params.append("terrain", terrain);
      }

      const response = await fetch(
        `http://localhost:8080/api/volunteers/match?${params}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Search failed");
      }

      setVolunteers(data);

      if (data.length === 0) {
        setMessage("No approved matching volunteers found.");
      }
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section">
      <div className="section-title">
        <p>COMMUNITY SUPPORT</p>
        <h2>Find Relief Volunteers</h2>
        <span>
          Find approved volunteers based on their city and terrain or skill.
        </span>
      </div>

      <form className="help-form" onSubmit={findVolunteers}>
        <div className="field-wrap">
          <label>City *</label>
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city"
            required
          />
        </div>

        <div className="field-wrap">
          <label>Terrain / Skill</label>
          <select
            value={terrain}
            onChange={(e) => setTerrain(e.target.value)}
          >
            <option value="">Any terrain or skill</option>
            <option value="Urban">Urban</option>
            <option value="Rural">Rural</option>
            <option value="Hilly / Mountain">Hilly / Mountain</option>
            <option value="First Aid">First Aid</option>
            <option value="Medical Support">Medical Support</option>
            <option value="Rescue Operations">Rescue Operations</option>
            <option value="Food Distribution">Food Distribution</option>
            <option value="Transportation">Transportation</option>
          </select>
        </div>

        <button className="submit-button" disabled={loading}>
          {loading ? "Searching..." : "Find Volunteers"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}

      {volunteers.length > 0 && (
        <div className="resource-grid">
          {volunteers.map((volunteer) => (
            <article className="resource-card" key={volunteer.volunteerId}>
              <h3>{volunteer.name}</h3>
              <p><strong>City:</strong> {volunteer.city}</p>
              <p><strong>Terrain / Skill:</strong> {volunteer.terrain}</p>
              <p><strong>Age:</strong> {volunteer.age}</p>
              <p><strong>Approval:</strong> Approved</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
