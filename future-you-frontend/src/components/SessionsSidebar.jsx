import { Link } from 'react-router-dom';

function SessionsSidebar({ sessions }) {
  return (
    <aside
      style={{
        width: 240,
        borderRight: '1px solid #ddd',
        padding: 12
      }}
    >
      <h3>Sessions</h3>

      {sessions.map((s, i) => (
        <Link
          key={s._id}
          to={`/session/${s._id}`}
          style={{
            display: 'block',
            padding: 8,
            textDecoration: 'none'
          }}
        >
          Session {sessions.length - i}
        </Link>
      ))}
    </aside>
  );
}

export default SessionsSidebar;
