import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function MetricsForm() {
  const navigate = useNavigate();
  const [sleep, setSleep] = useState(7);
  const [screen, setScreen] = useState(4);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch('http://localhost:5000/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sleepHours: sleep,
        screenTime: screen
      })
    });

    const session = await res.json();
    navigate(`/session/${session._id}`);
  };

  return (
    <div style={{ maxWidth: 500 }}>
      <h2>Today’s Snapshot</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Sleep Hours
          <input
            type="number"
            value={sleep}
            onChange={(e) => setSleep(e.target.value)}
          />
        </label>

        <br /><br />

        <label>
          Screen Time
          <input
            type="number"
            value={screen}
            onChange={(e) => setScreen(e.target.value)}
          />
        </label>

        <br /><br />

        <button type="submit">Continue</button>
      </form>
    </div>
  );
}

export default MetricsForm;
