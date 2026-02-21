import { useNavigate } from 'react-router-dom';

function Landing() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        maxWidth: 720,
        margin: '120px auto',
        textAlign: 'center'
      }}
    >
      <h1 style={{ fontSize: 40, marginBottom: 16 }}>
        Talk to the person you’re becoming.
      </h1>

      <p style={{ fontSize: 18, color: '#4b5563', marginBottom: 32 }}>
        Capture today’s habits. Hear what future-you thinks.
        <br />
        Make small changes that compound.
      </p>

      <button
        onClick={() => navigate('/new')}
        style={{
          padding: '14px 28px',
          fontSize: 16,
          fontWeight: 600,
          borderRadius: 999,
          border: 'none',
          background: '#4f46e5',
          color: '#ffffff',
          cursor: 'pointer'
        }}
      >
        Start today’s snapshot
      </button>

      <p style={{ marginTop: 12, fontSize: 13, color: '#6b7280' }}>
        Takes ~2 minutes. No login.
      </p>
    </div>
  );
}

export default Landing;
