function MessageList({ messages }) {
  return (
    <div className="mb-3">
      {messages.map((message) => (
        <div key={message.id}
          className={`d-flex mb-2 ${message.role === 'user' ? 'justify-content-end' : 'justify-content-start'}`}>
          <div className={`p-2 rounded text-break ${message.role === 'user' ? 'text-bg-primary' : 'text-bg-light'}`}
            style={{ maxWidth: '75%' }}>
            {message.content}
          </div>
        </div>
      ))}
    </div>
  );
}

export default MessageList;