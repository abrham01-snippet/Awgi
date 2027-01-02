import { useState } from 'react';
import { Link, useParams } from 'react-router';
import MessageList from '../components/MessageList.jsx';
import MessageInput from '../components/MessageInput.jsx';

function Explain() {
  const { subjectId } = useParams();
  const [messages, setMessages] = useState([]);

  const handleSend = (content) => {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'user', content }]);

    setTimeout(() => {
      const reply = { id: crypto.randomUUID(), role: 'assistant', content: 'This is a fake reply.' };
      setMessages((prev) => [...prev, reply]);
    }, 1000);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <Link to={`/subjects/${subjectId}`}>← Back to subject</Link>
      <h2 className="my-3">Explain</h2>
      <MessageList messages={messages} />
      <MessageInput onSend={handleSend} />
    </div>
  );
}

export default Explain;