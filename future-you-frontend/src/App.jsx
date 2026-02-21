import { Routes, Route, Link } from 'react-router-dom';
import Onboarding from './components/Onboarding';
import MetricsForm from './components/MetricsForm';
import ChatPage from './components/ChatPage';

function App() {
  return (
    <>
      <header style={{ padding: 16, borderBottom: '1px solid #ddd' }}>
        <Link to="/" style={{ fontWeight: 600, textDecoration: 'none' }}>
          Future-You Analyzer
        </Link>
      </header>

      <main style={{ padding: 24 }}>
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/new" element={<MetricsForm />} />
          <Route path="/session/:id" element={<ChatPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
