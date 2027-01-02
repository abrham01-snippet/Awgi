import {Link} from 'react-router'

function SubjectCard({ id, title, date, onDelete }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
<h5 className="mb-1"><Link to={`/subjects/${id}`}>{title}</Link></h5>        <small className="text-body-secondary">{new Date(date).toLocaleDateString()}</small>
      </div>
      <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(id)}>
        Delete
      </button>
    </li>
  );
}

export default SubjectCard;