import React from "react";

function AdminApplications({ applications, updateStatus, downloadResume, goBack }) {
  return (
    <section className="page-section admin-applications">
      <button className="back-btn" onClick={goBack}>
        ← Back to Admin Dashboard
      </button>

      <div className="admin-header">
        <div>
          <p className="hero-label">APPLICATION MANAGEMENT</p>
          <h1>Student Applications</h1>
          <p>View and manage all internship applications.</p>
        </div>

        <div className="admin-application-count">
          <h2>{applications.length}</h2>
          <p>Total Applications</p>
        </div>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state">
          <h3>No applications received yet</h3>
          <p>Student applications will appear here.</p>
        </div>
      ) : (
        <div className="admin-application-grid">
          {applications.map((app) => (
            <div className="admin-application-card" key={app.id}>
              <div className="admin-app-top">
                <div className="profile-avatar">
                  {app.name?.charAt(0).toUpperCase()}
                </div>

                <span className="category-tag">{app.status}</span>
              </div>

              <h3>{app.name}</h3>
              <p className="app-email">{app.email}</p>

              <div className="admin-app-details">
                <p><strong>Company:</strong> {app.company}</p>
                <p><strong>Role:</strong> {app.role}</p>
                <p><strong>Phone:</strong> {app.phone}</p>
                <p><strong>College:</strong> {app.college}</p>
                <p><strong>Applied on:</strong> {app.date}</p>
              </div>

              {app.coverLetter && (
                <div className="admin-cover-letter">
                  <strong>Cover Letter</strong>
                  <p>{app.coverLetter}</p>
                </div>
              )}

              <div className="admin-resume">
                <strong>Uploaded Resume</strong>
                <p>{app.resumeName || "No resume uploaded"}</p>

                {app.resumeData && (
                  <button
                    className="download-btn"
                    onClick={() => downloadResume(app)}
                  >
                    Download Resume
                  </button>
                )}
              </div>

              <div className="admin-status-control">
                <label>Update Application Status</label>

                <select
                  value={app.status}
                  onChange={(event) =>
                    updateStatus(app.id, event.target.value)
                  }
                >
                  <option>Pending</option>
                  <option>Under Review</option>
                  <option>Selected</option>
                  <option>Rejected</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminApplications;