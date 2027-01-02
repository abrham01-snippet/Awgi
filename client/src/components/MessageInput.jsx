import { useState } from 'react';

function MessageInput({ onSend }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input.trim());
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="input-group">
      <input className="form-control" placeholder="Ask a question" aria-label="Message"
        value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="submit" className="btn btn-primary">Send</button>
    </form>
  );
}

export default MessageInput;