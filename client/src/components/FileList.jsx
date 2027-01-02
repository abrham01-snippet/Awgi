function FileList({ files }) {
  return (
    <ul className="list-group">
      {files.map((file) => (
        <li key={file.id} className="list-group-item d-flex justify-content-between">
          {file.name}
          <span className="badge text-bg-secondary">{file.status}</span>
        </li>
      ))}
    </ul>
  );
}

export default FileList;