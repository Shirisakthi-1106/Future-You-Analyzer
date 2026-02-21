import { Link } from 'react-router-dom';

function Onboarding() {
  return (
    <div style={{ maxWidth: 600 }}>
      <h1>Future-You Analyzer</h1>
      <p>
        Capture today’s habits and talk to the person you’re becoming.
      </p>

      <Link
        to="/new"
        style={{
          display: 'inline-block',
          marginTop: 16,
          padding: '10px 18px',
          background: '#4f46e5',
          color: '#fff',
          borderRadius: 8,
          textDecoration: 'none'
        }}
      >
        Start Today’s Snapshot
      </Link>
    </div>
  );
}

export default Onboarding;
