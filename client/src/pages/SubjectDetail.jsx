import { useState } from 'react';
import { Link, useParams } from 'react-router';
import FileList from '../components/FileList.jsx';
import ProgressList from '../components/ProgressList.jsx';
const initialFiles = [
  { id: 'f1', name: 'chapter1.pdf', status: 'ready' },
];

const progress = [
  { conceptId: 'c1', name: 'Primary keys', level: 'good' },
  { conceptId: 'c2', name: 'Normalization', level: 'needs_work' },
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
      <Link to={`/subjects/${subjectId}/explain`} className="btn btn-outline-primary mb-3">
        Explain
      </Link>
<Link to={`/subjects/${subjectId}/dialog`} className="btn btn-primary mb-3 ms-2">Dialog</Link>
      <label htmlFor="file" className="form-label">Upload a PDF</label>
      <input type="file" id="file" accept="application/pdf"
        className="form-control mb-3" onChange={handleFileChange} />

      <FileList files={files} />
      <ProgressList progress = {progress}/>
    </div>
  );
}

export default SubjectDetail;