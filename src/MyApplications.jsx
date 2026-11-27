function MyApplications({ applications, onBack }) {
  return (
    <div className="applications-page">
      <button onClick={onBack} className="back-button">
        ← Back to Home
      </button>

      <h1>My Applications</h1>
      <p>Track all your internship applications here.</p>

      {applications.length === 0 ? (
        <div className="empty-message">
          <h3>No applications yet!</h3>
          <p>Explore internships and apply for your first opportunity.</p>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((application, index) => (
            <div className="application-card" key={index}>
              <h3>{application.role}</h3>
              <p><strong>Company:</strong> {application.company}</p>
              <p><strong>Location:</strong> {application.location}</p>
              <p><strong>Duration:</strong> {application.duration}</p>
              <p><strong>Status:</strong> Applied</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyApplications;