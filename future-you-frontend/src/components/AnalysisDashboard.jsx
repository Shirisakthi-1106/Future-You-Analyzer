import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

function AnalysisDashboard({ session }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef(null);

  // Load chat when session changes
  useEffect(() => {
    setMessages(session.chatHistory || []);
  }, [session._id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    const text = inputText.trim();
    if (!text || thinking) return;

    setInputText('');
    setThinking(true);

    // Optimistic UI
    setMessages((prev) => [...prev, { sender: 'you', text }]);

    try {
      const res = await axios.post(
        'http://localhost:5000/api/analyze/reply',
        {
          sessionId: session._id,
          userText: text
        }
      );

      setMessages((prev) => [
        ...prev,
        { sender: 'future', text: res.data.reply }
      ]);
    } catch (e) {
      console.error(e);
    } finally {
      setThinking(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>
        Future-You Conversation
      </h2>

      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 16,
          background: '#ffffff',
          borderRadius: 12,
          marginBottom: 12
        }}
      >
        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent:
                m.sender === 'you' ? 'flex-end' : 'flex-start',
              marginBottom: 8
            }}
          >
            <div
              style={{
                maxWidth: '70%',
                padding: '10px 14px',
                borderRadius: 16,
                background:
                  m.sender === 'you' ? '#4f46e5' : '#f1f5f9',
                color: m.sender === 'you' ? '#fff' : '#111'
              }}
            >
              {m.text}
            </div>
          </div>
        ))}
        {thinking && (
          <div style={{ fontSize: 12, color: '#6b7280' }}>
            Future-you is thinking…
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="Type your message…"
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: 999,
            border: '1px solid #d1d5db'
          }}
        />
        <button
          onClick={sendMessage}
          disabled={thinking}
          style={{
            padding: '10px 18px',
            borderRadius: 999,
            border: 'none',
            background: '#4f46e5',
            color: '#fff',
            fontWeight: 500
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default AnalysisDashboard;
