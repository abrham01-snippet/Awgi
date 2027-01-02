function ProgressList({ progress }) {
  if (progress.length === 0) {
    return <p className="text-body-secondary mt-3">No progress yet</p>;
  }

  return (
    <>
      <h5 className="mt-4">Progress</h5>
      <ul className="list-group">
        {progress.map((item) => (
          <li key={item.conceptId} className="list-group-item d-flex justify-content-between gap-2">
            <span className="text-break">{item.name}</span>
            <span className={`badge align-self-center ${item.level === 'good' ? 'text-bg-success' : 'text-bg-warning'}`}>
              {item.level === 'good' ? 'Good' : 'Needs work'}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

export default ProgressList;