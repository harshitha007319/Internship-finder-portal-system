import React from "react";

function Notifications({ notifications, markAsRead, markAllAsRead, goBack }) {
  return (
    <section className="page-section notifications-page">

      <button className="back-btn" onClick={goBack}>
        ← Back to Home
      </button>

      <div className="notification-header">
        <div>
          <p className="hero-label">YOUR UPDATES</p>
          <h1>Notifications 🔔</h1>
          <p>Stay updated about your internship applications.</p>
        </div>

        <button className="primary-btn" onClick={markAllAsRead}>
          Mark All as Read
        </button>
      </div>

      {notifications.length === 0 ? (
        <div className="empty-state">
          <h3>No notifications yet!</h3>
          <p>Your application updates will appear here.</p>
        </div>
      ) : (
        <div className="notification-list">

          {notifications.map((notification) => (
            <div
              className={`notification-card ${
                notification.read ? "read" : "unread"
              }`}
              key={notification.id}
            >
              <div className="notification-icon">🔔</div>

              <div className="notification-content">
                <h3>{notification.title}</h3>

                <p>{notification.message}</p>

                <small>{notification.date}</small>
              </div>

              {!notification.read && (
                <button
                  className="notification-read-btn"
                  onClick={() => markAsRead(notification.id)}
                >
                  Mark Read
                </button>
              )}
            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default Notifications;