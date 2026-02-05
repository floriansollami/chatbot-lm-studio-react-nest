import { KeyboardEvent, SyntheticEvent, useMemo, useState } from 'react';

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Salut ! Pose-moi une question pour tester le modèle LM Studio.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const disabled = useMemo(() => loading || input.trim().length === 0, [loading, input]);

  const sendMessage = async () => {
    if (disabled) return;

    const userContent = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userContent }]);
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${apiBaseUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userContent }),
      });

      console.log('ttttootototoooo');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const replyText = data?.reply ?? 'Réponse vide';

      setMessages((prev) => [...prev, { role: 'assistant', content: replyText }]);
    } catch (err) {
      console.error(err);
      setError("Impossible de joindre le backend. Vérifie qu'il tourne sur le port 3000.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="page">
      <header>
        <div className="dot" />
        <div>
          <p className="eyebrow">LM Studio Demo</p>
          <h1>Chat minimal</h1>
          <p className="hint">Frontend React + backend NestJS (Fastify)</p>
        </div>
      </header>

      <main className="card">
        <div className="messages" aria-live="polite">
          {messages.map((message, idx) => (
            <div key={idx} className={`bubble ${message.role}`}>
              <span className="role">{message.role === 'user' ? 'Vous' : 'Bot'}</span>
              <p>{message.content}</p>
            </div>
          ))}
          {loading && <div className="bubble assistant">Bot est en train de répondre…</div>}
        </div>

        <form className="composer" onSubmit={handleSubmit}>
          <textarea
            value={input}
            placeholder="Écris ton message ici"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
          />
          <div className="actions">
            {error && <span className="error">{error}</span>}
            <button type="submit" disabled={disabled}>
              {loading ? 'Envoi…' : 'Envoyer'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default App;
