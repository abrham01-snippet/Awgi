import { useState } from 'react';

const initialSubjects = [
  { id: '1', title: 'Database', createdAt: '2026-12-30T09:00:00Z' },
  { id: '2', title: 'BPM', createdAt: '2026-12-30T09:05:00Z' },
  { id: '3', title: 'SAD', createdAt: '2026-12-30T09:10:00Z' },
];

function Subjects() {
  const [subjects, setSubjects] = useState(initialSubjects);
  const [title, setTitle] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newSubject = {
      id: crypto.randomUUID(),
      title: title.trim(),
      createdAt: new Date().toISOString(),
    };
    setSubjects([...subjects, newSubject]);
    setTitle('');
  };

  const handleDelete = (id) => {
    setSubjects(subjects.filter((subject) => subject.id !== id));
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <h2 className="mb-4">Subjects</h2>

      <form onSubmit={handleAdd} className="input-group mb-3">
        <input className="form-control" placeholder="New subject" aria-label="New subject"
          value={title} onChange={(e) => setTitle(e.target.value)} />
        <button type="submit" className="btn btn-primary">Add</button>
      </form>

      <ul className="list-group">
        {subjects.map((subject) => (
          <li key={subject.id} className="list-group-item d-flex justify-content-between align-items-center">
            {subject.title}
            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(subject.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Subjects;