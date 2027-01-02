function ReportSection({ heading, items }) {
  return (
    <div className="mb-3">
      <h6>{heading}</h6>
      {items.length === 0 ? (
        <p className="text-body-secondary">Nothing here yet</p>
      ) : (
        <ul className="list-group">
          {items.map((item) => (
            <li key={item} className="list-group-item">{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DialogReport({ strengths, weaknesses }) {
  return (
    <div className="card mt-3">
      <div className="card-body">
        <h5 className="card-title">Your report</h5>
        <ReportSection heading="What you're good at" items={strengths} />
        <ReportSection heading="What to review" items={weaknesses} />
      </div>
    </div>
  );
}

export default DialogReport;