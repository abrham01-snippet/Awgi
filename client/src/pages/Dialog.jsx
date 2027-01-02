import { useState } from 'react';
import { Link, useParams } from 'react-router';
import MessageList from '../components/MessageList.jsx';
import MessageInput from '../components/MessageInput.jsx';
import DialogReport from '../components/DialogReport.jsx';
const questions = [
  { text: 'What is a database?', hint: 'Think about organized storage.' },
  { text: 'What is a primary key?', hint: 'It identifies something.' },
  { text: 'Why do we normalize tables?', hint: 'Think about repeated data.' },
];

const aiMessage = (content) => ({ id: crypto.randomUUID(), role: 'assistant', content });

function Dialog() {
  const { subjectId } = useParams();
  const [messages, setMessages] = useState(() => [
    aiMessage(`Welcome! Let's review this subject. ${questions[0].text}`),
  ]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleSend = (content) => {
    const answer = { id: crypto.randomUUID(), role: 'user', content };
    const next = questionIndex + 1;

    if (next < questions.length) {
      setMessages((prev) => [...prev, answer, aiMessage(`Thanks. ${questions[next].text}`)]);
      setQuestionIndex(next);
    } else {
      setMessages((prev) => [...prev, answer]);
      setIsFinished(true);
    }
  };

  const handleHint = () => {
    setMessages((prev) => [...prev, aiMessage(`Hint: ${questions[questionIndex].hint}`)]);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <Link to={`/subjects/${subjectId}`}>← Back to subject</Link>
      <h2 className="my-3">Dialog</h2>

      <MessageList messages={messages} />

      {!isFinished && (
        <>
          <MessageInput onSend={handleSend} />
          <div className="d-flex gap-2 mt-2">
            <button className="btn btn-outline-secondary" onClick={handleHint}>I'm stuck</button>
            <button className="btn btn-outline-danger" onClick={() => setIsFinished(true)}>End</button>
          </div>
        </>
      )}

{isFinished && (
  <DialogReport strengths={['Primary keys']} weaknesses={['Normalization']} />
)}    </div>
  );
}

export default Dialog;