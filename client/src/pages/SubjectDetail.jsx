import { useState } from 'react';
import { Link, useParams } from 'react-router';

const initialFiles = [
  { id: 'f1', name: 'chapter1.pdf', status: 'ready' },
];

function SubjectDetail() {
  const { subjectId } = useParams();
  const [files, setFiles] = useState(initialFiles);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFiles([...files, { id: crypto.randomUUID(), name: file.name, status: 'processing' }]);
    e.target.value = '';
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '600px' }}>
      <Link to="/subjects">← Back to subjects</Link>
      <h2 className="my-3">Subject {subjectId}</h2>

      <label htmlFor="file" className="form-label">Upload a PDF</label>
      <input type="file" id="file" accept="application/pdf"
        className="form-control mb-3" onChange={handleFileChange} />

      <ul className="list-group">
        {files.map((file) => (
          <li key={file.id} className="list-group-item d-flex justify-content-between">
            {file.name}
            <span className="badge text-bg-secondary">{file.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SubjectDetail;