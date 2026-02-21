import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import SessionsSidebar from './SessionsSidebar';
import AnalysisDashboard from './AnalysisDashboard';

function ChatPage() {
  const { id } = useParams();
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/sessions')
      .then((res) => res.json())
      .then(setSessions);
  }, []);

  useEffect(() => {
    if (!id) return;
    fetch(`http://localhost:5000/api/sessions/${id}`)
      .then((res) => res.json())
      .then(setCurrentSession);
  }, [id]);

  if (!currentSession) return <p>Loading…</p>;

  return (
    <div style={{ display: 'flex', height: '80vh' }}>
      <SessionsSidebar sessions={sessions} />

      <div style={{ flex: 1, padding: 24 }}>
        <AnalysisDashboard session={currentSession} />
      </div>
    </div>
  );
}

export default ChatPage;
